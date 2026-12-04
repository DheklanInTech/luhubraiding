import type { Booking } from "../domain/booking";

/** Anything that can deliver a booking to the owner. */
export interface BookingNotifier {
  notify(booking: Booking): Promise<void>;
}

export class NotifierError extends Error {
  constructor(
    message: string,
    readonly detail?: unknown,
  ) {
    super(message);
    this.name = "NotifierError";
  }
}
