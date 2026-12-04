import { services } from "@/config/services";
import { site } from "@/config/site";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { PolicyList } from "@/components/ui/PolicyList";
import { buttonClasses } from "@/components/ui/Button";
import { MessageIcon } from "@/components/ui/icons";
import { BookingButton } from "@/features/booking/ui/BookingButton";

export function Prices() {
  return (
    <section id="prices" className="py-12 md:py-20">
      <Container>
        <div className="bg-sand-200 px-4 py-10 sm:px-6 md:px-12 md:py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
            <Reveal>
              <h2 className="text-4xl leading-[1.05] font-medium md:text-5xl">Styles &amp; prices</h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-sm text-sm leading-relaxed font-light md:text-right md:text-base">
                We work with all hair textures. Prices start from the amounts shown and depend on size and length.
                Tap a style to book it.
              </p>
            </Reveal>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:mt-12 md:grid-cols-3 lg:grid-cols-4">
            {services.map((service, i) => (
              <li key={service.id}>
                <Reveal delay={(i % 4) * 90} className="flex h-full flex-col bg-linen-50">
                  <ImageSlot
                    media={{ src: service.image, alt: `${service.name} by Luhubraiding`, hint: `${service.name} photo` }}
                    tone="stone"
                    sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 50vw"
                    className="aspect-[4/5] w-full"
                  />
                  <div className="flex flex-1 flex-col p-3 sm:p-4">
                    <h3 className="text-sm leading-snug font-medium sm:text-base">{service.name}</h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed font-light sm:text-sm">
                      {service.blurb}
                    </p>
                    <BookingButton
                      serviceId={service.id}
                      variant="outline"
                      className="mt-3 min-h-11 w-full px-2 text-xs sm:mt-4 sm:text-sm"
                    >
                      Book<span className="hidden sm:inline">&nbsp;this style</span>
                    </BookingButton>
                  </div>
                </Reveal>
              </li>
            ))}
            <li>
              <Reveal delay={(services.length % 4) * 90} className="flex h-full flex-col justify-between gap-6 bg-moss-900 p-4 text-linen-50 sm:p-6">
                <div>
                  <h3 className="font-display text-3xl leading-[1.05] sm:text-4xl">And more</h3>
                  <p className="mt-3 text-xs leading-relaxed font-light sm:text-sm">
                    Don&apos;t see your style listed? Feel free to reach out. We&apos;re happy to talk it through.
                  </p>
                </div>
                <a
                  href={`sms:${site.contact.phone}`}
                  className={buttonClasses("light", "min-h-11 w-full gap-2 px-2 text-xs sm:text-sm")}
                >
                  <MessageIcon className="size-4 shrink-0" />
                  Text us
                </a>
              </Reveal>
            </li>
          </ul>

          <div id="policies" className="mt-12 grid scroll-mt-28 gap-6 md:mt-16 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <h3 className="text-2xl leading-tight font-medium md:text-3xl">Booking policies</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed font-light">
                Please read these before booking. Tap a policy to open it.
              </p>
            </div>
            <PolicyList className="md:col-span-8" />
          </div>
        </div>
      </Container>
    </section>
  );
}
