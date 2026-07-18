import { ObjectId, type Filter } from "mongodb";
import { getDb } from "@/lib/db";
import {
  COLLECTIONS,
  type Blog,
  type News,
  type SportDoc,
} from "@/lib/models";
import { serialize, serializeMany } from "@/lib/api";

// ---------------------------------------------------------------- Blogs

export interface BlogQuery {
  sport?: string;
  status?: "draft" | "published" | "all";
  q?: string;
  tag?: string;
  page?: number;
  limit?: number;
  sort?: "recent" | "oldest";
}

export async function listBlogs(query: BlogQuery = {}) {
  const db = await getDb();
  const {
    sport,
    status = "published",
    q,
    tag,
    page = 1,
    limit = 12,
    sort = "recent",
  } = query;

  const filter: Filter<Blog> = {};
  if (status !== "all") filter.status = status;
  if (sport && sport !== "all") filter.sport = sport;
  if (tag) filter.tags = tag;
  if (q) {
    filter.$or = [
      { title: { $regex: q, $options: "i" } },
      { excerpt: { $regex: q, $options: "i" } },
      { tags: { $regex: q, $options: "i" } },
    ];
  }

  const col = db.collection<Blog>(COLLECTIONS.blogs);
  const total = await col.countDocuments(filter);
  const items = await col
    .find(filter, { projection: { body: 0 } }) // lists never need the full body
    .sort({ publishedAt: sort === "recent" ? -1 : 1, _id: -1 })
    .skip((page - 1) * limit)
    .limit(limit)
    .toArray();

  return { items: serializeMany(items), total, page, limit };
}

export async function getBlogBySlug(slug: string) {
  const db = await getDb();
  const doc = await db.collection<Blog>(COLLECTIONS.blogs).findOne({ slug });
  return serialize(doc);
}

export async function relatedBlogs(sport: string, excludeSlug: string, limit = 3) {
  const db = await getDb();
  const items = await db
    .collection<Blog>(COLLECTIONS.blogs)
    .find({ sport, status: "published", slug: { $ne: excludeSlug } })
    .sort({ publishedAt: -1 })
    .limit(limit)
    .toArray();
  return serializeMany(items);
}

export async function allBlogSlugs() {
  const db = await getDb();
  const items = await db
    .collection<Blog>(COLLECTIONS.blogs)
    .find({ status: "published" }, { projection: { slug: 1, sport: 1 } })
    .toArray();
  return items.map((i) => ({ slug: i.slug, sport: i.sport }));
}

export async function createBlog(data: Blog) {
  const db = await getDb();
  const res = await db.collection<Blog>(COLLECTIONS.blogs).insertOne(data);
  return String(res.insertedId);
}

export async function updateBlog(slug: string, patch: Partial<Blog>) {
  const db = await getDb();
  const res = await db
    .collection<Blog>(COLLECTIONS.blogs)
    .findOneAndUpdate(
      { slug },
      { $set: { ...patch, updatedAt: new Date().toISOString() } },
      { returnDocument: "after" }
    );
  return serialize(res);
}

export async function deleteBlog(slug: string) {
  const db = await getDb();
  const res = await db.collection<Blog>(COLLECTIONS.blogs).deleteOne({ slug });
  return res.deletedCount > 0;
}

// ---------------------------------------------------------------- News

export interface NewsQuery {
  sport?: string;
  category?: string;
  q?: string;
  live?: boolean;
  page?: number;
  limit?: number;
}

export async function listNews(query: NewsQuery = {}) {
  const db = await getDb();
  const { sport, category, q, live, page = 1, limit = 20 } = query;

  const filter: Filter<News> = {};
  if (sport && sport !== "all") filter.sport = sport;
  if (category && category !== "all") filter.category = category as News["category"];
  if (live) filter.isLive = true;
  if (q) {
    filter.$or = [
      { headline: { $regex: q, $options: "i" } },
      { summary: { $regex: q, $options: "i" } },
    ];
  }

  const col = db.collection<News>(COLLECTIONS.news);
  const total = await col.countDocuments(filter);
  const items = await col
    .find(filter)
    .sort({ publishedAt: -1, _id: -1 })
    .skip((page - 1) * limit)
    .limit(limit)
    .toArray();

  return { items: serializeMany(items), total, page, limit };
}

export async function getNewsById(id: string) {
  if (!ObjectId.isValid(id)) return null;
  const db = await getDb();
  const doc = await db
    .collection<News>(COLLECTIONS.news)
    .findOne({ _id: new ObjectId(id) });
  return serialize(doc);
}

export async function createNews(data: News) {
  const db = await getDb();
  const res = await db.collection<News>(COLLECTIONS.news).insertOne(data);
  return String(res.insertedId);
}

export async function updateNews(id: string, patch: Partial<News>) {
  if (!ObjectId.isValid(id)) return null;
  const db = await getDb();
  const res = await db
    .collection<News>(COLLECTIONS.news)
    .findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: patch },
      { returnDocument: "after" }
    );
  return serialize(res);
}

export async function deleteNews(id: string) {
  if (!ObjectId.isValid(id)) return false;
  const db = await getDb();
  const res = await db
    .collection<News>(COLLECTIONS.news)
    .deleteOne({ _id: new ObjectId(id) });
  return res.deletedCount > 0;
}

// ---------------------------------------------------------------- Sports + stats

export async function listSports(): Promise<SportDoc[]> {
  const db = await getDb();
  const items = await db
    .collection<SportDoc>(COLLECTIONS.sports)
    .find({})
    .sort({ name: 1 })
    .toArray();
  return items.map(({ _id, ...rest }) => rest as unknown as SportDoc);
}

export async function dashboardCounts() {
  const db = await getDb();
  const blogs = db.collection(COLLECTIONS.blogs);
  const news = db.collection(COLLECTIONS.news);

  const [blogTotal, blogPublished, blogDraft, newsTotal, bySportRaw] =
    await Promise.all([
      blogs.countDocuments({}),
      blogs.countDocuments({ status: "published" }),
      blogs.countDocuments({ status: "draft" }),
      news.countDocuments({}),
      blogs
        .aggregate<{ _id: string; count: number }>([
          { $group: { _id: "$sport", count: { $sum: 1 } } },
        ])
        .toArray(),
    ]);

  const newsBySport = await news
    .aggregate<{ _id: string; count: number }>([
      { $group: { _id: "$sport", count: { $sum: 1 } } },
    ])
    .toArray();

  const bySport: Record<string, { blogs: number; news: number }> = {};
  for (const r of bySportRaw as { _id: string; count: number }[]) {
    bySport[r._id] = { blogs: r.count, news: 0 };
  }
  for (const r of newsBySport as { _id: string; count: number }[]) {
    bySport[r._id] = { blogs: bySport[r._id]?.blogs || 0, news: r.count };
  }

  return {
    blogs: { total: blogTotal, published: blogPublished, draft: blogDraft },
    news: { total: newsTotal },
    bySport,
  };
}
