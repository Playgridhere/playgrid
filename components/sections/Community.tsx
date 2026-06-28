"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/fx/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Magnetic } from "@/components/fx/Magnetic";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Button } from "@/components/ui/Button";
import { COMMUNITY, type CommunityPost } from "@/lib/content";
import { blurProps } from "@/lib/utils";

const TYPE_LABEL: Record<CommunityPost["type"], string> = {
  thread: "Thread",
  poll: "Live poll",
  take: "Hot take",
};

const TYPE_ICON: Record<CommunityPost["type"], string> = {
  thread: "ChatsCircle",
  poll: "ChartBar",
  take: "Pulse",
};

// 8 floating avatars — circular portraits, scattered around the cluster.
const AVATARS = [
  { src: "/avatars/1.webp", className: "left-[2%] top-[6%] h-14 w-14", float: -12 },
  { src: "/avatars/2.webp", className: "right-[6%] top-0 h-16 w-16", float: -16 },
  { src: "/avatars/3.webp", className: "left-[24%] top-[34%] h-12 w-12", float: -9 },
  { src: "/avatars/4.webp", className: "right-[22%] top-[40%] h-20 w-20", float: -18 },
  { src: "/avatars/5.webp", className: "left-[4%] bottom-[8%] h-16 w-16", float: -14 },
  { src: "/avatars/6.webp", className: "right-[2%] bottom-[2%] h-14 w-14", float: -11 },
  { src: "/avatars/7.webp", className: "left-[44%] bottom-[20%] h-12 w-12", float: -10 },
  { src: "/avatars/8.webp", className: "right-[40%] top-[12%] h-12 w-12", float: -15 },
];

function FloatingAvatars() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mt-12 h-[320px] sm:h-[360px]" aria-hidden>
      {/* soft accent wash behind the cluster */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(46,139,255,0.16),transparent_62%)] blur-xl" />
      {AVATARS.map((a, i) => (
        <motion.div
          key={a.src}
          initial={reduce ? false : { opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute ${a.className}`}
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, a.float, 0] }}
            transition={
              reduce
                ? undefined
                : { duration: 5 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }
            }
            className="glass relative h-full w-full overflow-hidden rounded-full"
            style={{ boxShadow: "0 18px 40px -20px rgba(0,0,0,0.8)" }}
          >
            <Image
              src={a.src}
              alt="PlayGrid community member"
              fill
              sizes="80px"
              className="object-cover"
              {...blurProps(a.src)}
            />
          </motion.div>
        </motion.div>
      ))}

      {/* fans label, centered in the cluster */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="glass-strong absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-full py-2 pl-3 pr-4"
      >
        <span className="live-dot h-2 w-2 rounded-full bg-[#19E37D]" />
        <span className="font-mono text-[13px] text-paper">
          <AnimatedCounter value={120} />
          K+ fans
        </span>
      </motion.div>
    </div>
  );
}

function PollBars({ poll, accent }: { poll: NonNullable<CommunityPost["poll"]>; accent: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="mt-4 flex flex-col gap-3">
      {poll.map((row, i) => (
        <div key={row.option}>
          <div className="mb-1.5 flex items-center justify-between text-[13px]">
            <span className="text-paper">{row.option}</span>
            <span className="font-mono text-muted">{row.pct}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/8">
            <motion.div
              className="h-full rounded-full"
              style={{ background: accent, boxShadow: `0 0 16px ${accent}80` }}
              initial={reduce ? { width: `${row.pct}%` } : { width: 0 }}
              whileInView={{ width: `${row.pct}%` }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function CommunityCard({ post, index }: { post: CommunityPost; index: number }) {
  const reduce = useReducedMotion();
  const accent = post.accent;

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group glass relative flex flex-col overflow-hidden rounded-[22px] p-6"
    >
      <div className="sheen absolute inset-0 rounded-[22px]" />
      {/* faint accent wash from the top-right corner */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ background: `radial-gradient(420px circle at 88% 0%, ${accent}14, transparent 60%)` }}
      />

      {/* top row: sport chip + type label */}
      <div className="relative flex items-center justify-between gap-3">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em]"
          style={{ color: accent, background: `${accent}1a` }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
          {post.sport}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
          <Icon name={TYPE_ICON[post.type]} size={14} />
          {TYPE_LABEL[post.type]}
        </span>
      </div>

      {/* title */}
      <h3 className="relative mt-4 font-display text-[19px] font-semibold leading-snug text-paper text-pretty">
        {post.title}
      </h3>

      {/* poll bars, when present */}
      {post.poll && <PollBars poll={post.poll} accent={accent} />}

      {/* meta */}
      <p className="relative mt-4 text-[13px] text-muted">{post.meta}</p>

      {/* action row */}
      <div className="relative mt-5 flex items-center gap-2 border-t border-white/8 pt-4">
        {post.type === "poll" ? (
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-[13px] font-medium text-paper transition-colors hover:bg-white/10"
          >
            <Icon name="ChartBar" size={15} />
            Cast vote
          </button>
        ) : (
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-[13px] font-medium text-paper transition-colors hover:bg-white/10"
          >
            <Icon name="ChatsCircle" size={15} />
            Reply
          </button>
        )}
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium text-muted transition-colors hover:text-paper"
        >
          <Icon name="Pulse" size={15} />
          React
        </button>
        <span
          className="ml-auto flex h-8 w-8 translate-x-1.5 items-center justify-center rounded-full opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
          style={{ background: accent, color: "#0a0a0a" }}
          aria-hidden
        >
          <Icon name="ArrowUpRight" size={15} weight="bold" />
        </span>
      </div>
    </motion.article>
  );
}

export function Community() {
  return (
    <section id="community" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 accent-grid opacity-30" />

      <div className="relative mx-auto max-w-[1340px] px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          {/* (a) intro + floating avatars */}
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              title={
                <>
                  Where fans <span className="text-accent">settle it.</span>
                </>
              }
              description="Debate the matches that matter, vote on predictions before they close and share the analysis that holds up. Every sport, one room full of people who actually know the game."
            />

            <Reveal delay={0.15} className="mt-8">
              <Magnetic className="inline-flex">
                <Button as="a" href="#community" variant="primary" size="lg">
                  Join the Community
                  <Icon name="ArrowRight" size={18} weight="bold" />
                </Button>
              </Magnetic>
            </Reveal>

            <FloatingAvatars />
          </div>

          {/* (b) community cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {COMMUNITY.map((post, i) => (
              <CommunityCard key={post.title} post={post} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
