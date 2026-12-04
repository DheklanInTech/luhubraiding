/**
 * Business facts shown on the page. Anything in [BRACKETS] is a placeholder
 * the owner should replace before launch.
 */
export const site = {
  name: "Luhubraiding",
  wordmark: { lead: "luhu", tail: "braiding" },
  tagline: "Neat braids for real hair",
  description:
    "Luhubraiding is a hair braiding studio for knotless and box braids, cornrows, Fulani braids, twists, faux locs and kids' styles. Book your appointment online.",
  nav: [
    { label: "About", href: "#about" },
    { label: "Styles", href: "#styles" },
    { label: "Our approach", href: "#approach" },
    { label: "Prices", href: "#prices" },
    { label: "Contact", href: "#contact" },
  ],
  contact: {
    /** Shown on the page. Bookings go to WHATSAPP_OWNER_NUMBER in .env — keep the two in step. */
    phone: "+12403179887",
    email: "luhubraiding@gmail.com",
    address: "Bessemer, Alabama 35022",
    hours: "Mon-Fri 9am-5pm",
  },
  /** Leave a URL empty to hide that link. */
  socials: {
    instagram: "",
    tiktok: "",
  },
} as const;

export type Site = typeof site;
