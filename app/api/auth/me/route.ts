import { ok, fail } from "@/lib/api";
import { getAdmin } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const admin = await getAdmin();
  if (!admin) return fail("Unauthorized", 401);
  return ok({ email: admin.email, name: admin.name });
}
