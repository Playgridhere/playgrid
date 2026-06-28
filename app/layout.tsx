import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { CursorGlow } from "@/components/fx/CursorGlow";

const space = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://playgrid.example"),
  title: {
    default: "PlayGrid — Every Sport. Every Moment. One Grid.",
    template: "%s · PlayGrid",
  },
  description:
    "PlayGrid is a digital sports ecosystem: breaking news, tactical analysis, race insights, fan debates and a fan-made merch collection across every sport you follow.",
  keywords: [
    "sports media",
    "Formula 1",
    "football",
    "cricket",
    "basketball",
    "tennis",
    "NASCAR",
    "IndyCar",
    "match analysis",
    "race strategy",
  ],
  openGraph: {
    title: "PlayGrid — Every Sport. Every Moment. One Grid.",
    description:
      "Breaking news, match analysis, race insights and fan discussions across every sport. One community.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${space.variable} ${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>
        <CursorGlow />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
