import { policies } from "@/config/policies";
import { cn } from "@/lib/cn";

/** The booking policies as tap-to-open rows, so they stay short on phones. */
export function PolicyList({ className }: { className?: string }) {
  return (
    <div className={cn("divide-y divide-moss-900/15 border-y border-moss-900/15", className)}>
      {policies.map((policy) => (
        <details key={policy.title} className="group">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-base font-medium [&::-webkit-details-marker]:hidden">
            {policy.title}
            <span aria-hidden="true" className="text-xl leading-none font-light transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <div className="pb-4 text-sm leading-relaxed font-light">
            {"text" in policy && <p>{policy.text}</p>}
            {"points" in policy && (
              <ul className="list-disc space-y-1.5 pl-5">
                {policy.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
