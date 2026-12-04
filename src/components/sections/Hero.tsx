import { media } from "@/config/media";
import { site } from "@/config/site";
import { ScrollShift } from "@/components/motion/ScrollShift";
import { Reveal } from "@/components/motion/Reveal";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { BookingButton } from "@/features/booking/ui/BookingButton";

/**
 * Full-bleed photo with the oversized wordmark bleeding off the bottom edge,
 * as in the brand's hero. Photo and wordmark move at different speeds on scroll.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-moss-900"
    >
      <ScrollShift y={140} className="absolute inset-0 scale-110">
        <ImageSlot
          media={media.hero}
          tone="moss"
          priority
          sizes="100vw"
          quiet
          className="h-full w-full"
        />
      </ScrollShift>
      {/* A flat moss tint (not a gradient) so the linen type stays readable on any photo. */}
      <div aria-hidden="true" className="absolute inset-0 bg-moss-900/40" />

      <Reveal
        delay={300}
        className="absolute top-[22%] right-6 left-6 z-10 md:top-[30%] md:right-16 md:left-auto md:max-w-sm"
      >
        <div className="flex flex-col items-start gap-6 md:items-end md:text-right">
          <div>
            <p className="text-3xl leading-snug font-medium text-linen-50">{site.tagline}.</p>
            <p className="mt-2 text-sm font-light tracking-wide text-linen-50/90">
              Hair braiding in {site.location.city}, {site.location.regionName}
            </p>
          </div>
          <BookingButton variant="light" />
        </div>
      </Reveal>

      <h1 className="absolute inset-x-0 bottom-0 z-0 translate-y-[6%] select-none">
        <span className="sr-only">
          {site.name}: hair braiding in {site.location.city}, {site.location.regionName}
        </span>
        <Reveal from="mask" className="pl-[2vw]">
          <span
            aria-hidden="true"
            className="block font-display text-[42vw] leading-[0.9] tracking-[-0.04em] text-linen-50 md:text-[33vw]"
          >
            {site.wordmark.lead}
          </span>
        </Reveal>
      </h1>

      <Reveal
        from="right"
        delay={600}
        className="absolute right-6 bottom-6 z-10 hidden md:right-16 md:bottom-10 md:block"
      >
        <span
          aria-hidden="true"
          className="font-display text-[5.5vw] leading-none text-linen-50 italic"
        >
          {site.wordmark.tail}
        </span>
      </Reveal>
    </section>
  );
}
