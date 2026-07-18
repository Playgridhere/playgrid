import type { NewsCategory } from "@/lib/models";

export const CATEGORY_META: Record<
  NewsCategory,
  { label: string; color: string }
> = {
  breaking: { label: "Breaking", color: "#FF3B3B" },
  transfer: { label: "Transfer", color: "#1FD8E6" },
  result: { label: "Result", color: "#19E37D" },
  injury: { label: "Injury", color: "#FF9E1B" },
  preview: { label: "Preview", color: "#5AA8FF" },
};

export const CATEGORY_ORDER: NewsCategory[] = [
  "breaking",
  "transfer",
  "result",
  "injury",
  "preview",
];
