import type { MetadataRoute } from "next";
import { locales } from "@/shared/i18n/config";
import { listAllArtworkSlugs } from "@/modules/artworks";
import { legalDocKeys } from "@/modules/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, "");
  const slugs = listAllArtworkSlugs();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of [
      "",
      "/archive",
      "/masters",
      "/exhibitions",
      "/atelier",
      "/journal",
    ]) {
      entries.push({
        url: `${siteUrl}/${locale}${route}`,
        changeFrequency: "weekly",
        priority: route === "" ? 1.0 : 0.8,
      });
    }
    for (const slug of slugs) {
      entries.push({
        url: `${siteUrl}/${locale}/archive/${slug}`,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
    for (const doc of legalDocKeys) {
      entries.push({
        url: `${siteUrl}/${locale}/legal/${doc}`,
        changeFrequency: "yearly",
        priority: 0.4,
      });
    }
  }

  return entries;
}
