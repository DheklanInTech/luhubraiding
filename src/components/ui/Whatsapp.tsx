"use client"
import { useState, useRef, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { IoClose, IoSend } from "react-icons/io5";

export default function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const WHATSAPP_NUMBER = "+12403179887";
  const BUSINESS_NAME = "Luhubraiding";
  const REPLY_TIME = "Typically replies within a few minutes";
  const GREETING = `Hi there! 👋 Welcome to ${BUSINESS_NAME}. How can we help you today?`;



  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);


  function handleSend() {
    const trimmed = message.trim();
    if (!trimmed) return;
    const encoded = encodeURIComponent(trimmed);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`,
      "_blank",
      "noopener,noreferrer",
    );
    setMessage("");
    setOpen(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }


  return (
    <>
      {/* Chat popup */}
      {open && (
        <div
          className="
          fixed z-50 shadow-2xl overflow-hidden flex flex-col rounded-2xl
          bottom-33 right-5 w-88 max-h-[calc(100dvh-9.25rem)]
          max-sm:right-3 max-sm:left-3 max-sm:w-auto
        "
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-[#075e54]">
            <div className="w-10 h-10 rounded-full bg-[#f0b429] flex items-center justify-center text-white font-bold text-lg shrink-0 select-none">
              LB
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-semibold text-sm leading-tight truncate">
                {BUSINESS_NAME}
              </p>
              <p className="text-[#b2dfdb] text-xs leading-tight truncate">
                {REPLY_TIME}
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-white transition-colors ml-1 p-1"
              aria-label="Close chat"
            >
              <IoClose size={22} />
            </button>
          </div>

          {/* Chat body */}
          <div
            className="flex-1 px-4 py-5 min-h-40"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect width='400' height='400' fill='%23e5ddd5'/%3E%3C/svg%3E")`,
              backgroundSize: "cover",
            }}
          >
            {/* Greeting bubble */}
            <div className="flex">
              <div className="bg-white rounded-2xl rounded-tl-none shadow px-4 py-3 max-w-[85%]">
                <p className="text-[#303030] text-sm leading-snug">
                  {GREETING}
                </p>
                <p className="text-[#999] text-[0.65rem] text-right mt-1">
                  {new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Input area */}
          <div className="flex items-center gap-2 px-3 py-3 bg-[#f0f0f0]">
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message..."
              style={{ fontSize: "16px" }}
              className="flex-1 bg-white rounded-full px-4 py-2 text-[#303030] placeholder-[#aaa] outline-none border-none shadow-sm"
            />
            <button
              onClick={handleSend}
              disabled={!message.trim()}
              className="w-10 h-10 rounded-full bg-[#25d366] flex items-center justify-center text-white shadow transition-opacity disabled:opacity-40 shrink-0"
              aria-label="Send message"
            >
              <IoSend size={17} />
            </button>
          </div>
        </div>
      )}

      {/* Floating button */}
      <div className="fixed bottom-16 right-5 z-50 flex items-center justify-center">
        {/* Ripple rings — only visible when closed */}
        {!open && (
          <>
            <span
              className="absolute w-14 h-14 rounded-full border border-[#25d366]"
              style={{ animation: "wa-ripple 2s ease-out infinite" }}
            />
            <span
              className="absolute w-14 h-14 rounded-full border border-[#25d366]"
              style={{
                animation: "wa-ripple 2s ease-out infinite",
                animationDelay: "0.6s",
              }}
            />
            <span
              className="absolute w-14 h-14 rounded-full border border-[#25d366]"
              style={{
                animation: "wa-ripple 2s ease-out infinite",
                animationDelay: "1.2s",
              }}
            />
          </>
        )}
        <button
          onClick={() => setOpen((v) => !v)}
          className="relative w-14 h-14 rounded-full bg-[#25d366] flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform"
          aria-label="Chat on WhatsApp"
        >
          {open ? (
            <IoClose size={28} className="text-white" />
          ) : (
            <FaWhatsapp size={30} className="text-white" />
          )}
        </button>
      </div>
    </>
  );
}
