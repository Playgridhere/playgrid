"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { NAV_LINKS } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex h-[68px] max-w-[1340px] items-center justify-between px-5 transition-all duration-300 sm:px-8",
          scrolled && "mt-2"
        )}
      >
        <div
          className={cn(
            "flex w-full items-center justify-between rounded-full px-3 transition-all duration-300",
            scrolled ? "glass-strong py-2 pl-5 pr-3" : "py-2"
          )}
        >
          <Link href="/" aria-label="PlayGrid home" className="shrink-0">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-[14px] text-muted transition-colors hover:bg-white/[0.04] hover:text-paper"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button as="a" href="#community" variant="ghost" size="sm">
              Join
            </Button>
            <Button as="a" href="#sports" variant="primary" size="sm">
              Explore
              <Icon name="ArrowUpRight" size={16} weight="bold" />
            </Button>
          </div>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-full text-paper md:hidden"
          >
            <Icon name="List" size={22} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="glass-strong fixed inset-0 z-50 flex flex-col p-6 md:hidden"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full text-paper"
              >
                <Icon name="X" size={22} />
              </button>
            </div>
            <nav className="mt-12 flex flex-col gap-1">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.05 }}
                  className="border-b border-white/5 py-4 font-display text-3xl font-semibold text-paper"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3">
              <Button as="a" href="#sports" variant="primary" size="lg" onClick={() => setOpen(false)}>
                Explore PlayGrid
              </Button>
              <Button as="a" href="#community" variant="secondary" size="lg" onClick={() => setOpen(false)}>
                Join the Community
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
