import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now },
    { url: `${SITE_URL}/scam-help`, lastModified: now },
    { url: `${SITE_URL}/pricing`, lastModified: now },
    ...categories.map((category) => ({
      url: `${SITE_URL}/category/${category.slug}`,
      lastModified: now,
    })),
  ];
}
