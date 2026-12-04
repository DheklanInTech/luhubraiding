/**
 * The styles offered. This single list feeds the price grid and the
 * booking form, so a style added here shows up in both places.
 */
export interface Service {
  id: string;
  name: string;
  blurb: string;
  /** Display string, e.g. "$150". Placeholder until the owner sets prices. */
  priceFrom: string;
  /** Path under /public, e.g. "/images/luhubraiding-box-braids.jpg". Empty shows a placeholder. */
  image: string;
}

export const services = [
  {
    id: "knotless-braids",
    name: "Knotless braids",
    blurb: "Start flat at the root with your own hair, for less pull on the scalp.",
    priceFrom: "[PRICE]",
    image: "/images/luhubraiding-knotless-box-braids-medium.jpg",
  },
  {
    id: "box-braids",
    name: "Box braids",
    blurb: "Classic square parts, sized from micro to jumbo.",
    priceFrom: "[PRICE]",
    image: "/images/luhubraiding-goddess-box-braids-curly-ends.jpg",
  },
  {
    id: "cornrows",
    name: "Cornrows & stitch braids",
    blurb: "Straight-back, stitch or patterned rows braided close to the scalp.",
    priceFrom: "[PRICE]",
    image: "/images/luhubraiding-kids-straight-back-cornrows-ponytail.jpg",
  },
  {
    id: "fulani-braids",
    name: "Fulani braids",
    blurb: "A centre row with side braids, finished with beads or cuffs if you like.",
    priceFrom: "[PRICE]",
    image: "/images/luhubraiding-stitch-cornrows-jumbo-bun-back.jpg",
  },
  {
    id: "faux-locs",
    name: "Faux & butterfly locs",
    blurb: "Goddess, butterfly and soft locs, wrapped for a lived-in look.",
    priceFrom: "[PRICE]",
    image: "/images/luhubraiding-goddess-faux-locs-black-curly-back.jpg",
  },
  {
    id: "twists",
    name: "Passion & Senegalese twists",
    blurb: "Two-strand twists in a smooth or textured finish.",
    priceFrom: "[PRICE]",
    image: "/images/luhubraiding-senegalese-twists-black-honey-beads-long.jpg",
  },
  {
    id: "boho-braids",
    name: "Boho braids",
    blurb: "Knotless braids with loose curly strands left out for a soft, boho finish.",
    priceFrom: "[PRICE]",
    image: "/images/luhubraiding-boho-knotless-braids-highlights-back.jpg",
  },
  {
    id: "crochet-braids",
    name: "Crochet braids",
    blurb: "Curly, wavy or locs hair looped onto cornrows for a quick, light install.",
    priceFrom: "[PRICE]",
    image: "/images/luhubraiding-crochet-curly-twists-brown-ombre.jpg",
  },
  {
    id: "kids-braids",
    name: "Kids' braids",
    blurb: "Gentle, low-tension styles for little heads.",
    priceFrom: "[PRICE]",
    image: "/images/luhubraiding-kids-side-cornrows-pink-beads.jpg",
  },
] as const satisfies readonly Service[];

export type ServiceId = (typeof services)[number]["id"];

export const serviceIds = services.map((s) => s.id) as [ServiceId, ...ServiceId[]];

export function findService(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}
