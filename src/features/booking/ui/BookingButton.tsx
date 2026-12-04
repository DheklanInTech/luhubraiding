"use client";

import type { ServiceId } from "@/config/services";
import { Button, type ButtonVariant } from "@/components/ui/Button";
import { useBooking } from "./BookingProvider";

interface BookingButtonProps {
  variant?: ButtonVariant;
  serviceId?: ServiceId;
  className?: string;
  children?: React.ReactNode;
}

/** The "Book appointment" call to action. Opens the booking dialog. */
export function BookingButton({ variant = "solid", serviceId, className, children }: BookingButtonProps) {
  const { openBooking } = useBooking();
  return (
    <Button variant={variant} className={className} onClick={() => openBooking(serviceId)}>
      {children ?? "Book appointment"}
    </Button>
  );
}
