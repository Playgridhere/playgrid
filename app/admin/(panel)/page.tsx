import Link from "next/link";
import { dashboardCounts } from "@/lib/repo";
import { SPORTS } from "@/lib/sports";
import { Icon } from "@/components/ui/Icon";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const counts = await dashboardCounts().catch(() => ({
    blogs: { total: 0, published: 0, draft: 0 },
    news: { total: 0 },
    bySport: {} as Record<string, { blogs: number; news: number }>,
  }));

  const tiles = [
    { label: "Total blogs", value: counts.blogs.total, accent: "#2e8bff" },
    { label: "Published", value: counts.blogs.published, accent: "#19E37D" },
    { label: "Drafts", value: counts.blogs.draft, accent: "#FF9E1B" },
    { label: "News items", value: counts.news.total, accent: "#FF3B3B" },
  ];

  return (
    <div className="mx-auto max-w-[1000px]">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-paper">
            Dashboard
          </h1>
          <p className="mt-1 text-[14px] text-muted">
            Everything on the grid at a glance.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/admin/blogs/new"
            className="inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-[13px] font-medium text-ink transition-opacity hover:opacity-90"
          >
            <Icon name="Plus" size={15} weight="bold" />
            New blog
          </Link>
          <Link
            href="/admin/news/new"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-4 py-2 text-[13px] font-medium text-paper transition-colors hover:bg-white/5"
          >
            <Icon name="Plus" size={15} weight="bold" />
            New news
          </Link>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className="glass rounded-2xl p-5">
            <div
              className="mb-3 h-1.5 w-8 rounded-full"
              style={{ background: t.accent }}
            />
            <p className="font-display text-3xl font-bold text-paper">
              {t.value.toLocaleString()}
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {t.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-white/8">
        <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
          <h2 className="font-display text-[16px] font-semibold text-paper">
            Coverage by sport
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            blogs · news
          </span>
        </div>
        <div className="divide-y divide-white/5">
          {SPORTS.map((s) => {
            const c = counts.bySport[s.slug] || { blogs: 0, news: 0 };
            return (
              <div
                key={s.slug}
                className="flex items-center gap-3 px-5 py-3 text-[14px]"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ background: s.accent }}
                />
                <span className="flex-1 text-paper">{s.name}</span>
                <Link
                  href={`/admin/blogs?sport=${s.slug}`}
                  className="w-14 text-right font-mono text-muted transition-colors hover:text-paper"
                >
                  {c.blogs}
                </Link>
                <Link
                  href={`/admin/news?sport=${s.slug}`}
                  className="w-14 text-right font-mono text-muted transition-colors hover:text-paper"
                >
                  {c.news}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
