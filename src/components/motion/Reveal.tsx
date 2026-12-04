"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type From = "up" | "left" | "right" | "scale" | "mask";

interface RevealProps {
  children: React.ReactNode;
  from?: From;
  /** Milliseconds; use for staggering siblings. */
  delay?: number;
  /** Layout classes for the outer box (grid spans, positioning, spacing). */
  className?: string;
}

/**
 * Fades, slides or unmasks its content the first time it scrolls into view.
 * The outer box is what gets observed and never moves or clips, so the
 * IntersectionObserver always sees its true position; the inner box animates.
 */
export function Reveal({ children, from = "up", delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-from={from} className={cn(visible && "is-visible", className)}>
      <div className="reveal h-full" style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
        {children}
      </div>
    </div>
  );
}
