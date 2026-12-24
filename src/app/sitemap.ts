import type { MetadataRoute } from "next";
import { SITE_URL, venues } from "@/lib/venues";

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = venues.map((v) => v.lastVerified).sort().at(-1);
  return [
    { url: `${SITE_URL}/`, lastModified: latest, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/nfl`, lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/nba`, lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    ...venues.map((v) => ({
      url: `${SITE_URL}/venues/${v.slug}`,
      lastModified: v.lastVerified,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
