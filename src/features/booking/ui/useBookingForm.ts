"use client";

import { useState } from "react";
import { findService, type ServiceId } from "@/config/services";
import { validateBooking, type BookingField, type BookingFieldErrors } from "../domain/booking";
import { sendBooking } from "../client/sendBooking";

export type BookingAnswers = Record<BookingField, string>;

export type SubmissionState =
  | { phase: "editing" }
  | { phase: "submitting" }
  | { phase: "sent" }
  | { phase: "handoff"; whatsappUrl: string }
  | { phase: "failed"; message: string };

function emptyAnswers(service?: ServiceId): BookingAnswers {
  return {
    fullName: "",
    phone: "",
    service: (service && findService(service)?.name) ?? "",
    size: "",
    length: "",
    date: "",
    time: "",
    location: "studio",
    address: "",
    extensions: "",
    notes: "",
  };
}

/** Form state, validation and submission for the booking form. */
export function useBookingForm(preselectedService?: ServiceId) {
  const [answers, setAnswers] = useState<BookingAnswers>(() => emptyAnswers(preselectedService));
  const [errors, setErrors] = useState<BookingFieldErrors>({});
  const [state, setState] = useState<SubmissionState>({ phase: "editing" });
  const [honeypot, setHoneypot] = useState("");

  function setAnswer(field: BookingField, value: string) {
    setAnswers((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  /** Validates and sends. Resolves to true when some answers need fixing. */
  async function submit(): Promise<{ hasErrors: boolean }> {
    const local = validateBooking(answers);
    if (!local.ok) {
      setErrors(local.errors);
      return { hasErrors: true };
    }

    setState({ phase: "submitting" });
    const response = await sendBooking({ ...answers, website: honeypot });

    switch (response.status) {
      case "sent":
        setState({ phase: "sent" });
        return { hasErrors: false };
      case "handoff":
        setState({ phase: "handoff", whatsappUrl: response.whatsappUrl });
        return { hasErrors: false };
      case "invalid":
        setErrors(response.errors);
        setState({ phase: "editing" });
        return { hasErrors: true };
      case "error":
        setState({ phase: "failed", message: response.message });
        return { hasErrors: false };
      default: {
        // Compile-time check that every status above is handled.
        const unhandled: never = response;
        void unhandled;
        setState({ phase: "failed", message: "Something went wrong. Please try again." });
        return { hasErrors: false };
      }
    }
  }

  return {
    answers,
    errors,
    state,
    setAnswer,
    submit,
    honeypot: { name: "website", value: honeypot, onChange: setHoneypot },
  };
}
