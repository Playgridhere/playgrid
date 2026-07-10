"use client";

import { motion, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Magnetic } from "@/components/fx/Magnetic";
import { Button } from "@/components/ui/Button";
import { SOCIALS, type Social as SocialType } from "@/lib/content";

function SocialButton({ social, index }: { social: SocialType; index: number }) {
  const reduce = useReducedMotion();

  return (
    <motion.a
      href={social.href}
      aria-label={social.name}
      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="group flex w-[82px] flex-col items-center gap-2.5"
      style={{ ["--brand" as string]: social.color }}
    >
      <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.05] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[color:var(--brand)] group-hover:bg-white/[0.08]">
        {/* colored glow on hover */}
        <span
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            boxShadow: `0 16px 40px -14px ${social.color}cc`,
            background: `radial-gradient(circle at 50% 30%, ${social.color}22, transparent 70%)`,
          }}
        />
        <span className="relative text-paper transition-colors duration-300 group-hover:[color:var(--brand)]">
          <Icon name={social.icon} size={26} />
        </span>
      </span>
      <span className="text-[12.5px] font-medium text-muted transition-colors duration-300 group-hover:text-paper">
        {social.name}
      </span>
    </motion.a>
  );
}

export function Social() {
  const reduce = useReducedMotion();

  return (
    <section id="follow" className="relative scroll-mt-24 py-24 sm:py-32">
      {/* soft centered glow backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(46,139,255,0.12),transparent_62%)] blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-[1340px] px-5 sm:px-8">
        <SectionHeading
          align="center"
          kicker="Stay connected"
          title={
            <>
              Follow PlayGrid <span className="text-accent">everywhere.</span>
            </>
          }
          description="Every platform we're on, one tap away. Join the conversation wherever you already scroll."
        />

        <div className="mx-auto mt-14 flex max-w-[820px] flex-wrap items-start justify-center gap-x-5 gap-y-7 sm:gap-x-7">
          {SOCIALS.map((s, i) => (
            <SocialButton key={s.name} social={s} index={i} />
          ))}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 flex flex-col items-center gap-5"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            And growing every day
          </p>
          <Magnetic className="inline-flex">
            <Button as="a" href="#community" variant="primary" size="lg">
              Join the Community
              <Icon name="ArrowRight" size={18} weight="bold" />
            </Button>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
