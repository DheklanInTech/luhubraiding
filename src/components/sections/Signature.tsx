import { media } from "@/config/media";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollShift } from "@/components/motion/ScrollShift";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { buttonClasses } from "@/components/ui/Button";

export function Signature() {
  return (
    <section id="styles" className="relative overflow-hidden pb-24 md:pb-36">
      <Container className="relative">
        <div className="grid items-start gap-8 md:grid-cols-12">
          <div className="relative z-10 md:col-span-5">
            <Reveal>
              <h2 className="text-4xl leading-[1.05] font-medium md:text-5xl">
                Every style,
                <br />
                one standard
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 max-w-sm text-base leading-relaxed font-light">
                Knotless and box braids, cornrows, Fulani, twists, locs and kids&apos; styles, all held to the same neat finish.
              </p>
            </Reveal>
          </div>
          <Reveal from="right" className="relative z-10 md:col-span-5 md:col-start-8">
            <ImageSlot media={media.signature} tone="stone" className="aspect-[16/10] w-full" />
          </Reveal>
        </div>

        {/* Oversized decorative word, as in the brand's "new" block. */}
        <ScrollShift x={-120} className="pointer-events-none relative z-0 mt-6 md:-mt-[2vw]">
          <p
            aria-hidden="true"
            className="font-display text-[34vw] leading-[0.8] tracking-[-0.04em] whitespace-nowrap text-sage-500 md:text-[26vw]"
          >
            braids
          </p>
        </ScrollShift>

        <div className="relative z-10 -mt-[6vw] grid items-end gap-8 md:-mt-[7vw] md:grid-cols-12">
          <Reveal from="mask" className="md:col-span-5 md:col-start-3">
            <ImageSlot media={media.signatureWide} tone="sand" className="aspect-[16/10] w-full" />
          </Reveal>
          <Reveal delay={150} className="md:col-span-4 md:col-start-9">
            <p className="text-sm leading-relaxed font-light md:text-base">
              Choose your style, size and length, and we&apos;ll tell you how long it takes and what you&apos;ll need.
              Bring your own extensions or let us provide them.
            </p>
            <a href="#prices" className={buttonClasses("outline", "mt-6")}>
              See prices
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
