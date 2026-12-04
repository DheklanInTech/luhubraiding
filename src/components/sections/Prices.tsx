"use client";

import { useRef } from "react";
import { services } from "@/config/services";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";
import { BookingButton } from "@/features/booking/ui/BookingButton";

export function Prices() {
  const track = useRef<HTMLUListElement>(null);

  function scrollByCard(direction: 1 | -1) {
    const list = track.current;
    const card = list?.querySelector("li");
    if (!list || !card) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    list.scrollBy({ left: direction * (card.clientWidth + gap), behavior: "smooth" });
  }

  return (
    <section id="prices" className="py-12 md:py-20">
      <Container>
        <div className="bg-sand-200 py-12 md:py-16">
          <div className="grid gap-10 px-6 md:grid-cols-12 md:px-12">
            <div className="flex flex-col justify-between gap-8 md:col-span-4">
              <div>
                <Reveal>
                  <h2 className="text-4xl leading-[1.05] font-medium md:text-5xl">
                    Styles
                    <br />
                    &amp; prices
                  </h2>
                </Reveal>
                <Reveal delay={100}>
                  <p className="mt-5 max-w-xs text-sm leading-relaxed font-light md:text-base">
                    Prices start from the amounts shown and depend on size and length. Tap a style to book it.
                  </p>
                </Reveal>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => scrollByCard(-1)}
                  aria-label="Previous styles"
                  className="grid size-12 place-items-center border border-moss-900 transition-colors hover:bg-moss-900 hover:text-linen-50"
                >
                  <ArrowLeftIcon />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard(1)}
                  aria-label="Next styles"
                  className="grid size-12 place-items-center border border-moss-900 transition-colors hover:bg-moss-900 hover:text-linen-50"
                >
                  <ArrowRightIcon />
                </button>
              </div>
            </div>

            <ul
              ref={track}
              className="no-scrollbar -mr-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pr-6 md:col-span-8 md:-mr-12 md:pr-12"
            >
              {services.map((service, i) => (
                <li key={service.id} className="w-[72%] shrink-0 snap-start sm:w-[45%] lg:w-[31%]">
                  <Reveal delay={i * 90} className="flex h-full flex-col bg-linen-50">
                    <ImageSlot
                      media={{ src: service.image, alt: `${service.name} by Luhubraiding`, hint: `${service.name} photo` }}
                      tone="stone"
                      sizes="(min-width: 1024px) 20vw, 70vw"
                      className="aspect-[4/5] w-full"
                    />
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-base font-medium">{service.name}</h3>
                      </div>
                      <p className="mt-1 text-sm font-medium">From {service.priceFrom}</p>
                      <p className="mt-2 flex-1 text-sm leading-relaxed font-light">{service.blurb}</p>
                      <BookingButton serviceId={service.id} variant="outline" className="mt-4 min-h-11 w-full text-sm">
                        Book this style
                      </BookingButton>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
