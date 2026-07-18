"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { SPORTS } from "@/lib/sports";
import { CATEGORY_ORDER, CATEGORY_META } from "@/lib/news-meta";
import { Icon } from "@/components/ui/Icon";
import { apiSend } from "@/lib/admin-client";
import type { NewsDoc, NewsCategory } from "@/lib/models";

function toLocalInput(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 16);
}

export function NewsEditor({ initial }: { initial?: NewsDoc }) {
  const router = useRouter();
  const editing = Boolean(initial);

  const [sport, setSport] = useState(initial?.sport ?? SPORTS[0].slug);
  const [headline, setHeadline] = useState(initial?.headline ?? "");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [category, setCategory] = useState<NewsCategory>(
    initial?.category ?? "breaking"
  );
  const [source, setSource] = useState(initial?.source ?? "PlayGrid");
  const [sourceUrl, setSourceUrl] = useState(initial?.sourceUrl ?? "");
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "");
  const [publishedAt, setPublishedAt] = useState(
    toLocalInput(initial?.publishedAt) || toLocalInput(new Date().toISOString())
  );
  const [isLive, setIsLive] = useState(initial?.isLive ?? false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const accent = useMemo(
    () => SPORTS.find((s) => s.slug === sport)?.accent ?? "#2e8bff",
    [sport]
  );

  async function save() {
    setError("");
    setSaving(true);
    const iso = publishedAt
      ? new Date(publishedAt).toISOString()
      : new Date().toISOString();
    const payload = {
      sport,
      headline,
      summary,
      category,
      source,
      sourceUrl,
      imageUrl,
      publishedAt: iso,
      isLive,
      allowDuplicate: true,
    };
    try {
      if (editing) {
        await apiSend(`/api/news/${initial!._id}`, "PATCH", payload);
      } else {
        await apiSend("/api/news", "POST", payload);
      }
      router.push("/admin/news");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-[760px]" style={{ ["--sport" as string]: accent }}>
      <header className="flex items-center justify-between gap-4">
        <div>
          <button
            onClick={() => router.push("/admin/news")}
            className="inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-paper"
          >
            <span className="rotate-180">
              <Icon name="ArrowRight" size={14} />
            </span>
            Back to live desk
          </button>
          <h1 className="mt-2 font-display text-2xl font-semibold text-paper">
            {editing ? "Edit news item" : "New news item"}
          </h1>
        </div>
        <button
          onClick={save}
          disabled={saving || !headline}
          className="inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-[13px] font-medium text-ink transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          <Icon name="ArrowUpRight" size={15} weight="bold" />
          {editing ? "Save" : "Publish"}
        </button>
      </header>

      {error && (
        <p className="mt-4 rounded-lg border border-[#FF3B3B]/30 bg-[#FF3B3B]/10 px-3 py-2 text-[13px] text-[#ff9c9c]">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4">
        <Field label="Headline">
          <input
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            className={inputCls}
            placeholder="What happened"
          />
        </Field>

        <Field label="Summary">
          <textarea
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            rows={3}
            className={`${inputCls} resize-none`}
            placeholder="A sentence or two of context."
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Sport">
            <select
              value={sport}
              onChange={(e) => setSport(e.target.value)}
              className={inputCls}
            >
              {SPORTS.map((s) => (
                <option key={s.slug} value={s.slug} className="bg-ink">
                  {s.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Category">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as NewsCategory)}
              className={inputCls}
            >
              {CATEGORY_ORDER.map((c) => (
                <option key={c} value={c} className="bg-ink">
                  {CATEGORY_META[c].label}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Source">
            <input
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className={inputCls}
            />
          </Field>
          <Field label="Published at">
            <input
              type="datetime-local"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
              className={inputCls}
            />
          </Field>
        </div>

        <Field label="Source URL">
          <input
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            className={inputCls}
            placeholder="https://…"
          />
        </Field>

        <Field label="Image URL">
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className={inputCls}
            placeholder={`/sports/${sport}.webp`}
          />
        </Field>

        <label className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
          <input
            type="checkbox"
            checked={isLive}
            onChange={(e) => setIsLive(e.target.checked)}
            className="h-4 w-4 accent-[var(--sport)]"
          />
          <span className="text-[14px] text-paper">
            Mark as <strong>live</strong>
          </span>
          <span className="ml-auto font-mono text-[11px] text-muted">
            shows a pulsing dot on the feed
          </span>
        </label>
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-[15px] text-paper placeholder:text-muted/60 focus:border-[var(--sport)] focus:outline-none";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        {label}
      </span>
      {children}
    </label>
  );
}
