// JS mirrors of lib/blog-utils.ts + lib/validate.ts for the .mjs scripts.

export function slugify(input) {
  return String(input || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function readingTime(markdown) {
  const words = String(markdown || "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function excerptFrom(markdown, length = 160) {
  const plain = String(markdown || "")
    .replace(/^#.*$/gm, "")
    .replace(/[#*_>`-]/g, "")
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= length) return plain;
  return plain.slice(0, length).replace(/\s+\S*$/, "") + "…";
}

export function newsDedupeKey(sport, headline) {
  return `${sport}:${slugify(headline)}`;
}

const NEWS_CATEGORIES = ["breaking", "transfer", "result", "injury", "preview"];

export function normalizeBlog(input, nowIso) {
  const now = nowIso || new Date().toISOString();
  const title = String(input.title || "").trim();
  const sport = String(input.sport || "").trim();
  const body = String(input.body || "");
  if (!title || !sport || !body) return null;

  const status = input.status === "draft" ? "draft" : "published";
  const publishedAt =
    status === "published" ? String(input.publishedAt || now) : input.publishedAt || null;

  const tags = Array.isArray(input.tags)
    ? input.tags.map(String).filter(Boolean)
    : String(input.tags || "").split(",").map((s) => s.trim()).filter(Boolean);

  return {
    sport,
    slug: slugify(input.slug || title),
    title,
    excerpt: String(input.excerpt || "").trim() || excerptFrom(body),
    coverImage: String(input.coverImage || "").trim() || `/sports/${sport}.webp`,
    body,
    tags,
    author: String(input.author || "").trim() || "PlayGrid Desk",
    status,
    readingTime: readingTime(body),
    publishedAt,
    updatedAt: now,
    seo: {
      title: String(input.seoTitle || (input.seo && input.seo.title) || title),
      description: String(
        input.seoDescription ||
          (input.seo && input.seo.description) ||
          input.excerpt ||
          excerptFrom(body)
      ),
    },
  };
}

export function normalizeNews(input, nowIso) {
  const now = nowIso || new Date().toISOString();
  const headline = String(input.headline || "").trim();
  const sport = String(input.sport || "").trim();
  if (!headline || !sport) return null;

  const category = NEWS_CATEGORIES.includes(input.category)
    ? input.category
    : "breaking";

  return {
    sport,
    headline,
    summary: String(input.summary || "").trim(),
    source: String(input.source || "").trim() || "PlayGrid",
    sourceUrl: String(input.sourceUrl || "").trim(),
    imageUrl: String(input.imageUrl || "").trim() || `/sports/${sport}.webp`,
    category,
    publishedAt: String(input.publishedAt || now),
    ingestedAt: now,
    isLive: Boolean(input.isLive),
    dedupeKey: newsDedupeKey(sport, headline),
  };
}
