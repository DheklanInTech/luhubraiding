"use client";

import { useId } from "react";
import type { Option } from "../domain/options";
import { cn } from "@/lib/cn";

const control =
  "block w-full border border-moss-900/30 bg-white/60 px-3 py-2 text-base text-moss-900 placeholder:text-moss-900/50 transition-colors focus:border-moss-900 focus:bg-white focus:outline-none aria-[invalid=true]:border-error";

interface FieldShellProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: React.ReactNode;
}

function FieldShell({ id, label, error, hint, optional, children }: FieldShellProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {optional && <span className="ml-1 font-normal text-moss-900/70">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm font-light text-moss-900/80">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-error">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: string) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

interface BaseProps {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  optional?: boolean;
}

export function TextField({
  type = "text",
  autoComplete,
  placeholder,
  min,
  multiline,
  ...props
}: BaseProps & {
  type?: "text" | "tel" | "date";
  autoComplete?: string;
  placeholder?: string;
  min?: string;
  multiline?: boolean;
}) {
  const id = useId();
  const shared = {
    id,
    name: props.name,
    value: props.value,
    placeholder,
    "aria-invalid": Boolean(props.error),
    "aria-describedby": describedBy(id, props.error, props.hint),
    className: control,
  };
  return (
    <FieldShell id={id} {...props}>
      {multiline ? (
        <textarea {...shared} rows={3} onChange={(e) => props.onChange(e.target.value)} />
      ) : (
        <input
          {...shared}
          type={type}
          min={min}
          autoComplete={autoComplete}
          required={!props.optional}
          onChange={(e) => props.onChange(e.target.value)}
        />
      )}
    </FieldShell>
  );
}

/** A native dropdown, which phones show as their own picker. */
export function SelectField({
  options,
  placeholder = "Select…",
  ...props
}: BaseProps & { options: readonly Option[]; placeholder?: string }) {
  const id = useId();
  return (
    <FieldShell id={id} {...props}>
      <select
        id={id}
        name={props.name}
        value={props.value}
        required={!props.optional}
        aria-invalid={Boolean(props.error)}
        aria-describedby={describedBy(id, props.error, props.hint)}
        onChange={(e) => props.onChange(e.target.value)}
        className={cn(control, "min-h-[42px] appearance-auto")}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

/** A row of square, tappable choices backed by real radio inputs. */
export function ChoiceField({ options, ...props }: Omit<BaseProps, "hint" | "optional"> & { options: readonly Option[] }) {
  const id = useId();
  return (
    <fieldset
      className="flex flex-col gap-1.5"
      aria-invalid={Boolean(props.error)}
      aria-describedby={props.error ? `${id}-error` : undefined}
    >
      <legend className="mb-1.5 text-sm font-medium">{props.label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              "flex min-h-10 cursor-pointer items-center border px-3 py-1.5 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-moss-900",
              props.value === o.value
                ? "border-moss-900 bg-moss-900 text-linen-50"
                : "border-moss-900/30 bg-white/60 hover:border-moss-900",
            )}
          >
            <input
              type="radio"
              name={props.name}
              value={o.value}
              checked={props.value === o.value}
              onChange={() => props.onChange(o.value)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
      {props.error && (
        <p id={`${id}-error`} className="text-sm font-medium text-error">
          {props.error}
        </p>
      )}
    </fieldset>
  );
}
