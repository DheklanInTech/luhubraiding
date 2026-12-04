import { z } from "zod";
import {
  appointmentLocations,
  braidLengths,
  braidSizes,
  extensionChoices,
  valuesOf,
} from "./options";

const isoDate = /^\d{4}-\d{2}-\d{2}$/;

/** The studio's time zone, so browser and server agree on what "today" is. */
export const STUDIO_TIME_ZONE = "Africa/Lagos";

/** Today's date as YYYY-MM-DD in the studio's time zone. */
export function todayIso(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: STUDIO_TIME_ZONE }).format(now);
}

/**
 * The booking request — the single source of truth for what the form asks,
 * shared by the browser (instant feedback) and the API route (trust boundary).
 */
export const bookingSchema = z
  .object({
    fullName: z.string({ error: "Please enter your name." }).trim().min(2, "Please enter your name.").max(80),
    phone: z
      .string({ error: "Enter a phone number we can reach on WhatsApp." })
      .trim()
      .regex(/^\+?[\d\s()-]{7,20}$/, "Enter a phone number we can reach on WhatsApp."),
    service: z
      .string({ error: "Tell us the style you'd like." })
      .trim()
      .min(2, "Tell us the style you'd like.")
      .max(100, "Keep the style under 100 characters."),
    size: z.enum(valuesOf(braidSizes), { error: "Choose a size." }),
    length: z.enum(valuesOf(braidLengths), { error: "Choose a length." }),
    date: z
      .string({ error: "Pick a date." })
      .regex(isoDate, "Pick a date.")
      .refine((d) => d >= todayIso(), "Pick today or a later date."),
    time: z
      .string({ error: "Tell us a time that suits you." })
      .trim()
      .min(1, "Tell us a time that suits you.")
      .max(40, "Keep the time under 40 characters."),
    location: z.enum(valuesOf(appointmentLocations), { error: "Choose where." }),
    address: z.string().trim().max(200).optional().default(""),
    extensions: z.enum(valuesOf(extensionChoices), { error: "Tell us about extensions." }),
    notes: z.string().trim().max(500).optional().default(""),
  })
  .superRefine((value, ctx) => {
    if (value.location === "home" && value.address.length < 5) {
      ctx.addIssue({
        code: "custom",
        path: ["address"],
        message: "Add the address for your home service.",
      });
    }
  });

export type Booking = z.output<typeof bookingSchema>;
export type BookingField = keyof Booking;
export type BookingFieldErrors = Partial<Record<BookingField, string>>;

export type BookingValidation =
  | { ok: true; booking: Booking }
  | { ok: false; errors: BookingFieldErrors };

export function validateBooking(input: unknown): BookingValidation {
  const result = bookingSchema.safeParse(input);
  if (result.success) return { ok: true, booking: result.data };

  const errors: BookingFieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as BookingField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { ok: false, errors };
}
