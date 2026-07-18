import {
  NEWS_CATEGORIES,
  type Blog,
  type News,
  type NewsCategory,
} from "@/lib/models";
import {
  slugify,
  readingTime,
  excerptFrom,
  newsDedupeKey,
} from "@/lib/blog-utils";

type Raw = Record<string, unknown>;

function str(v: unknown, fallback = ""): string {
  return typeof v === "string" ? v : fallback;
}
function arr(v: unknown): string[] {
  if (Array.isArray(v)) return v.map((x) => String(x)).filter(Boolean);
  if (typeof v === "string")
    return v
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  return [];
}

/** Build a complete Blog document from admin/API input (create). */
export function buildBlog(input: Raw): { blog: Blog } | { error: string } {
  const title = str(input.title).trim();
  const sport = str(input.sport).trim();
  const body = str(input.body);
  if (!title) return { error: "title is required" };
  if (!sport) return { error: "sport is required" };
  if (!body) return { error: "body is required" };

  const slug = slugify(str(input.slug) || title);
  const status = input.status === "published" ? "published" : "draft";
  const now = new Date().toISOString();
  const publishedAt =
    status === "published"
      ? str(input.publishedAt) || now
      : (str(input.publishedAt) || null) || null;

  const blog: Blog = {
    sport,
    slug,
    title,
    excerpt: str(input.excerpt).trim() || excerptFrom(body),
    coverImage: str(input.coverImage).trim() || `/sports/${sport}.webp`,
    body,
    tags: arr(input.tags),
    author: str(input.author).trim() || "PlayGrid Desk",
    status,
    readingTime: readingTime(body),
    publishedAt,
    updatedAt: now,
    seo: {
      title: str((input.seo as Raw)?.title) || title,
      description:
        str((input.seo as Raw)?.description) ||
        str(input.excerpt) ||
        excerptFrom(body),
    },
  };
  return { blog };
}

/** Partial patch for updating a blog. */
export function buildBlogPatch(input: Raw): Partial<Blog> {
  const patch: Partial<Blog> = {};
  if (typeof input.title === "string") patch.title = input.title.trim();
  if (typeof input.sport === "string") patch.sport = input.sport.trim();
  if (typeof input.excerpt === "string") patch.excerpt = input.excerpt.trim();
  if (typeof input.coverImage === "string")
    patch.coverImage = input.coverImage.trim();
  if (typeof input.author === "string") patch.author = input.author.trim();
  if (input.tags !== undefined) patch.tags = arr(input.tags);
  if (typeof input.body === "string") {
    patch.body = input.body;
    patch.readingTime = readingTime(input.body);
  }
  if (input.status === "published" || input.status === "draft") {
    patch.status = input.status;
    if (input.status === "published" && !input.publishedAt) {
      patch.publishedAt = new Date().toISOString();
    }
  }
  if (typeof input.publishedAt === "string")
    patch.publishedAt = input.publishedAt;
  if (input.seo && typeof input.seo === "object") {
    const s = input.seo as Raw;
    patch.seo = {
      title: str(s.title),
      description: str(s.description),
    };
  }
  return patch;
}

/** Build a complete News document from admin/API/script input. */
export function buildNews(input: Raw): { news: News } | { error: string } {
  const headline = str(input.headline).trim();
  const sport = str(input.sport).trim();
  if (!headline) return { error: "headline is required" };
  if (!sport) return { error: "sport is required" };

  const category = (
    NEWS_CATEGORIES.includes(str(input.category) as NewsCategory)
      ? input.category
      : "breaking"
  ) as NewsCategory;
  const now = new Date().toISOString();

  const news: News = {
    sport,
    headline,
    summary: str(input.summary).trim(),
    source: str(input.source).trim() || "PlayGrid",
    sourceUrl: str(input.sourceUrl).trim(),
    imageUrl: str(input.imageUrl).trim() || `/sports/${sport}.webp`,
    category,
    publishedAt: str(input.publishedAt) || now,
    ingestedAt: now,
    isLive: Boolean(input.isLive),
    dedupeKey: newsDedupeKey(sport, headline),
  };
  return { news };
}

export function buildNewsPatch(input: Raw): Partial<News> {
  const patch: Partial<News> = {};
  if (typeof input.headline === "string") patch.headline = input.headline.trim();
  if (typeof input.sport === "string") patch.sport = input.sport.trim();
  if (typeof input.summary === "string") patch.summary = input.summary.trim();
  if (typeof input.source === "string") patch.source = input.source.trim();
  if (typeof input.sourceUrl === "string")
    patch.sourceUrl = input.sourceUrl.trim();
  if (typeof input.imageUrl === "string") patch.imageUrl = input.imageUrl.trim();
  if (NEWS_CATEGORIES.includes(str(input.category) as NewsCategory))
    patch.category = input.category as NewsCategory;
  if (typeof input.publishedAt === "string")
    patch.publishedAt = input.publishedAt;
  if (input.isLive !== undefined) patch.isLive = Boolean(input.isLive);
  return patch;
}
