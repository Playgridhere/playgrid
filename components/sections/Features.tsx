"use client";

import { motion, useReducedMotion } from "motion/react";
import { FEATURES } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

// At most two icons carry a gentle continuous loop, the rest react to hover only.
const LOOPS: Record<number, "float" | "pulse"> = {
  1: "pulse", // Lightning Fast
  3: "float", // Real-time Updates
};

function FeatureCell({
  title,
  icon,
  desc,
  index,
}: {
  title: string;
  icon: string;
  desc: string;
  index: number;
}) {
  const reduce = useReducedMotion();
  const loop = LOOPS[index];

  const loopAnim =
    reduce || !loop
      ? undefined
      : loop === "float"
        ? { y: [0, -4, 0] }
        : { scale: [1, 1.08, 1] };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group relative -ml-px -mt-px border-l border-t border-white/5 p-7 sm:p-8"
    >
      {/* hover wash, kept inside the cell */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(46,139,255,0.07),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <motion.div
        animate={loopAnim}
        transition={
          loopAnim
            ? { duration: loop === "float" ? 4.5 : 3.4, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
        whileHover={reduce ? undefined : { scale: 1.06, rotate: -4 }}
        className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-inset ring-accent/15 transition-colors duration-300 group-hover:bg-accent/15"
      >
        <Icon name={icon} size={24} weight="duotone" />
      </motion.div>

      <h3 className="mt-5 font-display text-[18px] font-semibold text-paper">{title}</h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{desc}</p>
    </motion.div>
  );
}

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
        <SectionHeading
          title={
            <>
              Built for <span className="text-accent">how you watch.</span>
            </>
          }
          description="The platform underneath the coverage. Fast, focused and built so the page never gets in the way of the game."
        />

        <div
          className={cn(
            "mt-14 grid grid-cols-1 border-r border-b border-white/5",
            "sm:grid-cols-2 lg:grid-cols-4"
          )}
        >
          {FEATURES.map((f, i) => (
            <FeatureCell
              key={f.title}
              title={f.title}
              icon={f.icon}
              desc={f.desc}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
