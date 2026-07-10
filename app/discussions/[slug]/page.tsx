import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { COMMUNITY } from "@/lib/content";
import { getDiscussion } from "@/lib/discussions";
import { DiscussionPage } from "@/components/sections/DiscussionPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return COMMUNITY.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = getDiscussion(slug);
  if (!d) return {};
  return {
    title: d.question,
    description: `${d.sport} discussion on PlayGrid. ${d.intro}`,
    openGraph: {
      title: `${d.question} · PlayGrid`,
      description: d.intro,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const discussion = getDiscussion(slug);
  if (!discussion) notFound();
  return <DiscussionPage discussion={discussion} />;
}
