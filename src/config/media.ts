import type { MediaSlot } from "@/components/ui/ImageSlot";

/**
 * Every photo slot on the page, in one place. Photos live in /public/images,
 * named "luhubraiding-<style>.jpg" and stamped with Luhubraiding metadata.
 * To swap a photo, drop a new file in /public/images and change `src` here.
 */
const photo = (file: string, alt: string): MediaSlot => ({
  src: `/images/${file}`,
  alt,
  hint: alt,
});

export const media = {
  hero: photo(
    "luhubraiding-goddess-faux-locs-burgundy.jpg",
    "Back view of burgundy goddess faux locs with curly ends",
  ),
  philosophy: photo(
    "luhubraiding-passion-twists-honey-blonde.jpg",
    "Smiling client wearing honey-blonde passion twists with neat square parts",
  ),
  craftTallA: photo(
    "luhubraiding-fulani-braids-purple.jpg",
    "Purple and black Fulani braids with curved cornrows at the front",
  ),
  craftTallB: photo(
    "luhubraiding-stitch-feed-in-braids-blue.jpg",
    "Stitch feed-in cornrows with blue braided ends",
  ),
  craftSmall: photo(
    "luhubraiding-kids-cornrows-star-pattern.jpg",
    "Top view of a child's star-pattern cornrows into two ponytails",
  ),
  signature: photo(
    "luhubraiding-butterfly-locs-honey-brown.jpg",
    "Long honey-brown butterfly locs seen from behind",
  ),
  signatureWide: photo(
    "luhubraiding-box-braids-mid-back.jpg",
    "Back view of mid-back box braids with neat square parts",
  ),
  approach: photo(
    "luhubraiding-tribal-cornrows-braided-bun.jpg",
    "Curved tribal cornrows leading into a braided bun, with clean parts",
  ),
  chipA: photo(
    "luhubraiding-kids-cornrow-ponytails-beads.jpg",
    "Child with cornrows gathered into two beaded ponytails",
  ),
  chipB: photo(
    "luhubraiding-kids-senegalese-twists-copper.jpg",
    "Child wearing copper Senegalese twists with gold cuffs",
  ),
  chipC: photo(
    "luhubraiding-kids-cornrows-bow-beads.jpg",
    "Child's patterned cornrows finished with a blue bow and bright beads",
  ),
} as const satisfies Record<string, MediaSlot>;
