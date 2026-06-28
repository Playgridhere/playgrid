import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { FOOTER_LINKS, SOCIALS } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-ink">
      <div className="accent-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1340px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="flex flex-col gap-5">
            <Logo className="h-9 self-start" />
            <p className="max-w-[34ch] text-[15px] leading-relaxed text-muted">
              Every sport. Every moment. One grid. Intelligent coverage and a
              community for fans who want more than the final score.
            </p>
            <div className="flex flex-wrap gap-2">
              {SOCIALS.slice(0, 6).map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/8 text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:text-paper"
                >
                  <Icon name={s.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_LINKS.map((col) => (
              <div key={col.heading} className="flex flex-col gap-3.5">
                <h3 className="text-[13px] font-semibold uppercase tracking-wider text-paper/80">
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-[14px] text-muted transition-colors hover:text-paper"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-7 sm:flex-row sm:items-center">
          <p className="text-[13px] text-muted">
            © {new Date().getFullYear()} PlayGrid. A digital sports ecosystem.
          </p>
          <div className="flex items-center gap-6 text-[13px] text-muted">
            <a href="#" className="transition-colors hover:text-paper">Privacy</a>
            <a href="#" className="transition-colors hover:text-paper">Terms</a>
            <a href="#" className="transition-colors hover:text-paper">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
