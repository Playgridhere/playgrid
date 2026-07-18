// Shared data models for the PlayGrid backend. Dates are stored as ISO strings
// so documents serialize cleanly to the client without ObjectId/Date wrappers.

export type BlogStatus = "draft" | "published";

// Collection schema types omit _id (the driver supplies it as ObjectId).
// The serialized (client-facing) variants below carry _id as a string.

export interface Blog {
  sport: string; // sport slug (see lib/sports.ts)
  slug: string; // unique, url-safe
  title: string;
  excerpt: string;
  coverImage: string;
  body: string; // markdown
  tags: string[];
  author: string;
  status: BlogStatus;
  readingTime: number; // minutes
  publishedAt: string | null; // ISO
  updatedAt: string; // ISO
  seo: { title: string; description: string };
}

export type NewsCategory =
  | "breaking"
  | "transfer"
  | "result"
  | "injury"
  | "preview";

export const NEWS_CATEGORIES: NewsCategory[] = [
  "breaking",
  "transfer",
  "result",
  "injury",
  "preview",
];

export interface News {
  sport: string; // sport slug
  headline: string;
  summary: string;
  source: string;
  sourceUrl: string;
  imageUrl: string;
  category: NewsCategory;
  publishedAt: string; // ISO
  ingestedAt: string; // ISO
  isLive: boolean;
  // stable de-dupe key (slugified sport + headline)
  dedupeKey?: string;
}

export interface SportDoc {
  slug: string;
  name: string;
  category: string;
  accent: string;
  glyph: string;
  image: string;
  tagline: string;
}

export interface Admin {
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
}

export const COLLECTIONS = {
  blogs: "blogs",
  news: "news",
  sports: "sports",
  admins: "admins",
} as const;

// Client-facing shapes returned by the API / repo (ObjectId serialized).
export type BlogDoc = Blog & { _id: string };
export type NewsDoc = News & { _id: string };
