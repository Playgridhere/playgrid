"use client";

import { motion, useReducedMotion } from "motion/react";
import { CATEGORIES } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

type Category = (typeof CATEGORIES)[number];

function CoverageCard({ category, index }: { category: Category; index: number }) {
  const reduce = useReducedMotion();
  const { title, icon, accent, desc } = category;

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.05 + Math.floor(index / 2) * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex items-start gap-5 overflow-hidden rounded-[20px] border border-white/8 bg-carbon p-5 transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 sm:p-6"
      style={{ ["--accent" as string]: accent }}
    >
      {/* accent gradient wash on hover */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `linear-gradient(120deg, ${accent}1f, transparent 55%)` }}
      />
      {/* accent hairline ring on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[20px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ boxShadow: `inset 0 0 0 1px ${accent}59, 0 24px 60px -34px ${accent}` }}
      />

      {/* icon block */}
      <span
        className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-white/10 transition-transform duration-300 group-hover:scale-[1.06]"
        style={{ color: accent, background: `${accent}1a` }}
      >
        <Icon name={icon} size={22} />
      </span>

      {/* copy */}
      <div className="relative min-w-0">
        <h3 className="font-display text-[18px] font-semibold tracking-tight text-paper">
          {title}
        </h3>
        <p className="mt-1.5 text-pretty text-[14.5px] leading-relaxed text-muted">
          {desc}
        </p>
      </div>
    </motion.article>
  );
}

export function Coverage() {
  return (
    <section id="coverage" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
        <SectionHeading
          kicker="Coverage"
          title={
            <>
              Beyond ordinary <span className="text-accent">news.</span>
            </>
          }
          description="Intelligent, cross-sport coverage built for fans who want the why behind the result. Ten categories of analysis, not noise, from the first whistle to the final word."
        />

        <div className="mt-14 grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-2">
          {CATEGORIES.map((c, i) => (
            <CoverageCard key={c.title} category={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
