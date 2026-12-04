import { media } from "@/config/media";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollShift } from "@/components/motion/ScrollShift";
import { ImageSlot } from "@/components/ui/ImageSlot";

/** Two oversized lines that drift in opposite directions, with photo chips set into the type. */
export function Statement() {
  return (
    <section aria-label="Gentle hands. Lasting braids." className="overflow-hidden py-24 md:py-36">
      <ScrollShift x={90}>
        <div className="flex items-center gap-[2vw] pl-[6vw]">
          <Reveal from="mask" className="hidden sm:block">
            <ImageSlot media={media.chipA} tone="sand" quiet className="h-[9vw] w-[18vw]" />
          </Reveal>
          <p className="font-display text-[13vw] leading-none whitespace-nowrap text-moss-900 md:text-[10vw]">
            Gentle hands.
          </p>
        </div>
      </ScrollShift>
      <ScrollShift x={-90}>
        <div className="mt-[1vw] flex items-center gap-[2vw] pl-[2vw]">
          <p className="font-display text-[13vw] leading-none whitespace-nowrap text-moss-900 md:text-[10vw]">
            Lasting braids.
          </p>
          <Reveal from="mask" delay={150} className="hidden sm:block">
            <ImageSlot media={media.chipB} tone="stone" quiet className="h-[9vw] w-[8vw]" />
          </Reveal>
          <Reveal from="mask" delay={300} className="hidden sm:block">
            <ImageSlot media={media.chipC} tone="sage" quiet className="h-[9vw] w-[8vw]" />
          </Reveal>
        </div>
      </ScrollShift>
    </section>
  );
}
