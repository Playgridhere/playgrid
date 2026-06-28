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
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
    >
      <a
        href={social.href}
        aria-label={social.name}
        className="group relative flex h-16 w-16 items-center justify-center rounded-full transition-all duration-300 ease-out hover:-translate-y-1 sm:h-[68px] sm:w-[68px]"
        style={{ ["--brand" as string]: social.color }}
      >
        {/* glass base ring */}
        <span
          className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md transition-all duration-300 group-hover:rotate-[8deg]"
          style={{
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.07)",
          }}
        />
        {/* colored glow + border on hover */}
        <span
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            boxShadow: `inset 0 0 0 1px ${social.color}99, 0 18px 44px -16px ${social.color}cc`,
            background: `radial-gradient(circle at 50% 30%, ${social.color}24, transparent 70%)`,
          }}
        />
        {/* ripple ring on hover */}
        <span
          className="pointer-events-none absolute inset-0 rounded-full border opacity-0 group-hover:animate-[ripple_0.9s_var(--ease-out-expo)]"
          style={{ borderColor: `${social.color}80` }}
        />
        {/* icon */}
        <span className="relative text-paper/80 transition-colors duration-300 group-hover:[color:var(--brand)]">
          <Icon name={social.icon} size={26} />
        </span>
      </a>
    </motion.div>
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
          description="Join thousands of sports fans across every platform."
        />

        <div className="mx-auto mt-14 flex max-w-[760px] flex-wrap items-center justify-center gap-4 sm:gap-5">
          {SOCIALS.map((s, i) => (
            <SocialButton key={s.name} social={s} index={i} />
          ))}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-col items-center gap-5"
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
