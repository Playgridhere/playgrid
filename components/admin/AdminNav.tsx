"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { apiSend } from "@/lib/admin-client";

const LINKS = [
  { href: "/admin", label: "Dashboard", icon: "GridFour", exact: true },
  { href: "/admin/blogs", label: "Blogs", icon: "ChartLineUp" },
  { href: "/admin/news", label: "Live desk", icon: "Broadcast" },
];

export function AdminNav({ name }: { name: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  async function logout() {
    try {
      await apiSend("/api/auth/logout", "POST");
    } catch {
      /* ignore */
    }
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex w-full shrink-0 flex-col gap-6 border-white/8 lg:h-screen lg:w-[248px] lg:border-r lg:p-6 lg:sticky lg:top-0">
      <div className="flex items-center justify-between lg:block">
        <Link href="/admin">
          <Logo />
        </Link>
        <span className="mt-1 hidden font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted lg:block">
          Control panel
        </span>
      </div>

      <nav className="flex gap-1.5 overflow-x-auto lg:flex-col lg:gap-1 lg:overflow-visible">
        {LINKS.map((l) => {
          const active = isActive(l.href, l.exact);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[14px] font-medium transition-colors ${
                active
                  ? "bg-white/[0.08] text-paper"
                  : "text-muted hover:bg-white/[0.04] hover:text-paper"
              }`}
            >
              <Icon name={l.icon} size={16} />
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto hidden flex-col gap-2 lg:flex">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-[13px] text-muted transition-colors hover:bg-white/[0.04] hover:text-paper"
        >
          <Icon name="ArrowUpRight" size={15} />
          View site
        </Link>
        <div className="rounded-xl border border-white/8 p-3">
          <p className="truncate text-[13px] font-medium text-paper">{name}</p>
          <button
            type="button"
            onClick={logout}
            className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-paper"
          >
            Sign out
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={logout}
        className="rounded-xl border border-white/10 px-3.5 py-2 text-[13px] text-muted lg:hidden"
      >
        Sign out
      </button>
    </aside>
  );
}
