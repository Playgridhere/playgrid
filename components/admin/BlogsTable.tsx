"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SPORTS, getSport } from "@/lib/sports";
import { formatDate } from "@/lib/blog-utils";
import { Icon } from "@/components/ui/Icon";
import { apiGet, apiSend } from "@/lib/admin-client";
import type { BlogDoc } from "@/lib/models";

type Row = Omit<BlogDoc, "body">;

function Table() {
  const params = useSearchParams();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [sport, setSport] = useState(params.get("sport") || "all");
  const [status, setStatus] = useState<"all" | "published" | "draft">("all");
  const [q, setQ] = useState("");

  async function load() {
    setLoading(true);
    try {
      const data = await apiGet<{ items: Row[] }>(
        "/api/blogs?status=all&limit=500"
      );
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
      if (status !== "all" && r.status !== status) return false;
      if (needle && !r.title.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [rows, sport, status, q]);

  async function togglePublish(row: Row) {
    const next = row.status === "published" ? "draft" : "published";
    await apiSend(`/api/blogs/${row.slug}`, "PATCH", { status: next });
    setRows((rs) =>
      rs.map((r) => (r.slug === row.slug ? { ...r, status: next } : r))
    );
  }

  async function remove(row: Row) {
    if (!confirm(`Delete "${row.title}"? This cannot be undone.`)) return;
    await apiSend(`/api/blogs/${row.slug}`, "DELETE");
    setRows((rs) => rs.filter((r) => r.slug !== row.slug));
  }

  return (
    <div className="mx-auto max-w-[1100px]">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-paper">Blogs</h1>
          <p className="mt-1 text-[14px] text-muted">
            {rows.length.toLocaleString()} posts · {filtered.length} shown
          </p>
        </div>
        <Link
          href="/admin/blogs/new"
          className="inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-[13px] font-medium text-ink transition-opacity hover:opacity-90"
        >
          <Icon name="Plus" size={15} weight="bold" />
          New blog
        </Link>
      </header>

      <div className="mt-6 flex flex-wrap gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search titles…"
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
          value={status}
          onChange={(e) => setStatus(e.target.value as typeof status)}
          className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[14px] text-paper focus:border-accent focus:outline-none"
        >
          <option value="all" className="bg-ink">All status</option>
          <option value="published" className="bg-ink">Published</option>
          <option value="draft" className="bg-ink">Draft</option>
        </select>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-white/8">
        {loading ? (
          <p className="p-8 text-center text-[14px] text-muted">Loading…</p>
        ) : filtered.length === 0 ? (
          <p className="p-8 text-center text-[14px] text-muted">No posts match.</p>
        ) : (
          <div className="divide-y divide-white/5">
            {filtered.map((row) => {
              const accent = getSport(row.sport)?.accent ?? "#2e8bff";
              return (
                <div
                  key={row.slug}
                  className="flex items-center gap-3 px-4 py-3 text-[14px] hover:bg-white/[0.02]"
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ background: accent }}
                    title={getSport(row.sport)?.name}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-paper">{row.title}</p>
                    <p className="font-mono text-[11px] text-muted">
                      {getSport(row.sport)?.name} · {formatDate(row.publishedAt)}
                    </p>
                  </div>
                  <button
                    onClick={() => togglePublish(row)}
                    className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors ${
                      row.status === "published"
                        ? "bg-[#19E37D]/15 text-[#19E37D]"
                        : "bg-white/8 text-muted hover:text-paper"
                    }`}
                  >
                    {row.status}
                  </button>
                  <Link
                    href={`/blog/${row.slug}`}
                    target="_blank"
                    className="shrink-0 rounded-lg p-2 text-muted transition-colors hover:bg-white/5 hover:text-paper"
                    title="View"
                  >
                    <Icon name="Eye" size={15} />
                  </Link>
                  <Link
                    href={`/admin/blogs/${row.slug}/edit`}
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

export function BlogsTable() {
  return (
    <Suspense fallback={null}>
      <Table />
    </Suspense>
  );
}
