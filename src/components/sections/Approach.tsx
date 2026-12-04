import { media } from "@/config/media";
import { Reveal } from "@/components/motion/Reveal";
import { Container, Eyebrow } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { BookingButton } from "@/features/booking/ui/BookingButton";
import { cn } from "@/lib/cn";

const callouts = [
  { label: "Clean parting", position: "top-[12%] right-[-4%]", side: "right" },
  { label: "Scalp prep", position: "top-[28%] left-[-4%]", side: "left" },
  { label: "Even tension", position: "top-[50%] right-[-4%]", side: "right" },
  { label: "Sealed ends", position: "top-[70%] left-[-4%]", side: "left" },
] as const;

export function Approach() {
  return (
    <section id="approach" className="bg-moss-900 py-24 text-linen-50 md:py-36">
      <Container className="grid items-center gap-16 md:grid-cols-2 md:gap-20">
        <Reveal from="scale" className="relative mx-4 md:mx-8">
          <ImageSlot media={media.approach} tone="sand" className="aspect-[4/5] w-full" />
          {callouts.map((c, i) => (
            <Reveal
              key={c.label}
              from={c.side}
              delay={400 + i * 150}
              className={cn("absolute flex items-center", c.position, c.side === "left" && "flex-row-reverse")}
            >
              <span aria-hidden="true" className="h-px w-8 bg-moss-900 md:w-14" />
              <span className="bg-linen-50 px-3 py-1.5 text-xs font-medium tracking-wide whitespace-nowrap text-moss-900 md:text-sm">
                {c.label}
              </span>
            </Reveal>
          ))}
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>Our approach</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-4xl leading-[1.05] font-medium md:text-6xl">The anatomy of a neat install</h2>
          </Reveal>
          <Reveal delay={200} className="mt-8 max-w-md text-base leading-relaxed font-light">
            <div className="space-y-4">
            <p>
              Every appointment starts with a look at your scalp and a gentle detangle. We part with a fine comb,
              braid with steady, even tension and seal the ends so they hold their shape.
            </p>
            <p>No rushing, and no pulling at your edges.</p>
            </div>
          </Reveal>
          <Reveal delay={300} className="mt-10">
            <BookingButton variant="light" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
