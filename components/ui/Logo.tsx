import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * PlayGrid brand logo. `lockup` = PG hexagon mark + PLAY GRID wordmark (default);
 * `mark` = the hexagon monogram alone. White, transparent — sits clean on dark.
 */
export function Logo({
  className,
  variant = "lockup",
  priority = false,
}: {
  className?: string;
  variant?: "lockup" | "mark";
  priority?: boolean;
}) {
  if (variant === "mark") {
    return (
      <Image
        src="/brand/playgrid-mark.png"
        alt="PlayGrid"
        width={512}
        height={593}
        priority={priority}
        sizes="48px"
        className={cn("h-8 w-auto", className)}
      />
    );
  }
  return (
    <Image
      src="/brand/playgrid-lockup.png"
      alt="PlayGrid"
      width={1600}
      height={983}
      priority={priority}
      sizes="220px"
      className={cn("h-8 w-auto", className)}
    />
  );
}
