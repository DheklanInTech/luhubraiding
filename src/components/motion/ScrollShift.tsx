"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

interface ScrollShiftProps {
  children: React.ReactNode;
  /** Horizontal travel in px across the element's pass through the viewport. */
  x?: number;
  /** Vertical travel in px (parallax). Positive moves down as you scroll. */
  y?: number;
  className?: string;
  /** Only move while this media query matches, e.g. "(min-width: 768px)". */
  media?: string;
}

/**
 * Scroll-linked movement: the element drifts as it passes through the
 * viewport. Writes the transform directly (no re-renders) once per frame.
 */
export function ScrollShift({ children, x = 0, y = 0, className, media }: ScrollShiftProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const query = media ? window.matchMedia(media) : null;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (query && !query.matches) {
        node.style.transform = "";
        return;
      }
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 as the element enters from below, +1 as it leaves at the top.
      const progress = Math.max(-1, Math.min(1, 1 - (rect.top + rect.height / 2) / (vh / 2)));
      node.style.transform = `translate3d(${progress * x}px, ${progress * y}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [x, y, media]);

  return (
    <div ref={ref} data-scroll-linked className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
