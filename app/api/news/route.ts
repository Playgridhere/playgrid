import type { NextRequest } from "next/server";
import { ok, fail } from "@/lib/api";
import { listNews, createNews } from "@/lib/repo";
import { getDb } from "@/lib/db";
import { COLLECTIONS, type News } from "@/lib/models";
import { getAdmin } from "@/lib/auth";
import { buildNews } from "@/lib/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  try {
    const res = await listNews({
      sport: sp.get("sport") || undefined,
      category: sp.get("category") || undefined,
      q: sp.get("q") || undefined,
      live: sp.get("live") === "true" ? true : undefined,
      page: Number(sp.get("page")) || 1,
      limit: Number(sp.get("limit")) || 20,
    });
    return ok(res);
  } catch (e) {
    return fail((e as Error).message || "Failed to list news", 500);
  }
}

export async function POST(req: NextRequest) {
  const admin = await getAdmin();
  if (!admin) return fail("Unauthorized", 401);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid JSON body");
  }

  const built = buildNews(body);
  if ("error" in built) return fail(built.error);

  // De-dupe by (sport + headline) unless caller opts out.
  if (body.allowDuplicate !== true) {
    const db = await getDb();
    const dup = await db
      .collection<News>(COLLECTIONS.news)
      .findOne({ dedupeKey: built.news.dedupeKey });
    if (dup) return ok({ id: String(dup._id), duplicate: true }, { status: 200 });
  }

  try {
    const id = await createNews(built.news);
    return ok({ id, duplicate: false }, { status: 201 });
  } catch (e) {
    return fail((e as Error).message || "Failed to create news", 500);
  }
}
