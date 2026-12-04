import { media } from "@/config/media";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollShift } from "@/components/motion/ScrollShift";
import { Container, Eyebrow } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { BookingButton } from "@/features/booking/ui/BookingButton";

export function Philosophy() {
  return (
    <section id="about" className="py-24 md:py-36">
      <Container className="grid items-center gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-6 lg:col-span-5">
          <Reveal>
            <Eyebrow>About Luhubraiding</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-4xl leading-[1.1] font-medium md:text-5xl">
              A calmer way to wear protective styles: neat parts, healthy edges.
            </h2>
          </Reveal>
          <Reveal delay={200} className="mt-8 max-w-md text-base leading-relaxed font-light">
            <div className="space-y-4">
            <p>
              Luhubraiding is about careful, unhurried braiding. Clean sections, even tension and finishes that
              look as good in week four as on day one.
            </p>
            <p>We believe a style should protect your hair, not pull at it. So we take our time.</p>
            </div>
          </Reveal>
          <Reveal delay={300} className="mt-10">
            <BookingButton />
          </Reveal>
        </div>

        <div className="md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7">
          <ScrollShift y={-40}>
            <Reveal from="scale">
              <ImageSlot media={media.philosophy} tone="sand" className="aspect-[4/5] w-full" />
            </Reveal>
          </ScrollShift>
        </div>
      </Container>
    </section>
  );
}
