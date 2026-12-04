"use client";

import { useRef } from "react";
import type { ServiceId } from "@/config/services";
import { Button, buttonClasses } from "@/components/ui/Button";
import { site } from "@/config/site";
import { MessageIcon } from "@/components/ui/icons";
import { PolicyList } from "@/components/ui/PolicyList";
import { DEPOSIT_AMOUNT } from "@/config/policies";
import { todayIso } from "../domain/booking";
import {
  appointmentLocations,
  appointmentTimes,
  braidLengths,
  braidSizes,
  extensionChoices,
} from "../domain/options";
import { ChoiceField, SelectField, TextField } from "./fields";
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

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const { hasErrors } = form.submit();
    if (!hasErrors) return;
    // Wait for the errors to render, then focus the first one the visitor can see.
    requestAnimationFrame(() => {
      const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      const target = invalid?.matches("fieldset") ? invalid.querySelector<HTMLElement>("input") : invalid;
      target?.focus();
    });
  }

  if (state.phase === "ready") {
    return (
      <Outcome title="One last step" onDone={onDone} doneLabel="I've sent it">
        Your booking is ready. Tap the button below to open your messages app with your answers already typed,
        then press send.
        <a href={state.smsUrl} className={buttonClasses("solid", "mt-6 flex w-full gap-3 text-base")}>
          <MessageIcon />
          Open Messages
        </a>
        <p className="mt-3 text-sm text-moss-900/80">
          Not on your phone? Text your booking to{" "}
          <a href={`tel:${site.contact.phone}`} className="font-medium underline underline-offset-4">
            {site.contact.phoneDisplay}
          </a>
          .
        </p>
      </Outcome>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Section title="About you">
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Full name" autoComplete="name" {...bind("fullName")} />
          <TextField
            label="Mobile number"
            type="tel"
            autoComplete="tel"
            placeholder="(555) 123-4567"
            {...bind("phone")}
          />
        </div>
      </Section>

      <Section title="Your style">
        <TextField
          label="Style"
          placeholder="e.g. Knotless braids, Fulani braids…"
          hint="Don't see your style listed? Type any style. We work with all hair textures."
          {...bind("service")}
        />
        <ChoiceField label="Size" options={braidSizes} {...bind("size")} />
        <ChoiceField label="Length" options={braidLengths} {...bind("length")} />
        <ChoiceField label="Extensions" options={extensionChoices} {...bind("extensions")} />
      </Section>

      <Section title="When and where">
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Preferred date" type="date" min={todayIso()} {...bind("date")} />
          <SelectField label="Preferred time" placeholder="Choose a time" options={appointmentTimes} {...bind("time")} />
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

      <Section title="Before you book">
        <p className="text-sm leading-relaxed font-light">
          A {DEPOSIT_AMOUNT} non-refundable deposit secures your appointment and goes toward your total. Your
          appointment is confirmed once the deposit is received.
        </p>
        <PolicyList />
      </Section>

      <div className="sticky bottom-0 -mx-5 border-t border-moss-900/15 bg-linen-50 px-5 py-3 sm:-mx-6 sm:px-6">
        <Button type="submit" className="w-full">
          Continue to text message
        </Button>
        <p className="mt-2 text-center text-xs font-light text-moss-900/80">
          You&apos;ll send your answers to {site.name} by text message.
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
