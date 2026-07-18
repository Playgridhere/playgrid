import type { NextRequest } from "next/server";
import { ok, fail } from "@/lib/api";
import { getNewsById, updateNews, deleteNews } from "@/lib/repo";
import { getAdmin } from "@/lib/auth";
import { buildNewsPatch } from "@/lib/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const item = await getNewsById(id);
  if (!item) return fail("Not found", 404);
  return ok(item);
}

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const admin = await getAdmin();
  if (!admin) return fail("Unauthorized", 401);
  const { id } = await params;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid JSON body");
  }

  const updated = await updateNews(id, buildNewsPatch(body));
  if (!updated) return fail("Not found", 404);
  return ok(updated);
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const admin = await getAdmin();
  if (!admin) return fail("Unauthorized", 401);
  const { id } = await params;
  const done = await deleteNews(id);
  if (!done) return fail("Not found", 404);
  return ok({ ok: true });
}
