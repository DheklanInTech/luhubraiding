"use client";

import { useState } from "react";
import { findService, type ServiceId } from "@/config/services";
import { site } from "@/config/site";
import { validateBooking, type BookingField, type BookingFieldErrors } from "../domain/booking";
import { bookingMessage } from "../domain/bookingMessage";
import { smsLink } from "../domain/smsLink";

export type BookingAnswers = Record<BookingField, string>;

export type SubmissionState =
  | { phase: "editing" }
  /** Answers are valid; the visitor sends the prepared text from their own phone. */
  | { phase: "ready"; smsUrl: string };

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

/** Form state and validation for the booking form. */
export function useBookingForm(preselectedService?: ServiceId) {
  const [answers, setAnswers] = useState<BookingAnswers>(() => emptyAnswers(preselectedService));
  const [errors, setErrors] = useState<BookingFieldErrors>({});
  const [state, setState] = useState<SubmissionState>({ phase: "editing" });

  function setAnswer(field: BookingField, value: string) {
    setAnswers((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  /** Validates and prepares the text message. */
  function submit(): { hasErrors: boolean } {
    const result = validateBooking(answers);
    if (!result.ok) {
      setErrors(result.errors);
      return { hasErrors: true };
    }
    setState({ phase: "ready", smsUrl: smsLink(site.contact.phone, bookingMessage(result.booking)) });
    return { hasErrors: false };
  }

  return { answers, errors, state, setAnswer, submit };
}
