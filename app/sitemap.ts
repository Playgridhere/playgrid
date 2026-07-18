import type { MetadataRoute } from "next";
import { SPORTS } from "@/lib/sports";
import { COMMUNITY } from "@/lib/content";
import { allBlogSlugs } from "@/lib/repo";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://playgrid.example";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const slugs = await allBlogSlugs();
    blogRoutes = slugs.map((b) => ({
      url: `${BASE}/blog/${b.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));
  } catch {
    // DB unreachable at build — ship the static routes only.
  }

  return [
    { url: BASE, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/blog`, changeFrequency: "daily", priority: 0.8 },
    { url: `${BASE}/live`, changeFrequency: "always", priority: 0.8 },
    ...SPORTS.map((s) => ({
      url: `${BASE}/sports/${s.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
    ...blogRoutes,
    ...COMMUNITY.map((p) => ({
      url: `${BASE}/discussions/${p.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.6,
    })),
  ];
}
