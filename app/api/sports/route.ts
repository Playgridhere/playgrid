import { ok, fail } from "@/lib/api";
import { listSports } from "@/lib/repo";

export const runtime = "nodejs";
export const revalidate = 3600;

export async function GET() {
  try {
    const sports = await listSports();
    return ok({ items: sports });
  } catch (e) {
    return fail((e as Error).message || "Failed to list sports", 500);
  }
}
