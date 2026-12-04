"use client";

import { useEffect, useRef } from "react";
import type { ServiceId } from "@/config/services";
import { CloseIcon } from "@/components/ui/icons";
import { BookingForm } from "./BookingForm";
import { site } from "@/config/site";

interface BookingDialogProps {
  open: boolean;
  onClose: () => void;
  preselectedService?: ServiceId;
}

/**
 * A native <dialog>, so focus trapping, Escape-to-close and the backdrop
 * come from the browser.
 */
export function BookingDialog({ open, onClose, preselectedService }: BookingDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="booking-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="booking-dialog m-0 h-dvh max-h-none w-full max-w-none bg-linen-50 p-0 text-moss-900 sm:m-auto sm:h-auto sm:max-h-[85dvh] sm:max-w-lg"
    >
      <div className="flex h-full flex-col sm:max-h-[85dvh]">
        <header className="flex items-center justify-between gap-4 border-b border-moss-900/15 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-moss-900/75 uppercase">{site.name}</p>
            <h2 id="booking-title" className="mt-1 text-xl font-medium sm:text-2xl">
              Book your appointment
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="-mr-2 grid size-10 shrink-0 place-items-center text-moss-900 transition-colors hover:bg-moss-900/10 focus-visible:outline-2 focus-visible:outline-moss-900"
          >
            <CloseIcon />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-5 pt-5 sm:px-6">
          <BookingForm preselectedService={preselectedService} onDone={onClose} />
        </div>
      </div>
    </dialog>
  );
}
