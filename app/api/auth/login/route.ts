import type { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { ok, fail } from "@/lib/api";
import { getDb } from "@/lib/db";
import { COLLECTIONS, type Admin } from "@/lib/models";
import { ADMIN_COOKIE, signAdminToken } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: { email?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return fail("Invalid JSON body");
  }
  const email = (body.email || "").trim().toLowerCase();
  const password = body.password || "";
  if (!email || !password) return fail("email and password are required");

  const db = await getDb();
  const admin = await db
    .collection<Admin>(COLLECTIONS.admins)
    .findOne({ email });
  if (!admin) return fail("Invalid credentials", 401);

  const good = await bcrypt.compare(password, admin.passwordHash);
  if (!good) return fail("Invalid credentials", 401);

  const token = await signAdminToken({
    sub: String(admin._id),
    email: admin.email,
    name: admin.name,
  });

  const res = ok({ email: admin.email, name: admin.name });
  res.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
