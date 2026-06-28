import type { GlyphKey } from "@/lib/sports";

// Minimal, consistent line glyphs (24px grid, 1.6 stroke, currentColor) — one
// cohesive custom set reads more premium than mixing emoji across platforms.
const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const paths: Record<GlyphKey, React.ReactNode> = {
  football: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.2l3.6 2.6-1.4 4.3h-4.4L8.4 9.8 12 7.2z" />
      <path d="M12 4v3.2M5.2 9.6l3.2.2M18.8 9.6l-3.2.2M8 18.4l1.8-3.9M16 18.4l-1.8-3.9" />
    </>
  ),
  basketball: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M3.6 12h16.8M12 3.6v16.8" />
      <path d="M5.4 6.2C8 8.6 8 15.4 5.4 17.8M18.6 6.2C16 8.6 16 15.4 18.6 17.8" />
    </>
  ),
  tennis: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M6.3 5.6C9.4 8 9.4 16 6.3 18.4M17.7 5.6C14.6 8 14.6 16 17.7 18.4" />
    </>
  ),
  baseball: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M7.4 5.2C8.9 8 8.9 16 7.4 18.8M16.6 5.2C15.1 8 15.1 16 16.6 18.8" />
      <path d="M6 8.5l1.4.8M6 15.5l1.4-.8M18 8.5l-1.4.8M18 15.5l-1.4-.8" />
    </>
  ),
  volleyball: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 12c-2.6-2-5.6-2.4-8.2-1.6M12 12c.6-3.2 2.6-5.6 5.2-7.1M12 12c2.2 2.4 3 5.4 2.6 8.2" />
    </>
  ),
  cricket: (
    <>
      <path d="M14.5 4.2l3.4 3.4-8.2 8.2-3.4-3.4 8.2-8.2z" />
      <path d="M6.3 12.4l-2 2 3.4 3.4 2-2" />
      <circle cx="8" cy="18.2" r="1.7" />
    </>
  ),
  badminton: (
    <>
      <path d="M14.5 4.5l5 5-2 2-5-5 2-2z" />
      <path d="M12.5 6.5l-7.2 7.2c-1.2 1.2-1.2 3.2 0 4.4 1.2 1.2 3.2 1.2 4.4 0l7.2-7.2" />
      <path d="M7 12l5 5M9.6 9.4l5 5" />
    </>
  ),
  hockey: (
    <>
      <path d="M5 5l2 11.5h3" />
      <path d="M7 16.5h6.5" />
      <ellipse cx="17" cy="17.4" rx="2.6" ry="1.2" />
    </>
  ),
  flag: (
    <>
      <path d="M6 4v16" />
      <path d="M6 5h12v9H6z" />
      <path d="M6 5h4v3h4v3h-4v3H6M10 5v3h4M14 8v3" opacity="0.55" />
    </>
  ),
  f1: (
    <>
      <path d="M3 13.5h3l2-2.5h4l2 2.5h5" />
      <path d="M6 13.5l1-2h7l1.5 2" />
      <circle cx="7.5" cy="15.2" r="1.9" />
      <circle cx="16.5" cy="15.2" r="1.9" />
      <path d="M14 11l1 1.8" />
    </>
  ),
  "open-wheel": (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="2.4" />
      <path d="M12 4.5v3.1M12 16.4v3.1M4.5 12h3.1M16.4 12h3.1M6.8 6.8l2.2 2.2M15 15l2.2 2.2M17.2 6.8L15 9M9 15l-2.2 2.2" />
    </>
  ),
};

export function SportGlyph({
  glyph,
  size = 24,
  className,
}: {
  glyph: GlyphKey;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      {...S}
    >
      {paths[glyph]}
    </svg>
  );
}
