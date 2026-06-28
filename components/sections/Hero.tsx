"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { Magnetic } from "@/components/fx/Magnetic";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { HeroExplodeVideo } from "@/components/sections/HeroExplodeVideo";

const ParticleField = dynamic(() => import("@/components/fx/ParticleField"), {
  ssr: false,
});

const line = {
  hidden: { opacity: 0, y: "0.4em" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function Hero() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  // On lg the section is tall and the inner is sticky (pinned), so progress 0->1
  // spans ~1.8 viewports of scrolling — the hero holds while the cube explodes.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={heroRef} id="top" className="relative lg:h-[280vh]">
      {/* bg-ink gives this sticky stacking context a dark base so the video's
          mix-blend-screen has something to dissolve its black against */}
      <div className="sticky top-0 flex min-h-[100dvh] items-center overflow-hidden bg-ink pb-16 pt-28 sm:pt-32 lg:h-[100dvh]">
        {/* background layers */}
        <div className="accent-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(46,139,255,0.16),transparent_62%)] blur-2xl" />
          <div className="absolute right-[-10%] top-1/3 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(25,227,125,0.10),transparent_60%)] blur-2xl" />
          <div className="absolute bottom-[-10%] left-1/3 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,59,59,0.08),transparent_60%)] blur-2xl" />
        </div>
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <ParticleField />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

        <div className="relative mx-auto grid w-full max-w-[1340px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.06fr_0.94fr]">
          {/* left: copy */}
          <div className="flex flex-col items-start">
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="glass-soft mb-7 inline-flex items-center gap-2.5 rounded-full py-1.5 pl-2.5 pr-4 text-[12.5px] text-paper/85"
            >
              <span className="flex h-2 w-2">
                <span className="live-dot inline-block h-2 w-2 rounded-full bg-[#19E37D]" />
              </span>
              Live coverage across 50+ sports
            </motion.span>

            <h1 className="display text-[clamp(2.7rem,7vw,5.25rem)] text-paper">
              {["Every Sport.", "Every Moment.", ""].map((t, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={reduce ? undefined : line}
                  initial={reduce ? false : "hidden"}
                  animate={reduce ? undefined : "show"}
                  className="block"
                >
                  {t}
                </motion.span>
              ))}
              <motion.span
                custom={2}
                variants={reduce ? undefined : line}
                initial={reduce ? false : "hidden"}
                animate={reduce ? undefined : "show"}
                className="block bg-gradient-to-r from-paper via-[#7db4ff] to-accent bg-clip-text text-transparent"
              >
                One Grid.
              </motion.span>
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-7 max-w-[46ch] text-pretty text-[17px] leading-relaxed text-muted sm:text-lg"
            >
              Breaking news, match analysis and race insights. Every sport, one
              community for fans who want more than the final score.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic className="inline-flex">
                <Button as="a" href="#sports" variant="primary" size="lg">
                  Explore PlayGrid
                  <Icon name="ArrowRight" size={18} weight="bold" />
                </Button>
              </Magnetic>
              <Magnetic className="inline-flex">
                <Button as="a" href="#community" variant="secondary" size="lg">
                  Join the Community
                </Button>
              </Magnetic>
            </motion.div>
          </div>

          {/* right: scroll-scrubbed explode video (assembled -> exploded on scroll) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto hidden w-full max-w-[620px] lg:block"
            aria-hidden
          >
            <div className="pointer-events-none absolute -inset-12 -z-10 bg-[radial-gradient(circle_at_60%_45%,rgba(46,139,255,0.18),transparent_60%)] blur-2xl" />
            <div className="relative aspect-[960/632] w-full">
              <HeroExplodeVideo progress={scrollYProgress} />
            </div>
          </motion.div>
        </div>

        {/* scroll cue + progress (fills as the hero scrubs) */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Scroll</span>
          <span className="relative h-12 w-[1.5px] overflow-hidden rounded-full bg-white/12">
            <motion.span
              className="absolute inset-x-0 top-0 h-full origin-top rounded-full bg-gradient-to-b from-accent to-accent/30"
              style={{ scaleY: scrollYProgress }}
            />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
