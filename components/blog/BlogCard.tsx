import Image from "next/image";
import Link from "next/link";
import { getSport } from "@/lib/sports";
import { formatDate } from "@/lib/blog-utils";
import { Icon } from "@/components/ui/Icon";
import { blurProps } from "@/lib/utils";
import type { BlogDoc } from "@/lib/models";

type CardBlog = Omit<BlogDoc, "body">;

export function BlogCard({ blog }: { blog: CardBlog }) {
  const sport = getSport(blog.sport);
  const accent = sport?.accent ?? "#2e8bff";
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-[20px] border border-white/8 bg-carbon transition-colors duration-300 hover:border-white/15"
      style={{ ["--sport" as string]: accent }}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={blog.coverImage}
          alt=""
          fill
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          className="object-cover opacity-70 grayscale-[25%] transition-all duration-700 ease-out group-hover:scale-[1.06] group-hover:opacity-90 group-hover:grayscale-0"
          {...blurProps(blog.coverImage)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/40 to-transparent" />
        <span
          className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] backdrop-blur-sm"
          style={{ color: accent, background: `${accent}1f` }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
          {sport?.name ?? blog.sport}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
          <span>{formatDate(blog.publishedAt)}</span>
          <span className="opacity-40">·</span>
          <span>{blog.readingTime} min read</span>
        </div>
        <h3 className="mt-2 font-display text-[18px] font-semibold leading-snug text-paper text-pretty transition-colors group-hover:text-[var(--sport)]">
          {blog.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-muted text-pretty">
          {blog.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between pt-1">
          <span className="text-[12.5px] text-muted">{blog.author}</span>
          <span
            className="flex h-7 w-7 translate-x-2 items-center justify-center rounded-full opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
            style={{ background: accent, color: "#0a0a0a" }}
          >
            <Icon name="ArrowUpRight" size={14} weight="bold" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function FeaturedBlogCard({ blog }: { blog: CardBlog }) {
  const sport = getSport(blog.sport);
  const accent = sport?.accent ?? "#2e8bff";
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="group relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[24px] border border-white/8 bg-carbon p-6 sm:p-8 lg:min-h-[440px]"
      style={{ ["--sport" as string]: accent }}
    >
      <Image
        src={blog.coverImage}
        alt=""
        fill
        sizes="(max-width:1024px) 100vw, 66vw"
        className="object-cover opacity-55 grayscale-[20%] transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-75 group-hover:grayscale-0"
        {...blurProps(blog.coverImage)}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `linear-gradient(to top, ${accent}22, transparent 55%)` }}
      />
      <div className="relative max-w-[42ch]">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em]"
            style={{ color: accent, background: `${accent}1f` }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
            {sport?.name ?? blog.sport}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            Featured
          </span>
        </div>
        <h2 className="display mt-4 text-[clamp(1.7rem,3.6vw,2.6rem)] text-paper">
          {blog.title}
        </h2>
        <p className="mt-3 line-clamp-2 max-w-[52ch] text-[15.5px] leading-relaxed text-muted text-pretty">
          {blog.excerpt}
        </p>
        <div className="mt-5 flex items-center gap-3 text-[13px] text-muted">
          <span>{blog.author}</span>
          <span className="opacity-40">·</span>
          <span>{formatDate(blog.publishedAt)}</span>
          <span className="opacity-40">·</span>
          <span>{blog.readingTime} min read</span>
        </div>
      </div>
    </Link>
  );
}
