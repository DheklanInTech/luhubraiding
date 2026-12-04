"use client";

import { useRef } from "react";
import type { ServiceId } from "@/config/services";
import { Button, buttonClasses } from "@/components/ui/Button";
import { site } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/icons";
import { todayIso } from "../domain/booking";
import { appointmentLocations, braidLengths, braidSizes, extensionChoices } from "../domain/options";
import { ChoiceField, TextField } from "./fields";
import { useBookingForm } from "./useBookingForm";

interface BookingFormProps {
  preselectedService?: ServiceId;
  onDone: () => void;
}

export function BookingForm({ preselectedService, onDone }: BookingFormProps) {
  const form = useBookingForm(preselectedService);
  const formRef = useRef<HTMLFormElement>(null);
  const { answers, errors, state, setAnswer } = form;

  const bind = (field: keyof typeof answers) => ({
    name: field,
    value: answers[field],
    error: errors[field],
    onChange: (v: string) => setAnswer(field, v),
  });

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const { hasErrors } = await form.submit();
    if (!hasErrors) return;
    // Wait for the errors to render, then focus the first one the visitor can see.
    requestAnimationFrame(() => {
      const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      const target = invalid?.matches("fieldset") ? invalid.querySelector<HTMLElement>("input") : invalid;
      target?.focus();
    });
  }

  if (state.phase === "sent") {
    return (
      <Outcome title="Booking sent" onDone={onDone}>
        Thank you, {answers.fullName.split(" ")[0]}. Your request is with us on WhatsApp. We&apos;ll message you
        on {answers.phone} to confirm your appointment.
      </Outcome>
    );
  }

  if (state.phase === "handoff") {
    return (
      <Outcome title="One last step" onDone={onDone} doneLabel="I've sent it">
        Your booking is ready. Tap the button below to open WhatsApp with your answers already typed, then
        press send.
        <a
          href={state.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("solid", "mt-6 flex w-full gap-3 text-base")}
        >
          <WhatsAppIcon />
          Send on WhatsApp
        </a>
      </Outcome>
    );
  }

  const busy = state.phase === "submitting";

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Section title="About you">
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Full name" autoComplete="name" {...bind("fullName")} />
          <TextField
            label="WhatsApp number"
            type="tel"
            autoComplete="tel"
            placeholder="+234 801 234 5678"
            {...bind("phone")}
          />
        </div>
      </Section>

      <Section title="Your style">
        <TextField label="Style" placeholder="e.g. Knotless braids, Fulani braids…" {...bind("service")} />
        <ChoiceField label="Size" options={braidSizes} {...bind("size")} />
        <ChoiceField label="Length" options={braidLengths} {...bind("length")} />
        <ChoiceField label="Extensions" options={extensionChoices} {...bind("extensions")} />
      </Section>

      <Section title="When and where">
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Preferred date" type="date" min={todayIso()} {...bind("date")} />
          <TextField label="Preferred time" placeholder="e.g. 10:00 AM" {...bind("time")} />
        </div>
        <ChoiceField label="Where" options={appointmentLocations} {...bind("location")} />
        {answers.location === "home" && (
          <TextField
            label="Home service address"
            autoComplete="street-address"
            hint="Include the area and a landmark so we can find you."
            {...bind("address")}
          />
        )}
        <TextField
          label="Anything else we should know?"
          optional
          multiline
          placeholder="Inspiration, colour, sensitive scalp, hair you'd like taken down…"
          {...bind("notes")}
        />
      </Section>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            name={form.honeypot.name}
            value={form.honeypot.value}
            onChange={(e) => form.honeypot.onChange(e.target.value)}
          />
        </label>
      </div>

      {state.phase === "failed" && (
        <p role="alert" className="border border-error bg-white/60 px-4 py-3 text-sm text-error">
          {state.message}
        </p>
      )}

      <div className="sticky bottom-0 -mx-5 border-t border-moss-900/15 bg-linen-50 px-5 py-3 sm:-mx-6 sm:px-6">
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Sending…" : "Send booking request"}
        </Button>
        <p className="mt-2 text-center text-xs font-light text-moss-900/80">
          Your answers go straight to {site.name} on WhatsApp.
        </p>
      </div>
    </form>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-moss-900/75">{title}</h3>
      {children}
    </section>
  );
}

function Outcome({
  title,
  children,
  onDone,
  doneLabel = "Close",
}: {
  title: string;
  children: React.ReactNode;
  onDone: () => void;
  doneLabel?: string;
}) {
  return (
    <div role="status" className="flex flex-col py-6 text-center">
      <p className="font-display text-6xl leading-none">{site.wordmark.lead}</p>
      <h3 className="mt-6 text-2xl font-medium">{title}</h3>
      <div className="mx-auto mt-3 max-w-md text-base font-light leading-relaxed">{children}</div>
      <button
        type="button"
        onClick={onDone}
        className="mx-auto mt-6 min-h-11 px-4 text-sm font-medium underline underline-offset-4 hover:text-moss-900/80"
      >
        {doneLabel}
      </button>
    </div>
  );
}
