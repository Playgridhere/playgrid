import type { NextRequest } from "next/server";
import { ok, fail } from "@/lib/api";
import { getBlogBySlug, updateBlog, deleteBlog } from "@/lib/repo";
import { getAdmin } from "@/lib/auth";
import { buildBlogPatch } from "@/lib/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) return fail("Not found", 404);
  return ok(blog);
}

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const admin = await getAdmin();
  if (!admin) return fail("Unauthorized", 401);
  const { slug } = await params;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid JSON body");
  }

  const patch = buildBlogPatch(body);
  const updated = await updateBlog(slug, patch);
  if (!updated) return fail("Not found", 404);
  return ok(updated);
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const admin = await getAdmin();
  if (!admin) return fail("Unauthorized", 401);
  const { slug } = await params;
  const done = await deleteBlog(slug);
  if (!done) return fail("Not found", 404);
  return ok({ ok: true });
}
