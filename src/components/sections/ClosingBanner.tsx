import { Reveal } from "@/components/motion/Reveal";
import { ScrollShift } from "@/components/motion/ScrollShift";
import { Container } from "@/components/ui/Container";
import { BookingButton } from "@/features/booking/ui/BookingButton";

export function ClosingBanner() {
  return (
    <section className="mt-12 overflow-hidden bg-stone-200 py-20 md:mt-20 md:py-28">
      <Container className="grid items-center gap-10 md:grid-cols-12">
        <ScrollShift y={-30} className="md:col-span-4">
          <Reveal from="scale">
            <p aria-hidden="true" className="font-display text-[34vw] leading-[0.8] text-sage-500 md:text-[15vw]">
              l
              <span className="text-moss-900">u</span>
            </p>
          </Reveal>
        </ScrollShift>
        <div className="md:col-span-8">
          <Reveal>
            <h2 className="text-4xl leading-[1.1] font-medium md:text-5xl">
              Braided with intention.
              <br />
              Made for real hair.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 text-base font-light">Neat parts. Healthy edges. Braids that last.</p>
          </Reveal>
          <Reveal delay={220} className="mt-8">
            <BookingButton />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
