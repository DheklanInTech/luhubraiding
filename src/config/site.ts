/**
 * Business facts shown on the page. Anything in [BRACKETS] is a placeholder
 * the owner should replace before launch.
 */
export const site = {
  name: "Luhubraiding",
  /** Live domain, no trailing slash. Used for canonical URLs, the sitemap and structured data. */
  url: "https://luhubraiding.com",
  wordmark: { lead: "luhu", tail: "braiding" },
  tagline: "Neat braids for real hair",
  nav: [
    { label: "About", href: "#about" },
    { label: "Our approach", href: "#approach" },
    { label: "Styles", href: "#prices" },
    { label: "Policies", href: "#policies" },
    { label: "Contact", href: "#contact" },
  ],
  contact: {
    /** Bookings are texted to this number. E.164 format, used in tel: and sms: links. */
    phone: "+12403179887",
    /** How the number is shown on the page. */
    phoneDisplay: "(240) 317-9887",
    email: "luhuhairbraiding@gmail.com",
    address: "Bessemer, Alabama 35022",
    hours: "Mon-Fri 9am-5pm",
  },
  /** Structured location and hours for search engines. Keep in step with `contact` above. */
  location: {
    city: "Bessemer",
    region: "AL",
    regionName: "Alabama",
    postalCode: "35022",
    country: "US",
    /** Towns the studio and home service cover. Edit to match where the owner actually travels. */
    areaServed: ["Bessemer", "Birmingham", "Hoover", "Hueytown", "McCalla"],
    openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
  },
  seo: {
    title: "Hair Braiding in Bessemer, AL",
    description:
      "Luhubraiding is a hair braider in Bessemer, Alabama serving the Birmingham area. Knotless and box braids, boho and crochet braids, cornrows, Fulani braids, twists, faux locs and kids' braids for all hair textures. Book by text.",
    keywords: [
      "hair braiding Bessemer AL",
      "braider near me",
      "Bessemer hair braider",
      "Birmingham hair braiding",
      "knotless braids Bessemer",
      "box braids Birmingham AL",
      "boho braids",
      "crochet braids",
      "kids braids Bessemer",
      "cornrows",
      "Fulani braids",
      "faux locs",
      "Senegalese twists",
      "home service braider",
    ],
  },
  /** Leave a URL empty to hide that link. */
  socials: {
    instagram: "",
    tiktok: "",
  },
} as const;

export type Site = typeof site;
