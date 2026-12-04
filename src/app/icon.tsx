import { brandMark } from "@/components/seo/brandMark";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

/** Square brand mark for search results, browser tabs and Android home screens. */
export default function Icon() {
  return brandMark(size.width);
}
