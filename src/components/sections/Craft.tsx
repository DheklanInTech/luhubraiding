import { media } from "@/config/media";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";

export function Craft() {
  return (
    <section className="pb-24 md:pb-36">
      <Container className="grid gap-4 md:grid-cols-3 md:gap-5">
        <Reveal from="mask" className="md:row-span-2">
          <ImageSlot media={media.craftTallA} tone="stone" className="aspect-[3/4] h-full w-full" />
        </Reveal>
        <Reveal from="mask" delay={150} className="md:row-span-2">
          <ImageSlot media={media.craftTallB} tone="sand" className="aspect-[3/4] h-full w-full" />
        </Reveal>

        <div className="flex flex-col justify-between gap-8 py-4 md:pl-4">
          <Reveal>
            <h2 className="text-4xl leading-[1.05] font-medium md:text-5xl">
              Pure care,
              <br />
              by hand
            </h2>
          </Reveal>
          <Reveal delay={150} className="text-sm leading-relaxed font-light md:text-base">
            <div className="space-y-3">
            <p>Every section is parted by hand and checked before the next one starts.</p>
            <p>Light products, gentle tension and patient hands help your braids sit flat and feel comfortable from the first night.</p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={250} className="md:pl-4">
          <ImageSlot media={media.craftSmall} tone="sage" className="aspect-[16/10] w-full" />
        </Reveal>
      </Container>
    </section>
  );
}
