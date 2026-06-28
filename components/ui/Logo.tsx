import { cn } from "@/lib/utils";

export function Logo({
  className,
  showWord = true,
}: {
  className?: string;
  showWord?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative grid h-7 w-7 grid-cols-2 grid-rows-2 gap-[2.5px]">
        <span className="rounded-[3px] bg-paper" />
        <span className="rounded-[3px] bg-accent" />
        <span className="rounded-[3px] bg-white/25" />
        <span className="rounded-[3px] bg-paper" />
      </span>
      {showWord && (
        <span className="font-display text-[19px] font-bold tracking-tight text-paper">
          Play<span className="text-muted">Grid</span>
        </span>
      )}
    </span>
  );
}
