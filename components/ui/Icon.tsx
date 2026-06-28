"use client";

import type { ComponentType } from "react";
import type { IconProps as LumoraIconProps } from "@/components/icons/lib/icon";

// Lumora UI animated icons (https://lumoraui.dimssu.com/icons)
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { CloseIcon } from "@/components/icons/close";
import { GridIcon } from "@/components/icons/grid";
import { PlusIcon } from "@/components/icons/plus";
import { MenuIcon } from "@/components/icons/menu";
import { EyeIcon } from "@/components/icons/eye";
import { ChartLineIcon } from "@/components/icons/chart-line";
import { ChartBarIcon } from "@/components/icons/chart-bar";
import { FlagIcon } from "@/components/icons/flag";
import { ZapIcon } from "@/components/icons/zap";
import { PhoneIcon } from "@/components/icons/phone";
import { BellIcon } from "@/components/icons/bell";
import { CompassIcon } from "@/components/icons/compass";
import { GitBranchIcon } from "@/components/icons/git-branch";
import { HeartIcon } from "@/components/icons/heart";
import { RefreshIcon } from "@/components/icons/refresh";
import { SparkleIcon } from "@/components/icons/sparkle";
import { UsersIcon } from "@/components/icons/users";
import { SlidersIcon } from "@/components/icons/sliders";
import { TagIcon } from "@/components/icons/tag";
import { InstagramIcon } from "@/components/icons/instagram";
import { YoutubeIcon } from "@/components/icons/youtube";
import { XIcon } from "@/components/icons/x";
import { FacebookIcon } from "@/components/icons/facebook";
import { DiscordIcon } from "@/components/icons/discord";
import { LinkedinIcon } from "@/components/icons/linkedin";

// Phosphor fallback ONLY for the 4 brand marks Lumora UI does not ship.
import {
  ThreadsLogo,
  RedditLogo,
  TelegramLogo,
  WhatsappLogo,
  type IconWeight,
} from "@phosphor-icons/react";

type Animate = "hover" | "mount" | "loop" | "none";

/**
 * Project icon names → Lumora UI components. Names that have no exact Lumora
 * icon are mapped to the closest available glyph (see the gap list in the
 * project notes); the 4 brand logos with no Lumora equivalent fall back to
 * Phosphor below.
 */
const LUMORA: Record<string, ComponentType<LumoraIconProps>> = {
  // direct matches
  ArrowRight: ArrowRightIcon,
  ArrowUpRight: ArrowUpRightIcon,
  X: CloseIcon,
  GridFour: GridIcon,
  SquaresFour: GridIcon,
  Plus: PlusIcon,
  List: MenuIcon,
  Eye: EyeIcon,
  ChartLineUp: ChartLineIcon,
  ChartBar: ChartBarIcon,
  Flag: FlagIcon,
  Lightning: ZapIcon,
  DeviceMobile: PhoneIcon,
  InstagramLogo: InstagramIcon,
  YoutubeLogo: YoutubeIcon,
  XLogo: XIcon,
  FacebookLogo: FacebookIcon,
  DiscordLogo: DiscordIcon,
  LinkedinLogo: LinkedinIcon,
  // closest substitutes (no exact Lumora icon)
  Broadcast: BellIcon, // no broadcast/rss icon
  Strategy: CompassIcon, // no strategy icon
  Path: GitBranchIcon, // no path/route icon
  Pulse: HeartIcon, // no pulse/activity icon
  ArrowsLeftRight: RefreshIcon, // no swap/transfer icon
  Crosshair: SparkleIcon, // no crosshair/target icon
  ChatsCircle: UsersIcon, // no chat-bubble icon
  Minus: SlidersIcon, // no minus icon
  TShirt: TagIcon, // no apparel/shirt icon
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const PHOSPHOR: Record<string, ComponentType<any>> = {
  ThreadsLogo,
  RedditLogo,
  TelegramLogo,
  WhatsappLogo,
};

export function Icon({
  name,
  size = 20,
  className,
  weight,
  animate,
  label,
}: {
  name: string;
  size?: number;
  className?: string;
  /** Accepted for compatibility; only used by the Phosphor brand-logo fallback. */
  weight?: IconWeight;
  animate?: Animate;
  label?: string;
}) {
  const L = LUMORA[name];
  if (L) {
    return <L size={size} className={className} animate={animate} label={label} />;
  }
  const P = PHOSPHOR[name];
  if (P) {
    return <P size={size} className={className} weight={weight} aria-hidden={!label} aria-label={label} />;
  }
  return <GridIcon size={size} className={className} />;
}
