import { cn } from "@/lib/cn";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-16", className)}>{children}</div>;
}

/** Small uppercase label above a heading. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("text-xs font-medium tracking-[0.24em] uppercase", className)}>{children}</p>
  );
}
