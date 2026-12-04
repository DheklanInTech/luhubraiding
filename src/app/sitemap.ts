import type { MetadataRoute } from "next";
import { media } from "@/config/media";
import { services } from "@/config/services";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const photos = [media.hero.src, ...services.map((s) => s.image)].filter(Boolean);
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [...new Set(photos)].map((src) => `${site.url}${src}`),
    },
  ];
}
