"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { SPORTS, type Sport } from "@/lib/sports";
import { SportGlyph } from "@/components/ui/SportGlyph";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/fx/Reveal";
import { Footer } from "@/components/layout/Footer";
import { blurProps } from "@/lib/utils";

export function SportPage({ sport }: { sport: Sport }) {
  const reduce = useReducedMotion();
  const a = sport.accent;
  const others = SPORTS.filter((s) => s.slug !== sport.slug);

  return (
    <div style={{ ["--sport" as string]: a }}>
      {/* slim header */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-3 flex h-14 max-w-[1340px] items-center justify-between px-5 sm:px-8">
          <div className="glass-strong flex w-full items-center justify-between rounded-full py-2 pl-5 pr-3">
            <Link href="/" aria-label="PlayGrid home">
              <Logo />
            </Link>
            <span className="hidden items-center gap-2 text-[13px] text-muted sm:flex">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: a }} />
              {sport.name}
            </span>
            <Button as="a" href="/#sports" variant="secondary" size="sm">
              <Icon name="GridFour" size={15} />
              All sports
            </Button>
          </div>
        </div>
      </header>

      {/* hero */}
      <section className="relative flex min-h-[82vh] items-end overflow-hidden">
        <Image
          src={sport.image}
          alt={`${sport.name} action`}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
          {...blurProps(sport.image)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(60% 60% at 75% 15%, ${a}26, transparent 65%)` }}
        />
        <div className="accent-grid absolute inset-0 opacity-40" />

        <div className="relative mx-auto w-full max-w-[1340px] px-5 pb-16 pt-32 sm:px-8 sm:pb-20">
          <Reveal>
            <span
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border px-3 py-1.5 text-[12.5px]"
              style={{ borderColor: `${a}55`, color: a, background: `${a}14` }}
            >
              <SportGlyph glyph={sport.glyph} size={16} />
              {sport.category}
            </span>
          </Reveal>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="display max-w-[16ch] text-[clamp(2.8rem,9vw,6rem)] text-paper"
          >
            {sport.name}
          </motion.h1>
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-[52ch] text-pretty text-lg leading-relaxed text-muted">
              {sport.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                as="a"
                href="#feed"
                variant="primary"
                size="lg"
                className="!bg-[var(--sport)] !text-ink"
              >
                See the coverage
                <Icon name="ArrowRight" size={18} weight="bold" />
              </Button>
              <Button as="a" href="/#community" variant="secondary" size="lg">
                Join the community
              </Button>
              <span className="ml-1 inline-flex items-center gap-2 text-[13px] text-muted">
                <span className="live-dot h-2 w-2 rounded-full" style={{ background: a }} />
                {sport.cadence}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* stats */}
      <section className="border-y border-white/5 bg-ink-2">
        <div className="mx-auto grid max-w-[1340px] grid-cols-1 divide-y divide-white/5 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          {sport.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="px-2 py-8 sm:px-8">
                <p className="font-display text-2xl font-semibold" style={{ color: a }}>
                  {s.value}
                </p>
                <p className="mt-1 text-[14px] text-muted">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* feed */}
      <section id="feed" className="scroll-mt-24 py-24 sm:py-28">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <h2 className="display text-4xl text-paper sm:text-5xl">On the desk</h2>
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-muted sm:block">
                {sport.name} · live
              </span>
            </div>
          </Reveal>
          <p className="mt-4 max-w-[60ch] text-[16px] leading-relaxed text-muted">{sport.blurb}</p>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {sport.feed.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 0.06}>
                <a
                  href="#"
                  className="group glass relative flex items-center gap-5 overflow-hidden rounded-2xl p-5 transition-colors hover:bg-white/[0.05]"
                >
                  <div
                    className="absolute inset-y-0 left-0 w-[3px]"
                    style={{ background: a }}
                  />
                  <div className="min-w-0">
                    <span
                      className="font-mono text-[10.5px] uppercase tracking-[0.18em]"
                      style={{ color: a }}
                    >
                      {item.tag}
                    </span>
                    <h3 className="mt-1.5 font-display text-[19px] font-medium leading-snug text-paper">
                      {item.title}
                    </h3>
                  </div>
                  <span className="ml-auto shrink-0 text-muted transition-transform group-hover:translate-x-1">
                    <Icon name="ArrowRight" size={18} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* explore other sports */}
      <section className="border-t border-white/5 py-20">
        <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
          <div className="flex items-center justify-between gap-6">
            <h2 className="display text-2xl text-paper sm:text-3xl">Stay on the grid</h2>
            <Link
              href="/#sports"
              className="inline-flex items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-paper"
            >
              All sports <Icon name="ArrowUpRight" size={15} />
            </Link>
          </div>
          <div className="mask-fade-x mt-8 flex gap-3 overflow-x-auto pb-2">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/sports/${s.slug}`}
                className="group flex shrink-0 items-center gap-2.5 rounded-full border border-white/8 bg-carbon px-4 py-2.5 transition-colors hover:border-white/20"
                style={{ ["--sport" as string]: s.accent }}
              >
                <span style={{ color: s.accent }}>
                  <SportGlyph glyph={s.glyph} size={18} />
                </span>
                <span className="text-[14px] text-paper">{s.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
