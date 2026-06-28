import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 active:scale-[0.98] disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-paper text-ink hover:shadow-[0_10px_40px_-8px_rgba(248,248,248,0.35)]",
  secondary: "glass text-paper hover:bg-white/[0.07]",
  ghost: "text-muted hover:text-paper hover:bg-white/[0.04]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-12 px-6 text-[15px]",
  lg: "h-[54px] px-7 text-[15px]",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({
  as = "a",
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: {
  as?: "a" | "button";
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
} & React.AnchorHTMLAttributes<HTMLAnchorElement> &
  React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = buttonClasses(variant, size, className);
  if (as === "button") {
    return (
      <button className={cls} {...props}>
        {children}
      </button>
    );
  }
  return (
    <a className={cls} {...props}>
      {children}
    </a>
  );
}
