import { Nav } from "@/components/layout/Nav";
import { Hero } from "@/components/sections/Hero";
import { SportsGrid } from "@/components/sections/SportsGrid";
import { Community } from "@/components/sections/Community";
import { About } from "@/components/sections/About";
import { Merch } from "@/components/sections/Merch";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <SportsGrid />
        <Community />
        <About />
        <Merch />
      </main>
      <Footer />
    </>
  );
}
