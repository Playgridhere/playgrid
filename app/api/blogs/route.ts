import type { NextRequest } from "next/server";
import { ok, fail } from "@/lib/api";
import { listBlogs, createBlog, getBlogBySlug } from "@/lib/repo";
import { getAdmin } from "@/lib/auth";
import { buildBlog } from "@/lib/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const admin = await getAdmin();
  // Only admins may request drafts / all statuses.
  const requested = sp.get("status") || "published";
  const status =
    admin && (requested === "draft" || requested === "all")
      ? (requested as "draft" | "all")
      : "published";

  try {
    const res = await listBlogs({
      sport: sp.get("sport") || undefined,
      status,
      q: sp.get("q") || undefined,
      tag: sp.get("tag") || undefined,
      page: Number(sp.get("page")) || 1,
      limit: Number(sp.get("limit")) || 12,
      sort: (sp.get("sort") as "recent" | "oldest") || "recent",
    });
    return ok(res);
  } catch (e) {
    return fail((e as Error).message || "Failed to list blogs", 500);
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

  const built = buildBlog(body);
  if ("error" in built) return fail(built.error);

  const existing = await getBlogBySlug(built.blog.slug);
  if (existing) return fail(`A blog with slug "${built.blog.slug}" already exists`, 409);

  try {
    const id = await createBlog(built.blog);
    return ok({ id, slug: built.blog.slug }, { status: 201 });
  } catch (e) {
    return fail((e as Error).message || "Failed to create blog", 500);
  }
}
