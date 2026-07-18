import Image from "next/image";
import { getSport } from "@/lib/sports";
import { CATEGORY_META } from "@/lib/news-meta";
import { relativeTime } from "@/lib/blog-utils";
import { blurProps } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import type { NewsDoc } from "@/lib/models";

export function NewsItem({ item }: { item: NewsDoc }) {
  const sport = getSport(item.sport);
  const accent = sport?.accent ?? "#2e8bff";
  const cat = CATEGORY_META[item.category] ?? CATEGORY_META.breaking;

  const Wrapper = item.sourceUrl ? "a" : "div";
  const linkProps = item.sourceUrl
    ? { href: item.sourceUrl, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper
      {...linkProps}
      className="group relative flex gap-4 rounded-2xl border border-white/8 bg-carbon/70 p-4 transition-colors duration-300 hover:border-white/15 sm:p-5"
      style={{ ["--sport" as string]: accent }}
    >
      <div className="relative hidden h-[72px] w-[96px] shrink-0 overflow-hidden rounded-xl sm:block">
        <Image
          src={item.imageUrl}
          alt=""
          fill
          sizes="96px"
          className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
          {...blurProps(item.imageUrl)}
        />
        <div className="absolute inset-0" style={{ background: `${accent}18` }} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]"
            style={{ color: cat.color, background: `${cat.color}1a` }}
          >
            {item.isLive && (
              <span
                className="live-dot h-1.5 w-1.5 rounded-full"
                style={{ background: cat.color }}
              />
            )}
            {cat.label}
          </span>
          <span
            className="font-mono text-[10.5px] uppercase tracking-[0.1em]"
            style={{ color: accent }}
          >
            {sport?.name ?? item.sport}
          </span>
          <span className="ml-auto font-mono text-[11px] text-muted">
            {relativeTime(item.publishedAt)}
          </span>
        </div>

        <h3 className="mt-1.5 font-display text-[15.5px] font-semibold leading-snug text-paper text-pretty transition-colors group-hover:text-[var(--sport)]">
          {item.headline}
        </h3>
        {item.summary && (
          <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-muted text-pretty">
            {item.summary}
          </p>
        )}
        <div className="mt-2 flex items-center gap-1.5 font-mono text-[11px] text-muted">
          <span>{item.source}</span>
          {item.sourceUrl && (
            <Icon
              name="ArrowUpRight"
              size={12}
              className="opacity-0 transition-opacity group-hover:opacity-100"
            />
          )}
        </div>
      </div>
    </Wrapper>
  );
}
