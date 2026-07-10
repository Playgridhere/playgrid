"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  POINTS,
  rankFor,
  type Argument,
  type Discussion,
  type Stance,
} from "@/lib/discussions";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { blurProps } from "@/lib/utils";

const STANCE_META: Record<Stance, { label: string; color: string }> = {
  for: { label: "For", color: "#19E37D" },
  against: { label: "Against", color: "#FF5C7A" },
  neutral: { label: "Neutral", color: "#a0a0a8" },
};

function StanceTag({ stance }: { stance: Stance }) {
  const m = STANCE_META[stance];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.14em]"
      style={{ color: m.color, background: `${m.color}1a` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: m.color }} />
      {m.label}
    </span>
  );
}

function ArgumentCard({
  arg,
  upvoted,
  onUpvote,
}: {
  arg: Argument;
  upvoted: boolean;
  onUpvote: () => void;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      layout
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="glass relative flex flex-col gap-3 rounded-[20px] p-5"
    >
      <div className="flex items-center gap-3">
        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/10">
          <Image src={arg.avatar} alt="" fill sizes="40px" className="object-cover" {...blurProps(arg.avatar)} />
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate font-display text-[15px] font-semibold text-paper">
              {arg.author}
            </span>
            <span className="hidden items-center gap-1 rounded-full bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted sm:inline-flex">
              {arg.badge}
            </span>
          </div>
          <span className="font-mono text-[11.5px] text-muted">
            {arg.reputation.toLocaleString()} rep · {arg.time}
          </span>
        </div>
        <span className="ml-auto">
          <StanceTag stance={arg.stance} />
        </span>
      </div>

      <p className="text-[15px] leading-relaxed text-paper/90 text-pretty">{arg.body}</p>

      <div className="flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={onUpvote}
          aria-pressed={upvoted}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors ${
            upvoted
              ? "border-transparent bg-[var(--sport)] text-ink"
              : "border-white/10 text-paper hover:bg-white/5"
          }`}
        >
          <Icon name="ArrowUpRight" size={14} weight="bold" />
          {(arg.upvotes + (upvoted ? 1 : 0)).toLocaleString()}
        </button>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          {upvoted ? `+${POINTS.upvote} earned` : "Upvote to agree"}
        </span>
      </div>
    </motion.article>
  );
}

export function DiscussionPage({ discussion }: { discussion: Discussion }) {
  const reduce = useReducedMotion();
  const a = discussion.accent;

  const [points, setPoints] = useState(0);
  const [voted, setVoted] = useState<number | null>(null);
  const [upvotes, setUpvotes] = useState<Record<string, boolean>>({});
  const [args, setArgs] = useState<Argument[]>(discussion.arguments);
  const [filter, setFilter] = useState<"all" | "for" | "against">("all");
  const [draft, setDraft] = useState("");
  const [draftStance, setDraftStance] = useState<Stance>("for");
  const [postCount, setPostCount] = useState(0);

  const { current, next } = rankFor(points);
  const progressPct = next
    ? Math.min(100, Math.round(((points - current.min) / (next.min - current.min)) * 100))
    : 100;

  const shown = useMemo(
    () => (filter === "all" ? args : args.filter((x) => x.stance === filter)),
    [args, filter]
  );

  function castVote(i: number) {
    if (voted !== null) {
      setVoted(i);
      return;
    }
    setVoted(i);
    setPoints((p) => p + POINTS.vote);
  }

  function toggleUpvote(id: string) {
    setUpvotes((prev) => {
      const on = !prev[id];
      setPoints((p) => p + (on ? POINTS.upvote : -POINTS.upvote));
      return { ...prev, [id]: on };
    });
  }

  function postArgument() {
    const body = draft.trim();
    if (body.length < 2) return;
    const id = `you-${postCount}`;
    const newArg: Argument = {
      id,
      author: "You",
      avatar: "/avatars/6.webp",
      reputation: points + POINTS.argument,
      badge: current.name,
      stance: draftStance,
      body,
      upvotes: 0,
      time: "now",
    };
    setArgs((prev) => [newArg, ...prev]);
    setPoints((p) => p + POINTS.argument);
    setPostCount((c) => c + 1);
    setDraft("");
  }

  const totalVotes = discussion.poll ? 4812 + (voted !== null ? 1 : 0) : 0;

  return (
    <div style={{ ["--sport" as string]: a }}>
      {/* slim header */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-3 flex h-14 max-w-[1100px] items-center justify-between px-5 sm:px-8">
          <div className="glass-strong flex w-full items-center justify-between rounded-full py-2 pl-5 pr-3">
            <Link href="/" aria-label="PlayGrid home">
              <Logo />
            </Link>
            <span className="hidden items-center gap-2 text-[13px] text-muted sm:flex">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: a }} />
              {discussion.sport} · Discussion
            </span>
            <Button as="a" href="/#community" variant="secondary" size="sm">
              <Icon name="ChatsCircle" size={15} />
              All discussions
            </Button>
          </div>
        </div>
      </header>

      {/* hero */}
      <section className="relative overflow-hidden pb-10 pt-32 sm:pt-36">
        <div className="accent-grid pointer-events-none absolute inset-0 opacity-40" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(60% 55% at 20% 0%, ${a}1f, transparent 60%)` }}
        />
        <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8">
          <Link
            href="/#community"
            className="inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-paper"
          >
            <span className="rotate-180">
              <Icon name="ArrowRight" size={14} />
            </span>
            Back to community
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em]"
              style={{ color: a, background: `${a}1a` }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: a }} />
              {discussion.sport}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12.5px] text-muted">
              <Icon name="ChatsCircle" size={14} />
              {discussion.participants.toLocaleString()} in the debate
            </span>
          </div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="display mt-5 max-w-[20ch] text-[clamp(2.1rem,5.5vw,3.6rem)] text-paper"
          >
            {discussion.question}
          </motion.h1>
          <p className="mt-5 max-w-[62ch] text-pretty text-[16.5px] leading-relaxed text-muted">
            {discussion.intro}
          </p>
        </div>
      </section>

      {/* body */}
      <section className="relative pb-24">
        <div className="mx-auto grid max-w-[1100px] gap-10 px-5 sm:px-8 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
          {/* left: debate */}
          <div className="flex flex-col gap-6">
            {/* poll */}
            {discussion.poll && (
              <div className="glass relative overflow-hidden rounded-[22px] p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-[17px] font-semibold text-paper">Cast your vote</h2>
                  <span className="font-mono text-[11.5px] text-muted">
                    {totalVotes.toLocaleString()} votes
                  </span>
                </div>
                <div className="mt-5 flex flex-col gap-3">
                  {discussion.poll.map((row, i) => {
                    const isVoted = voted === i;
                    return (
                      <button
                        key={row.option}
                        type="button"
                        onClick={() => castVote(i)}
                        className="group relative w-full overflow-hidden rounded-xl border p-3.5 text-left transition-colors"
                        style={{
                          borderColor: isVoted ? a : "rgba(255,255,255,0.1)",
                          background: isVoted ? `${a}12` : "transparent",
                        }}
                      >
                        <span
                          className="absolute inset-y-0 left-0 -z-0 rounded-xl opacity-30"
                          style={{ width: `${row.pct}%`, background: a }}
                        />
                        <span className="relative flex items-center justify-between">
                          <span className="flex items-center gap-2.5 text-[14.5px] text-paper">
                            <span
                              className="flex h-4 w-4 items-center justify-center rounded-full border"
                              style={{ borderColor: isVoted ? a : "rgba(255,255,255,0.3)" }}
                            >
                              {isVoted && (
                                <span className="h-2 w-2 rounded-full" style={{ background: a }} />
                              )}
                            </span>
                            {row.option}
                          </span>
                          <span className="font-mono text-[13px] text-paper">{row.pct}%</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {voted !== null ? (
                    <span style={{ color: a }}>Vote counted · +{POINTS.vote} points</span>
                  ) : (
                    `Vote to earn +${POINTS.vote} points`
                  )}
                </p>
              </div>
            )}

            {/* filter tabs */}
            <div className="flex items-center gap-2">
              <h2 className="mr-auto font-display text-[19px] font-semibold text-paper">
                The debate <span className="text-muted">· {args.length}</span>
              </h2>
              {(["all", "for", "against"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-3 py-1.5 text-[13px] font-medium capitalize transition-colors ${
                    filter === f ? "bg-paper text-ink" : "text-muted hover:bg-white/5 hover:text-paper"
                  }`}
                >
                  {f === "for"
                    ? discussion.sides.for
                    : f === "against"
                      ? discussion.sides.against
                      : "All"}
                </button>
              ))}
            </div>

            {/* composer */}
            <div className="glass-strong rounded-[22px] p-5">
              <label htmlFor="argument" className="font-display text-[15px] font-semibold text-paper">
                Add your argument
              </label>
              <p className="mt-1 text-[13px] text-muted">
                Make your case — a posted argument earns you +{POINTS.argument} reputation.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {(["for", "against"] as const).map((s) => {
                  const m = STANCE_META[s];
                  const active = draftStance === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setDraftStance(s)}
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors"
                      style={{
                        borderColor: active ? m.color : "rgba(255,255,255,0.12)",
                        background: active ? `${m.color}1a` : "transparent",
                        color: active ? m.color : "#a0a0a8",
                      }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: m.color }} />
                      {s === "for" ? discussion.sides.for : discussion.sides.against}
                    </button>
                  );
                })}
              </div>
              <textarea
                id="argument"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={3}
                placeholder="Bring evidence, not just vibes…"
                className="mt-3 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-[15px] text-paper placeholder:text-muted/70 focus:border-[var(--sport)] focus:outline-none"
              />
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Debate respectfully
                </span>
                <Button
                  as="button"
                  variant="primary"
                  size="sm"
                  onClick={postArgument}
                  disabled={draft.trim().length < 2}
                  className="!bg-[var(--sport)] !text-ink disabled:opacity-40"
                >
                  Post argument
                  <Icon name="ArrowRight" size={15} weight="bold" />
                </Button>
              </div>
            </div>

            {/* arguments */}
            <div className="flex flex-col gap-3.5">
              <AnimatePresence initial={false}>
                {shown.map((arg) => (
                  <ArgumentCard
                    key={arg.id}
                    arg={arg}
                    upvoted={!!upvotes[arg.id]}
                    onUpvote={() => toggleUpvote(arg.id)}
                  />
                ))}
              </AnimatePresence>
              {shown.length === 0 && (
                <p className="rounded-[20px] border border-dashed border-white/10 p-8 text-center text-[14px] text-muted">
                  No arguments on this side yet. Be the first.
                </p>
              )}
            </div>
          </div>

          {/* right: reputation + leaderboard */}
          <aside className="flex flex-col gap-5 lg:sticky lg:top-24 lg:h-fit">
            {/* reputation */}
            <div className="glass relative overflow-hidden rounded-[22px] p-6">
              <div
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{ background: `radial-gradient(320px circle at 90% 0%, ${a}18, transparent 60%)` }}
              />
              <div className="relative">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Your reputation
                </p>
                <div className="mt-2 flex items-end gap-2">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={points}
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="font-display text-4xl font-bold text-paper"
                    >
                      {points.toLocaleString()}
                    </motion.span>
                  </AnimatePresence>
                  <span className="mb-1 text-[13px] text-muted">pts</span>
                  <span
                    className="mb-1 ml-auto rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em]"
                    style={{ color: a, background: `${a}1a` }}
                  >
                    {current.name}
                  </span>
                </div>

                {/* progress to next rank */}
                <div className="mt-4">
                  <div className="h-2 overflow-hidden rounded-full bg-white/8">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: a, boxShadow: `0 0 16px ${a}80` }}
                      initial={false}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                  <p className="mt-2 text-[12.5px] text-muted">
                    {next
                      ? `${next.min - points} pts to ${next.name}`
                      : "Top rank reached — you're a Legend."}
                  </p>
                </div>

                {/* how to earn */}
                <ul className="mt-5 flex flex-col gap-2 border-t border-white/8 pt-4 text-[13px] text-muted">
                  {[
                    { icon: "ChartBar", label: "Cast a vote", pts: POINTS.vote },
                    { icon: "ChatsCircle", label: "Post an argument", pts: POINTS.argument },
                    { icon: "ArrowUpRight", label: "Upvote a good take", pts: POINTS.upvote },
                  ].map((row) => (
                    <li key={row.label} className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/5 text-paper">
                        <Icon name={row.icon} size={13} />
                      </span>
                      {row.label}
                      <span className="ml-auto font-mono text-[12px]" style={{ color: a }}>
                        +{row.pts}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* leaderboard */}
            <div className="glass rounded-[22px] p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-[15px] font-semibold text-paper">Top contributors</h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">This thread</span>
              </div>
              <ol className="mt-4 flex flex-col gap-3">
                {discussion.leaders.map((l, i) => (
                  <li key={l.name} className="flex items-center gap-3">
                    <span className="w-4 text-center font-mono text-[13px] text-muted">{i + 1}</span>
                    <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/10">
                      <Image src={l.avatar} alt="" fill sizes="36px" className="object-cover" {...blurProps(l.avatar)} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-medium text-paper">{l.name}</p>
                      <p className="font-mono text-[11px] text-muted">{l.badge}</p>
                    </div>
                    <span className="ml-auto font-mono text-[13px] text-paper">
                      {l.points.toLocaleString()}
                    </span>
                  </li>
                ))}
                {/* the current fan */}
                <li
                  className="flex items-center gap-3 rounded-xl border px-3 py-2"
                  style={{ borderColor: `${a}40`, background: `${a}0d` }}
                >
                  <span className="flex w-4 justify-center" style={{ color: a }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: a, boxShadow: `0 0 8px ${a}` }} />
                  </span>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-[13px] font-bold text-ink"
                    style={{ background: a }}
                  >
                    You
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-medium text-paper">You</p>
                    <p className="font-mono text-[11px] text-muted">{current.name}</p>
                  </div>
                  <span className="ml-auto font-mono text-[13px] text-paper">
                    {points.toLocaleString()}
                  </span>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  );
}
