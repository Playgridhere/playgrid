"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { SPORTS, type Sport } from "@/lib/sports";
import { SportGlyph } from "@/components/ui/SportGlyph";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blurProps } from "@/lib/utils";

function SportCard({ sport, index }: { sport: Sport; index: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [7, -7]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-7, 7]), { stiffness: 200, damping: 18 });
  const spotX = useTransform(px, (v) => `${v * 100}%`);
  const spotY = useTransform(py, (v) => `${v * 100}%`);
  const spot = useTransform(
    [spotX, spotY],
    ([x, y]: string[]) =>
      `radial-gradient(220px circle at ${x} ${y}, ${sport.accent}26, transparent 70%)`
  );

  function onMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
        <Link
          ref={ref}
          href={`/sports/${sport.slug}`}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          aria-label={`${sport.name} — ${sport.category}`}
          className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[20px] border border-white/8 bg-carbon p-4 transition-colors duration-300 sm:aspect-[3/4]"
          style={{ ["--sport" as string]: sport.accent }}
        >
          {/* image */}
          <Image
            src={sport.image}
            alt={`${sport.name} action`}
            fill
            sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
            className="object-cover opacity-45 grayscale-[35%] transition-all duration-700 ease-out group-hover:scale-[1.07] group-hover:opacity-65 group-hover:grayscale-0"
            {...blurProps(sport.image)}
          />
          {/* gradients + accent wash */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: `linear-gradient(to top, ${sport.accent}22, transparent 60%)` }}
          />
          {/* cursor spotlight */}
          {!reduce && (
            <motion.div
              className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: spot }}
            />
          )}
          {/* glow ring on hover */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[20px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ boxShadow: `inset 0 0 0 1px ${sport.accent}, 0 22px 60px -30px ${sport.accent}` }}
          />

          {/* top row: glyph + live dot */}
          <div className="absolute inset-x-4 top-4 flex items-start justify-between">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 backdrop-blur-sm transition-colors duration-300"
              style={{ color: sport.accent, background: `${sport.accent}1a` }}
            >
              <SportGlyph glyph={sport.glyph} size={22} />
            </span>
            <span
              className="mt-1 h-1.5 w-1.5 rounded-full"
              style={{ background: sport.accent, boxShadow: `0 0 10px ${sport.accent}` }}
            />
          </div>

          {/* content */}
          <div className="relative">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
              {sport.category}
            </p>
            <div className="mt-1 flex items-center justify-between">
              <h3 className="font-display text-[19px] font-semibold text-paper">{sport.name}</h3>
              <span
                className="flex h-7 w-7 translate-x-2 items-center justify-center rounded-full opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                style={{ background: sport.accent, color: "#0a0a0a" }}
              >
                <Icon name="ArrowUpRight" size={15} weight="bold" />
              </span>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}

export function SportsGrid() {
  return (
    <section id="sports" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
        <SectionHeading
          title={
            <>
              Enter <span className="text-accent">the grid.</span>
            </>
          }
          description="Eleven featured sports, each with its own home inside PlayGrid. Tap a card for live news, analysis and the community around it."
        />

        <div className="mt-14 grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {SPORTS.map((s, i) => (
            <SportCard key={s.slug} sport={s} index={i} />
          ))}

          {/* 12th cell — fills the bento, carries the 50+ message */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="#coverage"
              className="group accent-grid relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[20px] border border-white/8 bg-carbon-2 p-5 sm:aspect-[3/4]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(46,139,255,0.16),transparent_60%)]" />
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent">
                <Icon name="GridFour" size={22} />
              </div>
              <div className="relative">
                <p className="font-display text-3xl font-bold text-paper">50+</p>
                <p className="mt-1 text-[14px] text-muted">
                  sports covered, and counting. Explore the full grid.
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-paper">
                  See coverage
                  <Icon name="ArrowRight" size={14} weight="bold" className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
