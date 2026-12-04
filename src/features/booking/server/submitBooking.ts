import { HONEYPOT_FIELD, type BookingResponse } from "../domain/api";
import { validateBooking } from "../domain/booking";
import { bookingMessage } from "../domain/bookingMessage";
import { whatsappChatLink } from "../domain/whatsappLink";
import type { BookingNotifier } from "./notifier";

export interface SubmitBookingDeps {
  ownerPhone: string;
  /** Automatic delivery; when absent, or when it fails, the visitor sends the message themselves. */
  notifier?: BookingNotifier;
  log?: (message: string, detail?: unknown) => void;
}

/**
 * The booking use case: validate, try to deliver automatically, otherwise
 * hand the prepared message back so it can be sent from the visitor's WhatsApp.
 * No framework code here, so it can be tested with plain objects.
 */
export async function submitBooking(input: unknown, deps: SubmitBookingDeps): Promise<BookingResponse> {
  // Bots fill the hidden field; pretend success and drop the request.
  if (typeof input === "object" && input !== null && (input as Record<string, unknown>)[HONEYPOT_FIELD]) {
    return { status: "sent" };
  }

  const validation = validateBooking(input);
  if (!validation.ok) return { status: "invalid", errors: validation.errors };

  const { booking } = validation;

  if (deps.notifier) {
    try {
      await deps.notifier.notify(booking);
      return { status: "sent" };
    } catch (error) {
      deps.log?.("Automatic WhatsApp delivery failed; falling back to click-to-chat.", error);
    }
  }

  return { status: "handoff", whatsappUrl: whatsappChatLink(deps.ownerPhone, bookingMessage(booking)) };
}
