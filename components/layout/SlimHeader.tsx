import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";

export function SlimHeader({
  label,
  accent = "#2e8bff",
  backHref = "/blog",
  backLabel = "All stories",
  backIcon = "ChatsCircle",
}: {
  label?: string;
  accent?: string;
  backHref?: string;
  backLabel?: string;
  backIcon?: string;
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-3 flex h-14 max-w-[1100px] items-center justify-between px-5 sm:px-8">
        <div className="glass-strong flex w-full items-center justify-between rounded-full py-2 pl-5 pr-3">
          <Link href="/" aria-label="PlayGrid home">
            <Logo />
          </Link>
          {label && (
            <span className="hidden items-center gap-2 text-[13px] text-muted sm:flex">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
              {label}
            </span>
          )}
          <Button as="a" href={backHref} variant="secondary" size="sm">
            <Icon name={backIcon} size={15} />
            {backLabel}
          </Button>
        </div>
      </div>
    </header>
  );
}
