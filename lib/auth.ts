// Server-side auth helpers that touch cookies (route handlers + server pages).
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  verifyAdminToken,
  type AdminSession,
} from "@/lib/auth-core";

export { ADMIN_COOKIE, signAdminToken, verifyAdminToken } from "@/lib/auth-core";
export type { AdminSession } from "@/lib/auth-core";

/** Returns the signed-in admin session, or null. */
export async function getAdmin(): Promise<AdminSession | null> {
  const jar = await cookies();
  return verifyAdminToken(jar.get(ADMIN_COOKIE)?.value);
}

/** Throws a Response-friendly flag when no admin is present. */
export async function requireAdmin(): Promise<AdminSession> {
  const admin = await getAdmin();
  if (!admin) {
    const err = new Error("Unauthorized") as Error & { status?: number };
    err.status = 401;
    throw err;
  }
  return admin;
}
