import { brandMark } from "@/components/seo/brandMark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iPhone and iPad. */
export default function AppleIcon() {
  return brandMark(size.width);
}
