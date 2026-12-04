import { BOOKING_ENDPOINT, isBookingResponse, type BookingRequestBody, type BookingResponse } from "../domain/api";

const unreachable: BookingResponse = {
  status: "error",
  message: "We couldn't reach the booking service. Check your connection and try again.",
};

/** Posts the form's answers to the booking API. Never throws; any unexpected reply becomes an error result. */
export async function sendBooking(answers: BookingRequestBody): Promise<BookingResponse> {
  try {
    const response = await fetch(BOOKING_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(answers),
    });
    const body: unknown = await response.json();
    return isBookingResponse(body) ? body : unreachable;
  } catch {
    return unreachable;
  }
}
