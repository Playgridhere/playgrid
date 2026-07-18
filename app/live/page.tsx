import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { NewsFeed } from "@/components/live/NewsFeed";
import { listNews } from "@/lib/repo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Live — News & updates across every sport",
  description:
    "The PlayGrid live desk: breaking news, transfers, results, injuries and previews across every sport, updated as it happens.",
  openGraph: {
    title: "PlayGrid Live",
    description: "Breaking news and updates across every sport, as it happens.",
  },
};

export default async function LivePage() {
  let items: Awaited<ReturnType<typeof listNews>>["items"] = [];
  let total = 0;
  try {
    ({ items, total } = await listNews({ limit: 60 }));
  } catch {
    // DB unreachable — render the feed shell with an empty state.
  }

  return (
    <>
      <Nav />
      <main id="main">
        <section className="relative overflow-hidden pt-32 pb-8 sm:pt-40">
          <div className="accent-grid pointer-events-none absolute inset-0 opacity-30" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_50%_at_15%_0%,rgba(255,59,59,0.12),transparent_60%)]" />
          <div className="relative mx-auto max-w-[900px] px-5 sm:px-8">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#FF3B3B]" />
              The Live Desk
            </span>
            <h1 className="display mt-5 max-w-[16ch] text-4xl text-paper sm:text-5xl md:text-[56px]">
              News, the <span className="text-accent">moment</span> it moves.
            </h1>
            <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-muted text-pretty">
              {total.toLocaleString()} updates on the wire — breaking stories,
              transfers, results and previews across every sport, filtered your
              way and refreshed automatically.
            </p>
          </div>
        </section>

        <section className="relative pb-24">
          <div className="mx-auto max-w-[900px] px-5 sm:px-8">
            <NewsFeed initial={items} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
