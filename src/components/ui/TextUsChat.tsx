"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { smsLink } from "@/features/booking/domain/smsLink";
import { CloseIcon, MessageIcon } from "./icons";

/**
 * Floating "Text us" chat box. The visitor types a message here and it opens
 * in their own messages app, addressed to the studio, ready to send.
 */
export function TextUsChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;
    window.location.href = smsLink(site.contact.phone, text);
    setMessage("");
    setOpen(false);
  }

  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-3 md:right-6 md:bottom-6">
      {open && (
        <div
          id="text-us-panel"
          role="dialog"
          aria-label={`Text ${site.name}`}
          className="w-[min(22rem,calc(100vw-2rem))] border border-moss-900/15 bg-linen-50 text-moss-900 shadow-xl"
        >
          <div className="flex items-center justify-between gap-3 bg-moss-900 px-4 py-3 text-linen-50">
            <div>
              <p className="text-sm font-medium">{site.name}</p>
              <p className="text-xs font-light text-linen-50/80">Text us at {site.contact.phoneDisplay}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="-mr-2 grid size-10 place-items-center hover:bg-linen-50/10"
            >
              <CloseIcon />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 p-4">
            <p className="text-sm leading-relaxed font-light">
              Hi there! How can we help? Type your message and we&apos;ll open it in your messages app, ready to send.
            </p>
            <label htmlFor="text-us-message" className="sr-only">
              Your message
            </label>
            <textarea
              ref={inputRef}
              id="text-us-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message…"
              className="block w-full resize-none border border-moss-900/30 bg-white/60 px-3 py-2 text-base placeholder:text-moss-900/50 focus:border-moss-900 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={!message.trim()}
              className="inline-flex min-h-11 items-center justify-center gap-2 bg-moss-900 px-4 text-sm font-medium text-linen-50 transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
            >
              <MessageIcon className="size-4" />
              Send as text message
            </button>
          </form>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="text-us-panel"
        aria-label={open ? "Close chat" : `Text ${site.name}`}
        className="grid size-14 place-items-center rounded-full bg-moss-900 text-linen-50 shadow-lg transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss-900"
      >
        {open ? <CloseIcon className="size-6" /> : <MessageIcon className="size-6" />}
      </button>
    </div>
  );
}
