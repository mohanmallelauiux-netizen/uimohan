import type { MetadataRoute } from "next";
import { getPublicSiteUrl } from "@/lib/site-url";

const base = getPublicSiteUrl();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
