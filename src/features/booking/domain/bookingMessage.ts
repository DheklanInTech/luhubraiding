import { site } from "@/config/site";
import type { Booking } from "./booking";
import {
  appointmentLocations,
  appointmentTimes,
  braidLengths,
  braidSizes,
  extensionChoices,
  labelOf,
} from "./options";

interface Line {
  label: string;
  value: string;
}

function formatDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** Human-readable answers, in the order the owner wants to read them. */
export function describeBooking(booking: Booking): Line[] {
  const lines: Line[] = [
    { label: "Name", value: booking.fullName },
    { label: "Phone", value: booking.phone },
    { label: "Style", value: booking.service },
    { label: "Size", value: labelOf(braidSizes, booking.size) },
    { label: "Length", value: labelOf(braidLengths, booking.length) },
    { label: "Date", value: formatDate(booking.date) },
    { label: "Time", value: labelOf(appointmentTimes, booking.time) },
    { label: "Where", value: labelOf(appointmentLocations, booking.location) },
  ];
  if (booking.location === "home") lines.push({ label: "Address", value: booking.address });
  lines.push({ label: "Extensions", value: labelOf(extensionChoices, booking.extensions) });
  if (booking.notes) lines.push({ label: "Notes", value: booking.notes });
  return lines;
}

/** Plain multi-line text for an SMS. */
export function bookingMessage(booking: Booking): string {
  const body = describeBooking(booking)
    .map((l) => `${l.label}: ${l.value}`)
    .join("\n");
  return `New booking request — ${site.name}\n\n${body}`;
}
