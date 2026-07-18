import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getBlogBySlug, relatedBlogs } from "@/lib/repo";
import { getSport } from "@/lib/sports";
import { formatDate } from "@/lib/blog-utils";
import { blurProps } from "@/lib/utils";
import { Prose } from "@/components/blog/Prose";
import { ShareRow } from "@/components/blog/ShareRow";
import { BlogCard } from "@/components/blog/BlogCard";
import { SlimHeader } from "@/components/layout/SlimHeader";
import { Footer } from "@/components/layout/Footer";
import { Icon } from "@/components/ui/Icon";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug).catch(() => null);
  if (!blog) return {};
  return {
    title: blog.seo?.title || blog.title,
    description: blog.seo?.description || blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: "article",
      images: blog.coverImage ? [{ url: blog.coverImage }] : undefined,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug).catch(() => null);
  if (!blog || blog.status !== "published") notFound();

  const sport = getSport(blog.sport);
  const accent = sport?.accent ?? "#2e8bff";
  const related = await relatedBlogs(blog.sport, blog.slug, 3).catch(() => []);

  return (
    <div style={{ ["--sport" as string]: accent }}>
      <SlimHeader
        label={`${sport?.name ?? blog.sport} · Blog`}
        accent={accent}
        backHref="/blog"
        backLabel="All stories"
      />

      {/* hero */}
      <section className="relative overflow-hidden pb-8 pt-28 sm:pt-32">
        <div className="accent-grid pointer-events-none absolute inset-0 opacity-30" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(60% 55% at 20% 0%, ${accent}1f, transparent 60%)` }}
        />
        <div className="relative mx-auto max-w-[820px] px-5 sm:px-8">
          <Link
            href={`/sports/${blog.sport}`}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] transition-opacity hover:opacity-80"
            style={{ color: accent, background: `${accent}1a` }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
            {sport?.name ?? blog.sport}
          </Link>

          <h1 className="display mt-5 text-[clamp(2rem,5vw,3.2rem)] text-paper text-balance">
            {blog.title}
          </h1>
          <p className="mt-5 max-w-[64ch] text-[18px] leading-relaxed text-muted text-pretty">
            {blog.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13.5px] text-muted">
            <span className="text-paper">{blog.author}</span>
            <span className="opacity-40">·</span>
            <span>{formatDate(blog.publishedAt)}</span>
            <span className="opacity-40">·</span>
            <span>{blog.readingTime} min read</span>
          </div>
        </div>
      </section>

      {/* cover */}
      <div className="relative mx-auto max-w-[1000px] px-5 sm:px-8">
        <div className="relative aspect-[16/8] overflow-hidden rounded-[22px] border border-white/8">
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            priority
            sizes="(max-width:1000px) 100vw, 1000px"
            className="object-cover"
            {...blurProps(blog.coverImage)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
        </div>
      </div>

      {/* body */}
      <article className="relative mx-auto max-w-[720px] px-5 pb-10 pt-6 sm:px-8">
        <Prose markdown={blog.body} />

        {blog.tags.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2 border-t border-white/8 pt-6">
            {blog.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted"
              >
                #{t}
              </span>
            ))}
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/8 pt-6">
          <ShareRow title={blog.title} slug={blog.slug} />
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-paper"
          >
            <span className="rotate-180">
              <Icon name="ArrowRight" size={14} />
            </span>
            More stories
          </Link>
        </div>
      </article>

      {/* related */}
      {related.length > 0 && (
        <section className="relative border-t border-white/8 py-16">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
            <h2 className="font-display text-[22px] font-semibold text-paper">
              More {sport?.name ?? "stories"}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((b) => (
                <BlogCard key={b._id} blog={b} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
