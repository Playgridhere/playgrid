import { ok, fail } from "@/lib/api";
import { getAdmin } from "@/lib/auth";
import { dashboardCounts } from "@/lib/repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const admin = await getAdmin();
  if (!admin) return fail("Unauthorized", 401);
  try {
    const counts = await dashboardCounts();
    return ok(counts);
  } catch (e) {
    return fail((e as Error).message || "Failed to load stats", 500);
  }
}
