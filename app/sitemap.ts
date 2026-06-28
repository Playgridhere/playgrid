import type { MetadataRoute } from "next";
import { SPORTS } from "@/lib/sports";

const BASE = "https://playgrid.example";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, changeFrequency: "daily", priority: 1 },
    ...SPORTS.map((s) => ({
      url: `${BASE}/sports/${s.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
  ];
}
