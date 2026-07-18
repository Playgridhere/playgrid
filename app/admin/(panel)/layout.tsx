import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import { AdminNav } from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");

  return (
    <div className="min-h-screen lg:flex">
      <AdminNav name={admin.name} />
      <div className="min-w-0 flex-1 px-5 py-6 sm:px-8 lg:py-10">{children}</div>
    </div>
  );
}
