import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { listBlogs } from "@/lib/repo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog — Analysis across every sport",
  description:
    "Long-form analysis, tactical breakdowns, previews and explainers across Formula 1, football, cricket, basketball, tennis and more — the PlayGrid blog.",
  openGraph: {
    title: "PlayGrid Blog",
    description:
      "Analysis, tactics and explainers across every sport PlayGrid follows.",
  },
};

export default async function BlogPage() {
  let items: Awaited<ReturnType<typeof listBlogs>>["items"] = [];
  let total = 0;
  try {
    ({ items, total } = await listBlogs({ status: "published", limit: 300 }));
  } catch {
    // DB unreachable — render the page shell with an empty state.
  }

  return (
    <>
      <Nav />
      <main id="main">
        <section className="relative overflow-hidden pt-32 pb-8 sm:pt-40">
          <div className="accent-grid pointer-events-none absolute inset-0 opacity-30" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_0%,rgba(46,139,255,0.12),transparent_60%)]" />
          <div className="relative mx-auto max-w-[1340px] px-5 sm:px-8">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              The PlayGrid Blog
            </span>
            <h1 className="display mt-5 max-w-[18ch] text-4xl text-paper sm:text-5xl md:text-[56px]">
              Every angle, <span className="text-accent">every sport.</span>
            </h1>
            <p className="mt-5 max-w-[62ch] text-[17px] leading-relaxed text-muted text-pretty">
              {total.toLocaleString()} stories and counting — tactical
              breakdowns, previews, player form and the explainers that make the
              game make sense.
            </p>
          </div>
        </section>

        <section className="relative pb-24">
          <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
            <BlogIndex blogs={items} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
