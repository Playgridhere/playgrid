import { notFound } from "next/navigation";
import { getNewsById } from "@/lib/repo";
import { NewsEditor } from "@/components/admin/NewsEditor";

export const dynamic = "force-dynamic";

export default async function EditNewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await getNewsById(id);
  if (!item) notFound();
  return <NewsEditor initial={item} />;
}
