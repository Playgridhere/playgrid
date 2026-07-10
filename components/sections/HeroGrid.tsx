"use client";

import { motion, useReducedMotion } from "motion/react";
import { SportGlyph } from "@/components/ui/SportGlyph";
import type { ReactNode } from "react";
import type { GlyphKey } from "@/lib/sports";

/**
 * Hero visual — a "living grid" of live sport moments. Reinforces the product
 * (every sport, live) and the "One Grid" name far better than a stock render.
 * Tiles float on a gentle stagger; reduced motion holds them still.
 */

function Glyph({ glyph, accent }: { glyph: GlyphKey; accent: string }) {
  return (
    <span
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10"
      style={{ color: accent, background: `${accent}1a` }}
    >
      <SportGlyph glyph={glyph} size={18} />
    </span>
  );
}

function Tile({
  className,
  accent,
  delay,
  float,
  children,
  reduce,
}: {
  className: string;
  accent: string;
  delay: number;
  float: number;
  children: ReactNode;
  reduce: boolean | null;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, float, 0] }}
        transition={
          reduce
            ? undefined
            : { duration: 6 + Math.abs(float) * 0.15, repeat: Infinity, ease: "easeInOut", delay }
        }
        className="glass relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-4"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{ background: `radial-gradient(150px circle at 85% 0%, ${accent}22, transparent 62%)` }}
        />
        <div className="relative flex h-full flex-col justify-between">{children}</div>
      </motion.div>
    </motion.div>
  );
}

function LiveDot({ color }: { color: string }) {
  return (
    <span
      className="live-dot h-1.5 w-1.5 rounded-full"
      style={{ background: color, boxShadow: `0 0 8px ${color}` }}
    />
  );
}

export function HeroGrid() {
  const reduce = useReducedMotion();

  return (
    <div className="grid h-[500px] grid-cols-3 grid-rows-3 gap-3 xl:h-[560px]">
      {/* F1 — live */}
      <Tile className="col-span-1" accent="#FF3B3B" delay={0.1} float={-9} reduce={reduce}>
        <div className="flex items-start justify-between">
          <Glyph glyph="f1" accent="#FF3B3B" />
          <LiveDot color="#FF3B3B" />
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Lap 42 / 58</p>
          <p className="font-display text-[15px] font-semibold text-paper">Formula 1</p>
        </div>
      </Tile>

      {/* Football — wide match card */}
      <Tile className="col-span-2" accent="#19E37D" delay={0.16} float={-6} reduce={reduce}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2">
            <Glyph glyph="football" accent="#19E37D" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Premier League
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#19E37D]">
            <LiveDot color="#19E37D" />
            78&apos;
          </span>
        </div>
        <div className="flex items-end justify-between">
          <span className="font-display text-[15px] font-semibold text-paper">ARS · CHE</span>
          <span className="font-display text-[26px] font-bold tabular-nums text-paper">2–1</span>
        </div>
      </Tile>

      {/* Live poll — wide */}
      <Tile className="col-span-2" accent="#2e8bff" delay={0.22} float={-8} reduce={reduce}>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7db4ff]">
            Live poll
          </span>
          <span className="font-mono text-[10px] text-muted">4.8K votes</span>
        </div>
        <div>
          <p className="font-display text-[13.5px] font-semibold leading-snug text-paper">
            Two-stop or one-stop in the wet?
          </p>
          <div className="mt-2.5 flex flex-col gap-1.5">
            {[
              { pct: 63, on: true },
              { pct: 37, on: false },
            ].map((row, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: row.on ? "#2e8bff" : "#4a4a52",
                      boxShadow: row.on ? "0 0 12px #2e8bff80" : "none",
                    }}
                    initial={reduce ? { width: `${row.pct}%` } : { width: 0 }}
                    animate={{ width: `${row.pct}%` }}
                    transition={{ duration: 0.9, delay: 0.5 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-[11px] text-muted">{row.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </Tile>

      {/* Basketball */}
      <Tile className="col-span-1" accent="#FF9E1B" delay={0.28} float={-10} reduce={reduce}>
        <div className="flex items-start justify-between">
          <Glyph glyph="basketball" accent="#FF9E1B" />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF9E1B]">Q4</span>
        </div>
        <div>
          <p className="font-display text-[15px] font-semibold text-paper">98–95</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">LAL · BOS</p>
        </div>
      </Tile>

      {/* Fans counter */}
      <Tile className="col-span-1" accent="#2e8bff" delay={0.34} float={-7} reduce={reduce}>
        <div className="flex items-start justify-between">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5">
            <LiveDot color="#19E37D" />
          </span>
        </div>
        <div>
          <p className="font-display text-[22px] font-bold leading-none text-paper">120K+</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Fans live</p>
        </div>
      </Tile>

      {/* Cricket — wide */}
      <Tile className="col-span-2" accent="#3D6DFF" delay={0.4} float={-6} reduce={reduce}>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2">
            <Glyph glyph="cricket" accent="#3D6DFF" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              T20 · 16.2 ov
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#7da0ff]">
            <LiveDot color="#3D6DFF" />
            Live
          </span>
        </div>
        <div className="flex items-end justify-between">
          <span className="font-display text-[15px] font-semibold text-paper">India</span>
          <span className="font-display text-[24px] font-bold tabular-nums text-paper">
            182<span className="text-[16px] text-muted">/4</span>
          </span>
        </div>
      </Tile>
    </div>
  );
}
