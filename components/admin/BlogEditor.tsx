"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { SPORTS } from "@/lib/sports";
import { slugify } from "@/lib/blog-utils";
import { Icon } from "@/components/ui/Icon";
import { Prose } from "@/components/blog/Prose";
import { apiSend } from "@/lib/admin-client";
import type { BlogDoc } from "@/lib/models";

export function BlogEditor({ initial }: { initial?: BlogDoc }) {
  const router = useRouter();
  const editing = Boolean(initial);

  const [sport, setSport] = useState(initial?.sport ?? SPORTS[0].slug);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [coverImage, setCoverImage] = useState(initial?.coverImage ?? "");
  const [author, setAuthor] = useState(initial?.author ?? "PlayGrid Desk");
  const [tags, setTags] = useState((initial?.tags ?? []).join(", "));
  const [status, setStatus] = useState<BlogDoc["status"]>(
    initial?.status ?? "draft"
  );
  const [body, setBody] = useState(initial?.body ?? "");
  const [showPreview, setShowPreview] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const accent = useMemo(
    () => SPORTS.find((s) => s.slug === sport)?.accent ?? "#2e8bff",
    [sport]
  );
  const effectiveSlug = editing ? slug : slug || slugify(title);

  async function save(publish?: boolean) {
    setError("");
    setSaving(true);
    const finalStatus = publish ? "published" : status;
    const payload = {
      sport,
      title,
      slug: effectiveSlug,
      excerpt,
      coverImage,
      author,
      tags,
      status: finalStatus,
      body,
    };
    try {
      if (editing) {
        await apiSend(`/api/blogs/${initial!.slug}`, "PATCH", payload);
      } else {
        await apiSend("/api/blogs", "POST", payload);
      }
      router.push("/admin/blogs");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-[1100px]" style={{ ["--sport" as string]: accent }}>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            onClick={() => router.push("/admin/blogs")}
            className="inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-paper"
          >
            <span className="rotate-180">
              <Icon name="ArrowRight" size={14} />
            </span>
            Back to blogs
          </button>
          <h1 className="mt-2 font-display text-2xl font-semibold text-paper">
            {editing ? "Edit blog" : "New blog"}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => save(false)}
            disabled={saving || !title || !body}
            className="rounded-full border border-white/12 px-4 py-2 text-[13px] font-medium text-paper transition-colors hover:bg-white/5 disabled:opacity-40"
          >
            Save {status === "draft" ? "draft" : "changes"}
          </button>
          <button
            onClick={() => save(true)}
            disabled={saving || !title || !body}
            className="inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-[13px] font-medium text-ink transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            <Icon name="ArrowUpRight" size={15} weight="bold" />
            Publish
          </button>
        </div>
      </header>

      {error && (
        <p className="mt-4 rounded-lg border border-[#FF3B3B]/30 bg-[#FF3B3B]/10 px-3 py-2 text-[13px] text-[#ff9c9c]">
          {error}
        </p>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* main column */}
        <div className="flex flex-col gap-4">
          <Field label="Title">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Headline of the piece"
              className={inputCls}
            />
          </Field>

          <Field label="Excerpt">
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={2}
              placeholder="One or two sentence summary (auto-generated if left blank)."
              className={`${inputCls} resize-none`}
            />
          </Field>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Body (Markdown)
              </span>
              <button
                onClick={() => setShowPreview((v) => !v)}
                className="inline-flex items-center gap-1.5 text-[12px] text-muted transition-colors hover:text-paper"
              >
                <Icon name="Eye" size={14} />
                {showPreview ? "Edit" : "Preview"}
              </button>
            </div>
            {showPreview ? (
              <div className="min-h-[420px] rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <Prose markdown={body || "_Nothing to preview yet._"} />
              </div>
            ) : (
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={22}
                placeholder="# Write in Markdown…"
                className={`${inputCls} resize-y font-mono text-[14px] leading-relaxed`}
              />
            )}
          </div>
        </div>

        {/* sidebar */}
        <div className="flex flex-col gap-4">
          <div className="glass rounded-2xl p-4">
            <Field label="Status">
              <div className="flex gap-2">
                {(["draft", "published"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatus(s)}
                    className={`flex-1 rounded-lg border px-3 py-2 text-[13px] font-medium capitalize transition-colors ${
                      status === s
                        ? "border-transparent bg-paper text-ink"
                        : "border-white/10 text-muted hover:bg-white/5"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </Field>

            <div className="mt-4">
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
            </div>

            <div className="mt-4">
              <Field label="Slug">
                <input
                  value={effectiveSlug}
                  onChange={(e) => setSlug(slugify(e.target.value))}
                  disabled={editing}
                  className={`${inputCls} ${editing ? "opacity-60" : ""}`}
                />
              </Field>
            </div>
          </div>

          <div className="glass rounded-2xl p-4">
            <Field label="Author">
              <input
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className={inputCls}
              />
            </Field>
            <div className="mt-4">
              <Field label="Tags (comma separated)">
                <input
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="tactics, preview"
                  className={inputCls}
                />
              </Field>
            </div>
            <div className="mt-4">
              <Field label="Cover image URL">
                <input
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder={`/sports/${sport}.webp`}
                  className={inputCls}
                />
              </Field>
            </div>
          </div>
        </div>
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
