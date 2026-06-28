"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MERCH, type MerchItem } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { blurProps } from "@/lib/utils";

function MerchCard({ item, index }: { item: MerchItem; index: number }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const accent = item.accent;
  const isGraphic = !item.image;

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="w-[300px] shrink-0 snap-start sm:w-[330px]"
    >
      <div
        className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/8 bg-carbon p-3 transition-colors duration-300"
        style={{ ["--ac" as string]: accent }}
      >
        {/* media */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-[18px]">
          {isGraphic ? (
            <div
              className="absolute inset-0 flex flex-col justify-between p-5"
              style={{
                background: `linear-gradient(150deg, ${accent}38, ${accent}0d 60%, transparent), radial-gradient(120% 80% at 80% 0%, ${accent}30, transparent 60%)`,
              }}
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/80">
                {item.graphic === "poster" ? "Print" : "Vinyl"}
              </span>
              <span
                className="display text-[clamp(2rem,5vw,2.9rem)] text-paper"
                style={{ textShadow: `0 16px 50px ${accent}55` }}
              >
                {item.tag}
              </span>
            </div>
          ) : (
            <Image
              src={item.image!}
              alt={`${item.name} — PlayGrid fan merchandise`}
              fill
              sizes="(max-width:640px) 80vw, 330px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              {...blurProps(item.image!)}
            />
          )}

          {/* hover accent glow */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ boxShadow: `inset 0 0 0 1px ${accent}66, 0 26px 60px -30px ${accent}` }}
          />

          {/* tag chip */}
          <span
            className="absolute left-3 top-3 rounded-full px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] backdrop-blur-sm"
            style={{ color: accent, background: `${accent}1f` }}
          >
            {item.tag}
          </span>

          {/* quick view button */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Quick view ${item.name}`}
            className="glass absolute right-3 top-3 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full text-paper opacity-0 transition-all duration-300 hover:bg-white/10 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Icon name="Eye" size={17} />
          </button>

          {/* quick view overlay */}
          <motion.div
            initial={false}
            animate={reduce ? { opacity: open ? 1 : 0 } : { opacity: open ? 1 : 0, y: open ? 0 : 12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong absolute inset-x-0 bottom-0 flex flex-col gap-3 rounded-b-[18px] p-4"
            style={{ pointerEvents: open ? "auto" : "none" }}
            aria-hidden={!open}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-display text-[16px] font-semibold text-paper">{item.name}</h4>
                <p className="mt-0.5 font-mono text-[13px]" style={{ color: accent }}>
                  {item.price}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quick view"
                className="flex h-7 w-7 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-paper"
              >
                <Icon name="X" size={15} />
              </button>
            </div>
            <Button
              as="button"
              variant="primary"
              size="sm"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              Add to bag
              <Icon name="Plus" size={15} weight="bold" />
            </Button>
          </motion.div>
        </div>

        {/* footer */}
        <div className="mt-3.5 flex items-center justify-between gap-3 px-1 pb-1">
          <div className="min-w-0">
            <h3 className="truncate font-display text-[16px] font-semibold text-paper">{item.name}</h3>
            <p className="mt-0.5 font-mono text-[13px] text-muted">{item.price}</p>
          </div>
          <Button as="a" href="#merch" variant="primary" size="sm" aria-label={`Shop ${item.name}`}>
            Shop
          </Button>
        </div>
      </div>
    </motion.li>
  );
}

export function Merch() {
  const reduce = useReducedMotion();

  return (
    <section id="merch" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8">
        {/* header row */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-5">
            <SectionHeading
              title={
                <>
                  Wear your <span className="text-accent">passion.</span>
                </>
              }
              description="Match-grade kit and fan-made drops, built around the sports you live for. Limited runs, premium fabric, zero filler."
            />
            <span className="glass-soft inline-flex w-fit items-center gap-2 rounded-full py-1.5 pl-2.5 pr-4 text-[12.5px] text-paper/85">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" style={{ boxShadow: "0 0 10px #2e8bff" }} />
              Fan Made Collection
            </span>
          </div>

          <div className="hidden lg:block">
            <Button as="a" href="#merch" variant="ghost" size="md">
              Browse all
              <Icon name="ArrowUpRight" size={17} weight="bold" />
            </Button>
          </div>
        </div>

        {/* horizontal scroll row */}
        <div className="relative mt-12">
          <ul className="mask-fade-x flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {MERCH.map((item, i) => (
              <MerchCard key={item.name} item={item} index={i} />
            ))}
          </ul>
        </div>

        {/* scroll hint */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6 }}
          className="mt-5 flex items-center gap-2.5 text-muted"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="h-[1px] w-12 bg-gradient-to-r from-muted to-transparent" />
          <Icon name="ArrowRight" size={14} weight="bold" />
        </motion.div>
      </div>
    </section>
  );
}
