import { Nav } from "@/components/layout/Nav";
import { Hero } from "@/components/sections/Hero";
import { SportsGrid } from "@/components/sections/SportsGrid";
import { About } from "@/components/sections/About";
import { Coverage } from "@/components/sections/Coverage";
import { Merch } from "@/components/sections/Merch";
import { Community } from "@/components/sections/Community";
import { Features } from "@/components/sections/Features";
import { Social } from "@/components/sections/Social";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <SportsGrid />
        <About />
        <Coverage />
        <Merch />
        <Community />
        <Features />
        <Social />
      </main>
      <Footer />
    </>
  );
}
