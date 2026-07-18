// Edge-safe auth primitives (no next/headers import) — usable from middleware,
// route handlers and server components.
import { SignJWT, jwtVerify, type JWTPayload } from "jose";

export const ADMIN_COOKIE = "pg_admin";

export interface AdminSession extends JWTPayload {
  sub: string; // admin id
  email: string;
  name: string;
}

function secretKey(): Uint8Array {
  const s = process.env.ADMIN_JWT_SECRET;
  if (!s) throw new Error("ADMIN_JWT_SECRET is not set");
  return new TextEncoder().encode(s);
}

export async function signAdminToken(session: {
  sub: string;
  email: string;
  name: string;
}): Promise<string> {
  return new SignJWT({ email: session.email, name: session.name })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(session.sub)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secretKey());
}

export async function verifyAdminToken(
  token: string | undefined | null
): Promise<AdminSession | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey());
    return payload as AdminSession;
  } catch {
    return null;
  }
}
