import { media } from "@/config/media";
import { formatPrice, priceRange, services, startingPrice } from "@/config/services";
import { site } from "@/config/site";

/**
 * schema.org data for Google's local results: a HairSalon with its address,
 * hours, contact details and the styles it offers.
 */
function businessSchema() {
  const { location, contact } = site;
  const sameAs = Object.values(site.socials).filter(Boolean);
  const range = priceRange();

  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    description: site.seo.description,
    slogan: site.tagline,
    image: [`${site.url}${media.hero.src}`, `${site.url}/opengraph-image`],
    logo: `${site.url}/icon`,
    telephone: contact.phone,
    priceRange: `${formatPrice(range.min)}-${formatPrice(range.max)}`,
    currenciesAccepted: "USD",
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: location.city,
      addressRegion: location.region,
      postalCode: location.postalCode,
      addressCountry: location.country,
    },
    areaServed: location.areaServed.map((name) => ({
      "@type": "City",
      name: `${name}, ${location.regionName}`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: location.openingHours.days,
        opens: location.openingHours.opens,
        closes: location.openingHours.closes,
      },
    ],
    knowsAbout: services.map((s) => s.name),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Braiding styles",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: startingPrice(s),
          maxPrice: Math.max(...s.prices.map((p) => p.amount)),
          priceCurrency: "USD",
        },
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.blurb,
          image: s.image ? `${site.url}${s.image}` : undefined,
        },
      })),
    },
    ...(sameAs.length > 0 && { sameAs }),
  };
}

function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    publisher: { "@id": `${site.url}/#business` },
    inLanguage: "en-US",
  };
}

export function StructuredData() {
  const json = JSON.stringify([businessSchema(), websiteSchema()]).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
