import { services } from "@/config/services";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { InstagramIcon, TikTokIcon } from "@/components/ui/icons";

export function SiteFooter() {
  const socials = [
    { label: "Instagram", href: site.socials.instagram, Icon: InstagramIcon },
    { label: "TikTok", href: site.socials.tiktok, Icon: TikTokIcon },
  ].filter((s) => s.href);

  return (
    <footer id="contact" className="pt-20 pb-10 text-moss-900">
      <Container>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-display text-6xl leading-[0.9]">
              {site.wordmark.lead}<span className="block">{site.wordmark.tail}</span>
            </p>
            <p className="mt-3 text-sm font-light">{site.tagline}.</p>
          </div>

          <nav aria-label="Footer" className="text-sm md:col-span-2">
            <h3 className="mb-4 font-medium">Explore</h3>
            <ul className="space-y-3 font-light">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-sm md:col-span-2">
            <h3 className="mb-4 font-medium">Styles</h3>
            <ul className="space-y-3 font-light">
              {services.slice(0, 5).map((s) => (
                <li key={s.id}>
                  <a href="#prices" className="hover:underline">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <address className="text-sm not-italic md:col-span-4">
            <h3 className="mb-4 font-medium">Visit &amp; contact</h3>
            <ul className="space-y-3 font-light">
              <li>
                Call or text:{" "}
                <a href={`tel:${site.contact.phone}`} className="hover:underline">
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                Email:{" "}
                <a href={`mailto:${site.contact.email}`} className="hover:underline">
                  {site.contact.email}
                </a>
              </li>
              <li>{site.contact.address}</li>
              <li>{site.contact.hours}</li>
            </ul>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-3">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid size-11 place-items-center border border-moss-900 transition-colors hover:bg-moss-900 hover:text-linen-50"
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </address>
        </div>

        <p className="mt-16 border-t border-moss-900/15 pt-6 text-xs font-light">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
