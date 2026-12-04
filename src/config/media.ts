import type { MediaSlot } from "@/components/ui/ImageSlot";

/**
 * Every photo slot on the page, in one place. Photos live in /public/images,
 * named "luhubraiding-<style>.jpg".
 * To swap a photo, drop a new file in /public/images and change `src` here.
 */
const photo = (file: string, alt: string): MediaSlot => ({
  src: `/images/${file}`,
  alt,
  hint: alt,
});

export const media = {
  hero: photo(
    "luhubraiding-boho-knotless-braids-highlights-long.jpg",
    "Long boho knotless braids with curly strands and honey highlights, seen from behind",
  ),
  philosophy: photo(
    "luhubraiding-passion-twists-honey-brown.jpg",
    "Client wearing honey-brown passion twists with curly ends",
  ),
  craftTallA: photo(
    "luhubraiding-knotless-box-braids-medium.jpg",
    "Back view of medium knotless box braids with neat square parts",
  ),
  craftTallB: photo(
    "luhubraiding-senegalese-twists-honey-blonde-beads.jpg",
    "Black and honey-blonde Senegalese twists finished with wooden beads",
  ),
  craftSmall: photo(
    "luhubraiding-kids-cornrows-braided-buns-beads.jpg",
    "Child's patterned cornrows gathered into braided buns, with a beaded braid",
  ),
  signature: photo(
    "luhubraiding-goddess-faux-locs-black-back.jpg",
    "Back view of black goddess faux locs with curly ends",
  ),
  signatureWide: photo(
    "luhubraiding-boho-knotless-braids-highlights-back.jpg",
    "Boho knotless braids with highlights and neat square parts, seen from behind",
  ),
  approach: photo(
    "luhubraiding-stitch-cornrows-jumbo-bun-back.jpg",
    "Stitch cornrows leading up into a jumbo braided bun, with clean parts",
  ),
} as const satisfies Record<string, MediaSlot>;
