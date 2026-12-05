/**
 * The styles offered and their prices. This single list feeds the price grid,
 * the booking form and the search-engine data, so a style or price changed
 * here updates everywhere.
 */

/** One price on a style's card: a size ("Large"), a variant ("Boho locs"), or just the price. */
export interface PriceOption {
  /** Shown as a small heading above a run of options, e.g. "Senegalese twists". */
  group?: string;
  label?: string;
  /** Whole US dollars. */
  amount: number;
  /** Shown as "From $X" when the final price depends on the client. */
  startingAt?: boolean;
}

export interface Service {
  id: string;
  name: string;
  blurb: string;
  /** In the order they should be listed on the card. */
  prices: readonly PriceOption[];
  /** Path under /public, e.g. "/images/luhubraiding-box-braids.jpg". Empty shows a placeholder. */
  image: string;
}

/** The length the listed prices are quoted for. */
export const PRICED_LENGTH = "mid-back length";

export const services = [
  {
    id: "knotless-braids",
    name: "Knotless braids",
    blurb: "Start flat at the root with your own hair, for less pull on the scalp.",
    prices: [
      { label: "Jumbo", amount: 200 },
      { label: "Large", amount: 220 },
      { label: "Medium", amount: 240 },
      { label: "Small", amount: 260 },
    ],
    image: "/images/luhubraiding-knotless-box-braids-medium.jpg",
  },
  {
    id: "box-braids",
    name: "Box braids",
    blurb: "Classic square parts with a neat, even finish.",
    prices: [
      { label: "Medium", amount: 220 },
      { label: "Small", amount: 240 },
    ],
    image: "/images/luhubraiding-goddess-box-braids-curly-ends.jpg",
  },
  {
    id: "boho-braids",
    name: "Boho knotless braids",
    blurb: "Knotless braids with loose curly strands left out for a soft, boho finish.",
    prices: [
      { label: "Jumbo", amount: 210 },
      { label: "Large", amount: 230 },
      { label: "Medium", amount: 280 },
      { label: "Small", amount: 300 },
    ],
    image: "/images/luhubraiding-boho-knotless-braids-highlights-back.jpg",
  },
  {
    id: "cornrows",
    name: "Cornrows & stitch braids",
    blurb: "Straight-back or stitch rows braided close to the scalp.",
    prices: [
      { label: "Simple cornrows", amount: 100 },
      { label: "6 stitch braids", amount: 150 },
    ],
    image: "/images/luhubraiding-kids-straight-back-cornrows-ponytail.jpg",
  },
  {
    id: "fulani-braids",
    name: "Fulani braids",
    blurb: "A centre row with side braids, finished with beads or cuffs if you like.",
    prices: [
      { label: "Large", amount: 220 },
      { label: "Medium", amount: 230 },
      { label: "Small", amount: 250 },
    ],
    image: "/images/luhubraiding-stitch-cornrows-jumbo-bun-back.jpg",
  },
  {
    id: "twists",
    name: "Senegalese & kinky twists",
    blurb: "Two-strand twists in a smooth or textured finish.",
    prices: [
      { group: "Senegalese twists", label: "Large", amount: 210 },
      { group: "Senegalese twists", label: "Medium", amount: 230 },
      { group: "Senegalese twists", label: "Small", amount: 260 },
      { group: "Kinky twists", label: "Any size", amount: 260 },
    ],
    image: "/images/luhubraiding-senegalese-twists-black-honey-beads-long.jpg",
  },
  {
    id: "faux-locs",
    name: "Faux, boho & butterfly locs",
    blurb: "Wrapped locs, from sleek and polished to soft and lived-in.",
    prices: [
      { label: "Boho locs", amount: 250 },
      { label: "Butterfly locs", amount: 260 },
      { label: "Faux locs", amount: 270 },
    ],
    image: "/images/luhubraiding-goddess-faux-locs-black-curly-back.jpg",
  },
  {
    id: "crochet-braids",
    name: "Crochet braids",
    blurb: "Curly, wavy or locs hair looped onto cornrows for a quick, light install.",
    prices: [{ label: "Regular crochet", amount: 180 }],
    image: "/images/luhubraiding-crochet-curly-twists-brown-ombre.jpg",
  },
  {
    id: "kids-braids",
    name: "Kids' braids",
    blurb: "Gentle, low-tension styles for little heads.",
    prices: [{ amount: 150, startingAt: true }],
    image: "/images/luhubraiding-kids-side-cornrows-pink-beads.jpg",
  },
] as const satisfies readonly Service[];

export type ServiceId = (typeof services)[number]["id"];

export const serviceIds = services.map((s) => s.id) as [ServiceId, ...ServiceId[]];

export function findService(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

/** "$220" */
export function formatPrice(amount: number): string {
  return `$${amount}`;
}

/** The lowest price on a style, for its "From $X" line. */
export function startingPrice(service: Service): number {
  return Math.min(...service.prices.map((p) => p.amount));
}

/** Lowest and highest price across every style, e.g. for search engines. */
export function priceRange(): { min: number; max: number } {
  const amounts = services.flatMap((s) => s.prices.map((p) => p.amount));
  return { min: Math.min(...amounts), max: Math.max(...amounts) };
}
