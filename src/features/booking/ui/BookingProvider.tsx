"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ServiceId } from "@/config/services";
import { BookingDialog } from "./BookingDialog";

interface BookingContextValue {
  /** Opens the booking dialog, optionally with a style already chosen. */
  openBooking: (serviceId?: ServiceId) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselected, setPreselected] = useState<ServiceId | undefined>();
  // Changing the key remounts the form, so every opening starts fresh.
  const [session, setSession] = useState(0);

  const openBooking = useCallback((serviceId?: ServiceId) => {
    setPreselected(serviceId);
    setSession((n) => n + 1);
    setIsOpen(true);
  }, []);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingDialog
        key={session}
        open={isOpen}
        onClose={() => setIsOpen(false)}
        preselectedService={preselected}
      />
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used inside <BookingProvider>.");
  return context;
}
