"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { SPORTS } from "@/lib/sports";
import { Icon } from "@/components/ui/Icon";
import { BlogCard, FeaturedBlogCard } from "@/components/blog/BlogCard";
import type { BlogDoc } from "@/lib/models";

type CardBlog = Omit<BlogDoc, "body">;

export function BlogIndex({ blogs }: { blogs: CardBlog[] }) {
  const [sport, setSport] = useState<string>("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    return blogs.filter((b) => {
      if (sport !== "all" && b.sport !== sport) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [blogs, sport, q]);

  const isDefault = sport === "all" && !q;
  const featured = isDefault ? filtered[0] : undefined;
  const rest = featured ? filtered.slice(1) : filtered;

  // Sports that actually have posts, for the chip row.
  const activeSports = useMemo(() => {
    const counts = new Map<string, number>();
    for (const b of blogs) counts.set(b.sport, (counts.get(b.sport) || 0) + 1);
    return SPORTS.filter((s) => counts.has(s.slug));
  }, [blogs]);

  return (
    <div>
      {/* controls */}
      <div className="flex flex-col gap-4">
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
            <Icon name="Eye" size={16} />
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stories, tags, players…"
            className="w-full rounded-full border border-white/10 bg-white/[0.03] py-3 pl-11 pr-4 text-[15px] text-paper placeholder:text-muted/70 focus:border-accent focus:outline-none"
          />
        </div>

        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 mask-fade-x">
          <Chip label="All" active={sport === "all"} onClick={() => setSport("all")} />
          {activeSports.map((s) => (
            <Chip
              key={s.slug}
              label={s.name}
              accent={s.accent}
              active={sport === s.slug}
              onClick={() => setSport(s.slug)}
            />
          ))}
        </div>
      </div>

      {/* results */}
      {filtered.length === 0 ? (
        <p className="mt-16 rounded-[20px] border border-dashed border-white/10 p-12 text-center text-[15px] text-muted">
          No stories match that yet. Try another sport or search term.
        </p>
      ) : (
        <div className="mt-10 flex flex-col gap-8">
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <FeaturedBlogCard blog={featured} />
            </motion.div>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((b, i) => (
              <motion.div
                key={b._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(i, 8) * 0.03,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <BlogCard blog={b} />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Chip({
  label,
  active,
  accent,
  onClick,
}: {
  label: string;
  active: boolean;
  accent?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
        active
          ? "border-transparent bg-paper text-ink"
          : "border-white/10 text-muted hover:bg-white/5 hover:text-paper"
      }`}
      style={active && accent ? { background: accent, color: "#0a0a0a" } : undefined}
    >
      {label}
    </button>
  );
}
