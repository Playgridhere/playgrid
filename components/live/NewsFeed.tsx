"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SPORTS } from "@/lib/sports";
import { CATEGORY_META, CATEGORY_ORDER } from "@/lib/news-meta";
import { Icon } from "@/components/ui/Icon";
import { NewsItem } from "@/components/live/NewsItem";
import type { NewsDoc } from "@/lib/models";

const REFRESH_MS = 30000;

export function NewsFeed({ initial }: { initial: NewsDoc[] }) {
  const [items, setItems] = useState<NewsDoc[]>(initial);
  const [sport, setSport] = useState("all");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [secondsAgo, setSecondsAgo] = useState(0);
  const firstRun = useRef(true);

  const fetchNews = useCallback(async () => {
    const params = new URLSearchParams({ limit: "60" });
    if (sport !== "all") params.set("sport", sport);
    if (category !== "all") params.set("category", category);
    setLoading(true);
    try {
      const res = await fetch(`/api/news?${params.toString()}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (Array.isArray(data.items)) {
        setItems(data.items);
        setSecondsAgo(0);
      }
    } catch {
      /* keep existing items on failure */
    } finally {
      setLoading(false);
    }
  }, [sport, category]);

  // Refetch when filters change (skip the very first render — server gave us data).
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    fetchNews();
  }, [fetchNews]);

  // Poll for fresh items + tick the "updated" counter.
  useEffect(() => {
    const poll = setInterval(fetchNews, REFRESH_MS);
    const tick = setInterval(() => setSecondsAgo((s) => s + 1), 1000);
    return () => {
      clearInterval(poll);
      clearInterval(tick);
    };
  }, [fetchNews]);

  const q = query.trim().toLowerCase();
  const shown = useMemo(() => {
    if (!q) return items;
    return items.filter(
      (i) =>
        i.headline.toLowerCase().includes(q) ||
        i.summary.toLowerCase().includes(q)
    );
  }, [items, q]);

  const activeSports = useMemo(() => SPORTS, []);

  return (
    <div>
      {/* status bar */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
          <span className="live-dot h-2 w-2 rounded-full bg-[#FF3B3B]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper">
            Live desk
          </span>
        </span>
        <span className="font-mono text-[11.5px] text-muted">
          Updated {secondsAgo < 2 ? "just now" : `${secondsAgo}s ago`}
        </span>
        <button
          type="button"
          onClick={fetchNews}
          className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-[12.5px] text-paper transition-colors hover:bg-white/5"
        >
          <span className={loading ? "animate-spin-slow" : ""}>
            <Icon name="ArrowsLeftRight" size={13} />
          </span>
          Refresh
        </button>
      </div>

      {/* controls */}
      <div className="mt-5 flex flex-col gap-3">
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
            <Icon name="Eye" size={16} />
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the feed…"
            className="w-full rounded-full border border-white/10 bg-white/[0.03] py-2.5 pl-11 pr-4 text-[14.5px] text-paper placeholder:text-muted/70 focus:border-accent focus:outline-none"
          />
        </div>

        {/* category chips */}
        <div className="flex flex-wrap gap-2">
          <Chip label="All news" active={category === "all"} onClick={() => setCategory("all")} />
          {CATEGORY_ORDER.map((c) => (
            <Chip
              key={c}
              label={CATEGORY_META[c].label}
              color={CATEGORY_META[c].color}
              active={category === c}
              onClick={() => setCategory(c)}
            />
          ))}
        </div>

        {/* sport chips */}
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 mask-fade-x">
          <Chip label="All sports" active={sport === "all"} onClick={() => setSport("all")} />
          {activeSports.map((s) => (
            <Chip
              key={s.slug}
              label={s.name}
              color={s.accent}
              active={sport === s.slug}
              onClick={() => setSport(s.slug)}
            />
          ))}
        </div>
      </div>

      {/* feed */}
      <div className="mt-8">
        {shown.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-white/10 p-12 text-center text-[15px] text-muted">
            Nothing on the wire for that filter yet.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            <AnimatePresence initial={false} mode="popLayout">
              {shown.map((item) => (
                <motion.div
                  key={item._id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <NewsItem item={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

function Chip({
  label,
  active,
  color,
  onClick,
}: {
  label: string;
  active: boolean;
  color?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
        active
          ? "border-transparent bg-paper text-ink"
          : "border-white/10 text-muted hover:bg-white/5 hover:text-paper"
      }`}
      style={active && color ? { background: color, color: "#0a0a0a" } : undefined}
    >
      {label}
    </button>
  );
}
