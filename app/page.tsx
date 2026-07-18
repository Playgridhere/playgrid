import { Nav } from "@/components/layout/Nav";
import { Hero } from "@/components/sections/Hero";
import { LiveTicker } from "@/components/sections/LiveTicker";
import { SportsGrid } from "@/components/sections/SportsGrid";
import { BlogGlimpse } from "@/components/sections/BlogGlimpse";
import { Community } from "@/components/sections/Community";
import { About } from "@/components/sections/About";
import { Merch } from "@/components/sections/Merch";
import { Footer } from "@/components/layout/Footer";
import { getGlimpseBlogs, getTickerNews } from "@/lib/cache";
import type { BlogDoc, NewsDoc } from "@/lib/models";

export const revalidate = 120;

export default async function Home() {
  let glimpse: Omit<BlogDoc, "body">[] = [];
  let ticker: NewsDoc[] = [];
  try {
    [glimpse, ticker] = await Promise.all([getGlimpseBlogs(), getTickerNews()]);
  } catch {
    // If the DB is unreachable, the landing page still renders without the
    // dynamic blog/news sections.
  }

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <LiveTicker items={ticker} />
        <SportsGrid />
        <BlogGlimpse blogs={glimpse} />
        <Community />
        <About />
        <Merch />
      </main>
      <Footer />
    </>
  );
}
