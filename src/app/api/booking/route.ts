import { NextResponse } from "next/server";
import type { BookingResponse } from "@/features/booking/domain/api";
import { readBookingDeliveryConfig } from "@/features/booking/server/config";
import { submitBooking } from "@/features/booking/server/submitBooking";
import { WhatsAppCloudNotifier } from "@/features/booking/server/whatsappCloudNotifier";

const STATUS_CODES: Record<BookingResponse["status"], number> = {
  sent: 200,
  handoff: 200,
  invalid: 422,
  error: 500,
};

function reply(body: BookingResponse, status = STATUS_CODES[body.status]) {
  return NextResponse.json(body, { status });
}

export async function POST(request: Request) {
  const input: unknown = await request.json().catch(() => null);
  if (!input || typeof input !== "object") {
    return reply({ status: "error", message: "We couldn't read your booking. Please try again." }, 400);
  }

  const config = readBookingDeliveryConfig();
  if (!config) {
    console.error("WHATSAPP_OWNER_NUMBER is not set — bookings cannot be delivered.");
    return reply({
      status: "error",
      message: "Online booking is not available right now. Please call or message us instead.",
    }, 503);
  }

  const result = await submitBooking(input, {
    ownerPhone: config.ownerPhone,
    notifier: config.cloud ? new WhatsAppCloudNotifier(config.cloud) : undefined,
    log: (message, detail) => console.error(message, detail),
  });

  return reply(result);
}
