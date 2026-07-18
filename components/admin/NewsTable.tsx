"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SPORTS, getSport } from "@/lib/sports";
import { CATEGORY_META, CATEGORY_ORDER } from "@/lib/news-meta";
import { relativeTime } from "@/lib/blog-utils";
import { Icon } from "@/components/ui/Icon";
import { apiGet, apiSend } from "@/lib/admin-client";
import type { NewsDoc } from "@/lib/models";

function Table() {
  const params = useSearchParams();
  const [rows, setRows] = useState<NewsDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [sport, setSport] = useState(params.get("sport") || "all");
  const [category, setCategory] = useState("all");
  const [q, setQ] = useState("");

  async function load() {
    setLoading(true);
    try {
      const data = await apiGet<{ items: NewsDoc[] }>("/api/news?limit=500");
      setRows(data.items);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (sport !== "all" && r.sport !== sport) return false;
      if (category !== "all" && r.category !== category) return false;
      if (needle && !r.headline.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [rows, sport, category, q]);

  async function toggleLive(row: NewsDoc) {
    const next = !row.isLive;
    await apiSend(`/api/news/${row._id}`, "PATCH", { isLive: next });
    setRows((rs) =>
      rs.map((r) => (r._id === row._id ? { ...r, isLive: next } : r))
    );
  }

  async function remove(row: NewsDoc) {
    if (!confirm(`Delete "${row.headline}"?`)) return;
    await apiSend(`/api/news/${row._id}`, "DELETE");
    setRows((rs) => rs.filter((r) => r._id !== row._id));
  }

  return (
    <div className="mx-auto max-w-[1100px]">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-paper">
            Live desk
          </h1>
          <p className="mt-1 text-[14px] text-muted">
            {rows.length.toLocaleString()} items · {filtered.length} shown
          </p>
        </div>
        <Link
          href="/admin/news/new"
          className="inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-[13px] font-medium text-ink transition-opacity hover:opacity-90"
        >
          <Icon name="Plus" size={15} weight="bold" />
          New item
        </Link>
      </header>

      <div className="mt-6 flex flex-wrap gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search headlines…"
          className="min-w-[200px] flex-1 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[14px] text-paper placeholder:text-muted/60 focus:border-accent focus:outline-none"
        />
        <select
          value={sport}
          onChange={(e) => setSport(e.target.value)}
          className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[14px] text-paper focus:border-accent focus:outline-none"
        >
          <option value="all" className="bg-ink">All sports</option>
          {SPORTS.map((s) => (
            <option key={s.slug} value={s.slug} className="bg-ink">
              {s.name}
            </option>
          ))}
        </select>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[14px] text-paper focus:border-accent focus:outline-none"
        >
          <option value="all" className="bg-ink">All categories</option>
          {CATEGORY_ORDER.map((c) => (
            <option key={c} value={c} className="bg-ink">
              {CATEGORY_META[c].label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-white/8">
        {loading ? (
          <p className="p-8 text-center text-[14px] text-muted">Loading…</p>
        ) : filtered.length === 0 ? (
          <p className="p-8 text-center text-[14px] text-muted">No items match.</p>
        ) : (
          <div className="divide-y divide-white/5">
            {filtered.map((row) => {
              const accent = getSport(row.sport)?.accent ?? "#2e8bff";
              const cat = CATEGORY_META[row.category] ?? CATEGORY_META.breaking;
              return (
                <div
                  key={row._id}
                  className="flex items-center gap-3 px-4 py-3 text-[14px] hover:bg-white/[0.02]"
                >
                  <span
                    className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em]"
                    style={{ color: cat.color, background: `${cat.color}1a` }}
                  >
                    {cat.label}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-paper">
                      {row.headline}
                    </p>
                    <p className="font-mono text-[11px] text-muted">
                      <span style={{ color: accent }}>
                        {getSport(row.sport)?.name}
                      </span>{" "}
                      · {relativeTime(row.publishedAt)} · {row.source}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleLive(row)}
                    className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                      row.isLive
                        ? "bg-[#FF3B3B]/15 text-[#ff7a7a]"
                        : "bg-white/8 text-muted hover:text-paper"
                    }`}
                  >
                    {row.isLive ? "Live" : "Off"}
                  </button>
                  <Link
                    href={`/admin/news/${row._id}/edit`}
                    className="shrink-0 rounded-lg p-2 text-muted transition-colors hover:bg-white/5 hover:text-paper"
                    title="Edit"
                  >
                    <Icon name="ChartLineUp" size={15} />
                  </Link>
                  <button
                    onClick={() => remove(row)}
                    className="shrink-0 rounded-lg p-2 text-muted transition-colors hover:bg-[#FF3B3B]/10 hover:text-[#ff7a7a]"
                    title="Delete"
                  >
                    <Icon name="X" size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function NewsTable() {
  return (
    <Suspense fallback={null}>
      <Table />
    </Suspense>
  );
}
