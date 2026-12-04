import { ScrollShift } from "@/components/motion/ScrollShift";

const drift = "(min-width: 768px)";

/**
 * Two oversized lines. On larger screens they drift in opposite directions;
 * on phones they sit still and centred so nothing is cut off.
 */
export function Statement() {
  return (
    <section aria-label="Gentle hands. Lasting braids." className="overflow-hidden py-16 md:py-36">
      <ScrollShift x={90} media={drift}>
        <p className="text-center font-display text-[14vw] leading-none whitespace-nowrap text-moss-900 md:pl-[6vw] md:text-left md:text-[10vw]">
          Gentle hands.
        </p>
      </ScrollShift>
      <ScrollShift x={-90} media={drift}>
        <p className="mt-2 text-center font-display text-[14vw] leading-none whitespace-nowrap text-moss-900 md:mt-[1vw] md:pl-[2vw] md:text-left md:text-[10vw]">
          Lasting braids.
        </p>
      </ScrollShift>
    </section>
  );
}
