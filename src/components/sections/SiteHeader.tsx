"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { BookingButton } from "@/features/booking/ui/BookingButton";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/**
 * Floating, frosted nav bar — the one rounded element in the system.
 * Light over the hero photo, then switches to ink once the page scrolls past it.
 */
export function SiteHeader() {
  const [overHero, setOverHero] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setOverHero(window.scrollY < window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const light = overHero && !menuOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-10 md:pt-6">
      <div
        className={cn(
          "mx-auto max-w-6xl rounded-lg border backdrop-blur-md transition-colors duration-500",
          light
            ? "border-line-on-brand bg-linen-50/15 text-linen-50"
            : "border-moss-900/15 bg-linen-50/90 text-moss-900",
        )}
      >
        <nav aria-label="Main" className="flex items-center justify-between gap-6 py-2 pr-2 pl-5">
          <a href="#top" className="font-display text-3xl leading-none" aria-label={`${site.name}, back to top`}>
            {site.wordmark.lead}
          </a>

          <ul className="hidden items-center gap-8 text-sm lg:flex">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="py-2 transition-opacity hover:opacity-70">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <BookingButton variant={light ? "light" : "solid"} className="min-h-11 px-5 text-sm">
                Book appointment
              </BookingButton>
            </div>
            <button
              type="button"
              className="grid size-11 place-items-center lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div id="mobile-menu" className="border-t border-moss-900/15 px-5 pt-2 pb-5 lg:hidden">
            <ul className="flex flex-col">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-lg font-medium"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 md:hidden">
              <BookingButton className="w-full" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
