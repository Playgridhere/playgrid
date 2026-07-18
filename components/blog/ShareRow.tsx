"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function ShareRow({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  const path = `/blog/${slug}`;

  async function copy() {
    try {
      const url =
        typeof window !== "undefined" ? window.location.href : path;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }

  const encoded = encodeURIComponent(title);
  const xHref = `https://twitter.com/intent/tweet?text=${encoded}`;

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        Share
      </span>
      <a
        href={xHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-paper transition-colors hover:bg-white/5"
      >
        <Icon name="XLogo" size={15} />
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-[13px] font-medium text-paper transition-colors hover:bg-white/5"
      >
        <Icon name={copied ? "Eye" : "ArrowUpRight"} size={14} />
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
