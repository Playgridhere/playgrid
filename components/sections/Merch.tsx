"use client";

import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/fx/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function Merch() {
  const reduce = useReducedMotion();

  return (
    <section id="merch" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
        <div className="glass relative overflow-hidden rounded-[28px] px-6 py-20 text-center sm:px-10 sm:py-28">
          {/* backdrop */}
          <div className="accent-grid pointer-events-none absolute inset-0 opacity-30" />
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(46,139,255,0.16),transparent_62%)] blur-2xl" />
          </div>

          <div className="relative mx-auto flex max-w-[620px] flex-col items-center">
            <Reveal>
              <span className="glass-soft inline-flex w-fit items-center gap-2 rounded-full py-1.5 pl-2.5 pr-4 text-[12.5px] text-paper/85">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                  style={{ boxShadow: "0 0 10px #2e8bff" }}
                />
                Fan-Made Merch &amp; Store
              </span>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="display mt-7 text-[clamp(3rem,10vw,6rem)] text-paper">
                Coming <span className="text-accent">Soon!</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[46ch] text-pretty text-[17px] leading-relaxed text-muted">
                Fan-made drops built around the sports you live for are on the way.
                Premium fabric, limited runs and zero filler — worth the wait.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-9 flex w-full max-w-[440px] flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="merch-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="merch-email"
                  type="email"
                  placeholder="you@email.com"
                  className="h-12 flex-1 rounded-full border border-white/10 bg-white/[0.03] px-5 text-[15px] text-paper placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
                <Button as="button" type="submit" variant="primary" size="md">
                  Notify me
                  <Icon name="Broadcast" size={16} weight="bold" />
                </Button>
              </form>
            </Reveal>

            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
            >
              Be first in line when the store drops
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
