import { unstable_cache } from "next/cache";
import { listBlogs, listNews } from "@/lib/repo";
import type { BlogDoc, NewsDoc } from "@/lib/models";

// Cached fetchers for the landing page so it can render with ISR (120s) rather
// than hitting Mongo on every request.

export const getGlimpseBlogs = unstable_cache(
  async (): Promise<Omit<BlogDoc, "body">[]> => {
    const { items } = await listBlogs({ status: "published", limit: 7 });
    return items;
  },
  ["landing-glimpse-blogs"],
  { revalidate: 120, tags: ["blogs"] }
);

export const getTickerNews = unstable_cache(
  async (): Promise<NewsDoc[]> => {
    const { items } = await listNews({ limit: 16 });
    return items;
  },
  ["landing-ticker-news"],
  { revalidate: 120, tags: ["news"] }
);
