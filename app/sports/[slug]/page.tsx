import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SPORTS, getSport } from "@/lib/sports";
import { SportPage } from "@/components/sections/SportPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return SPORTS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sport = getSport(slug);
  if (!sport) return {};
  return {
    title: sport.name,
    description: `${sport.name} on PlayGrid. ${sport.blurb}`,
    openGraph: {
      title: `${sport.name} · PlayGrid`,
      description: sport.tagline,
      images: [sport.image],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sport = getSport(slug);
  if (!sport) notFound();
  return <SportPage sport={sport} />;
}
