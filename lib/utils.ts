import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { imageBlur } from "@/lib/image-blur";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Returns next/image blur props if a generated placeholder exists for the path. */
export function blurProps(src: string) {
  const blurDataURL = imageBlur[src];
  return blurDataURL
    ? ({ placeholder: "blur", blurDataURL } as const)
    : ({ placeholder: "empty" } as const);
}

/** Convert "#2e8bff" -> "46, 139, 255" for rgba() composition. */
export function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  const n = parseInt(
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h,
    16
  );
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}
