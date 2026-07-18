"use client";

import Link from "next/link";
import { getSport } from "@/lib/sports";
import { CATEGORY_META } from "@/lib/news-meta";
import type { NewsDoc } from "@/lib/models";

// Seamless marquee of the latest headlines. Rendered under the hero.
export function LiveTicker({ items }: { items: NewsDoc[] }) {
  if (!items || items.length === 0) return null;
  const loop = [...items, ...items];

  return (
    <div className="relative border-y border-white/8 bg-ink-2/60">
      <div className="mx-auto flex max-w-[1340px] items-center">
        <Link
          href="/live"
          className="z-10 flex shrink-0 items-center gap-2 border-r border-white/8 bg-ink px-5 py-3"
        >
          <span className="live-dot h-2 w-2 rounded-full bg-[#FF3B3B]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper">
            Live
          </span>
        </Link>

        <div className="mask-fade-x relative flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-8 py-3 pl-8 hover:[animation-play-state:paused]">
            {loop.map((item, i) => {
              const accent = getSport(item.sport)?.accent ?? "#2e8bff";
              const cat = CATEGORY_META[item.category] ?? CATEGORY_META.breaking;
              return (
                <Link
                  key={`${item._id}-${i}`}
                  href="/live"
                  className="group flex shrink-0 items-center gap-2.5 text-[13.5px]"
                >
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.12em]"
                    style={{ color: cat.color }}
                  >
                    {cat.label}
                  </span>
                  <span
                    className="h-1 w-1 rounded-full"
                    style={{ background: accent }}
                  />
                  <span className="text-paper/80 transition-colors group-hover:text-paper">
                    {item.headline}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
