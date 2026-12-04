import type { BookingField, BookingFieldErrors } from "./booking";

/**
 * The contract between the booking form and POST /api/booking.
 *
 * - `sent`: the owner already has the booking on WhatsApp.
 * - `handoff`: automatic sending isn't available, so the visitor sends the
 *   prepared message from their own WhatsApp via `whatsappUrl`.
 * - `invalid`: some answers need fixing.
 * - `error`: nothing could be sent; show `message`.
 */
export type BookingResponse =
  | { status: "sent" }
  | { status: "handoff"; whatsappUrl: string }
  | { status: "invalid"; errors: BookingFieldErrors }
  | { status: "error"; message: string };

export const BOOKING_ENDPOINT = "/api/booking";

/** What the form posts: every answer as entered, plus the honeypot. */
export type BookingRequestBody = Record<BookingField, string> & { website?: string };

/** Hidden field real people never fill; bots usually do. */
export const HONEYPOT_FIELD = "website";

/** Checks a reply really matches the contract before the UI trusts it. */
export function isBookingResponse(value: unknown): value is BookingResponse {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  switch (v.status) {
    case "sent":
      return true;
    case "handoff":
      return typeof v.whatsappUrl === "string" && v.whatsappUrl.startsWith("https://wa.me/");
    case "invalid":
      return typeof v.errors === "object" && v.errors !== null;
    case "error":
      return typeof v.message === "string";
    default:
      return false;
  }
}
