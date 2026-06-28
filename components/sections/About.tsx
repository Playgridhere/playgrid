"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/fx/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/content";
import { blurProps } from "@/lib/utils";

const VALUES = [
  {
    icon: "Broadcast",
    title: "Every moment that matters",
    desc: "Breaking headlines, tactical previews, post-match breakdowns, race strategy and transfer news in one feed.",
  },
  {
    icon: "SquaresFour",
    title: "Across every sport",
    desc: "Formula 1, Cricket, Football, NASCAR, IndyCar, Basketball, Tennis and the emerging names worth watching.",
  },
  {
    icon: "ChatsCircle",
    title: "A community, not a comments box",
    desc: "Fan debates and predictions that keep you closer to the game between the whistles.",
  },
] as const;

export function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* left: copy */}
          <div className="flex flex-col">
            <SectionHeading
              title={
                <>
                  Your home for <span className="text-accent">everything sports.</span>
                </>
              }
              description="From breaking headlines to tactical previews, post-match analysis, race strategy, transfer news and fan debates, PlayGrid keeps you connected to every moment that matters. One desk for Formula 1, Cricket, Football, NASCAR, IndyCar, Basketball, Tennis and the emerging sports next in line."
            />

            <div className="mt-9 flex flex-col gap-4">
              {VALUES.map((v, i) => (
                <Reveal key={v.title} delay={0.12 + i * 0.06}>
                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent">
                      <Icon name={v.icon} size={19} />
                    </span>
                    <div>
                      <p className="text-[15px] font-semibold text-paper">{v.title}</p>
                      <p className="mt-0.5 text-pretty text-[14px] leading-relaxed text-muted">
                        {v.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* right: atmospheric stadium frame */}
          <Reveal delay={0.1} y={32}>
            <div className="relative">
              {/* accent glow behind the frame */}
              <div className="pointer-events-none absolute -inset-6 -z-10 bg-[radial-gradient(circle_at_70%_30%,rgba(46,139,255,0.20),transparent_62%)] blur-2xl" />

              <div className="group relative aspect-[4/5] overflow-hidden rounded-[22px] border border-white/8 bg-carbon sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src="/atmosphere/stadium.webp"
                  alt="Floodlit stadium packed for a night fixture"
                  fill
                  sizes="(max-width:1024px) 100vw, 50vw"
                  className="object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  {...blurProps("/atmosphere/stadium.webp")}
                />
                {/* dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(46,139,255,0.16),transparent_60%)]" />
                {/* inner ring */}
                <div className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/10" />

                {/* floating live pill */}
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-strong absolute left-5 top-5 flex items-center gap-2.5 rounded-full py-2 pl-3 pr-4"
                >
                  <span className="live-dot h-2 w-2 rounded-full bg-[#FF3B3B]" />
                  <span className="text-[12.5px] text-paper">Live desk · 24/7</span>
                </motion.div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* stats row */}
        <div className="mt-16 grid grid-cols-2 gap-3.5 sm:gap-4 lg:mt-20 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={reduce ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="glass rounded-2xl p-6"
            >
              <p className="font-display text-4xl font-bold text-paper sm:text-5xl">
                <AnimatedCounter value={s.value} />
                <span className="text-accent">{s.suffix}</span>
              </p>
              <p className="mt-3 text-[14px] font-semibold text-paper">{s.label}</p>
              <p className="mt-0.5 text-[13px] text-muted">{s.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
