// Central content for all landing sections. Numbers are editorial / illustrative.

export const NAV_LINKS = [
  { label: "Sports", href: "#sports" },
  { label: "About", href: "#about" },
  { label: "Coverage", href: "#coverage" },
  { label: "Merch", href: "#merch" },
  { label: "Community", href: "#community" },
];

export const STATS = [
  { value: 50, suffix: "+", label: "Sports covered", sub: "From majors to emerging" },
  { value: 24, suffix: "/7", label: "Live updates", sub: "The desk never closes" },
  { value: 120, suffix: "K+", label: "Fans in the grid", sub: "And growing every day" },
  { value: 500, suffix: "+", label: "Stories a week", sub: "Analysis, not noise" },
];

// icon = Phosphor icon name resolved in the component.
export const CATEGORIES = [
  { title: "Breaking News", icon: "Broadcast", accent: "#FF3B3B", desc: "The moment it happens, with the context that matters." },
  { title: "Pre-Match Analysis", icon: "Strategy", accent: "#3D6DFF", desc: "Form, match-ups and the angles before the first whistle." },
  { title: "Post-Match Analysis", icon: "ChartLineUp", accent: "#19E37D", desc: "What actually decided it, beyond the final score." },
  { title: "Tactical Insights", icon: "Path", accent: "#FF9E1B", desc: "Systems, shapes and the chess behind the play." },
  { title: "Player Performance", icon: "Pulse", accent: "#C6F84D", desc: "Ratings and trends that track who is really delivering." },
  { title: "Transfer News", icon: "ArrowsLeftRight", accent: "#1FD8E6", desc: "The moves and the money, before they go official." },
  { title: "Race Strategy", icon: "Flag", accent: "#FFD12E", desc: "Pit windows, tyre deltas and the calls that win races." },
  { title: "Fan Polls", icon: "ChartBar", accent: "#FF4F87", desc: "Your verdict, weighed against the whole community." },
  { title: "Predictions", icon: "Crosshair", accent: "#14E0B4", desc: "Data-backed calls you can hold us to." },
  { title: "Community Debates", icon: "ChatsCircle", accent: "#5AA8FF", desc: "The takes, the threads and the arguments worth reading." },
];

export type MerchItem = {
  name: string;
  price: string;
  tag: string;
  accent: string;
  image?: string;
  graphic?: "poster" | "stickers";
};

export const MERCH: MerchItem[] = [
  { name: "Grid Hoodie", price: "$68", tag: "Hoodies", accent: "#FF3B3B", image: "/merch/hoodie.webp" },
  { name: "Apex Tee", price: "$32", tag: "T-Shirts", accent: "#19E37D", image: "/merch/tshirt.webp" },
  { name: "Matchday Jersey", price: "$74", tag: "Jerseys", accent: "#3D6DFF", image: "/merch/jersey.webp" },
  { name: "Pole Position Poster", price: "$24", tag: "Posters", accent: "#FFD12E", graphic: "poster" },
  { name: "Sticker Pack", price: "$12", tag: "Stickers", accent: "#FF4F87", graphic: "stickers" },
  { name: "Carbon Case", price: "$28", tag: "Phone Cases", accent: "#1FD8E6", image: "/merch/phonecase.webp" },
  { name: "Sideline Cap", price: "$34", tag: "Caps", accent: "#FF9E1B", image: "/merch/cap.webp" },
  { name: "Full-Time Mug", price: "$18", tag: "Mugs", accent: "#C6F84D", image: "/merch/mug.webp" },
];

export type CommunityPost = {
  slug: string;
  type: "thread" | "poll" | "take";
  sport: string;
  accent: string;
  title: string;
  meta: string;
  poll?: { option: string; pct: number }[];
};

export const COMMUNITY: CommunityPost[] = [
  {
    slug: "f1-two-stop-or-one-stop",
    type: "poll",
    sport: "Formula 1",
    accent: "#FF3B3B",
    title: "Two-stop or one-stop in the wet?",
    meta: "4,812 votes · closes in 2h",
    poll: [
      { option: "Two-stop, attack", pct: 63 },
      { option: "One-stop, track position", pct: 37 },
    ],
  },
  {
    slug: "football-inverted-full-back",
    type: "thread",
    sport: "Football",
    accent: "#19E37D",
    title: "The inverted full-back is breaking low blocks. Change my mind.",
    meta: "218 replies · 1.2K reactions",
  },
  {
    slug: "basketball-spacing-vs-star-power",
    type: "take",
    sport: "Basketball",
    accent: "#FF9E1B",
    title: "Spacing beats star power in a seven-game series.",
    meta: "Community take of the day",
  },
  {
    slug: "cricket-bowling-all-rounder",
    type: "thread",
    sport: "Cricket",
    accent: "#3D6DFF",
    title: "Is the bowling all-rounder the most undervalued pick in T20?",
    meta: "96 replies · trending",
  },
];

export const FEATURES = [
  { title: "Responsive", icon: "DeviceMobile", desc: "Pixel-tuned from a phone on the bus to a desk with three monitors." },
  { title: "Lightning Fast", icon: "Lightning", desc: "Optimized assets and instant navigation. The page keeps up with the sport." },
  { title: "Minimal UI", icon: "Minus", desc: "Signal over clutter. Every element earns its place on the grid." },
  { title: "Real-time Updates", icon: "Broadcast", desc: "Scores, news and threads that move the moment the action does." },
  { title: "Advanced Analytics", icon: "ChartLineUp", desc: "Numbers that explain the game, not just decorate it." },
  { title: "Cross-Sport Coverage", icon: "SquaresFour", desc: "One home for every sport you follow, and a few you're about to." },
  { title: "Interactive Discussions", icon: "ChatsCircle", desc: "Polls, predictions and debates with a community that knows its stuff." },
  { title: "Premium Merch", icon: "TShirt", desc: "Fan-made gear that looks as good as the coverage reads." },
];

export type Social = {
  name: string;
  icon: string;
  color: string;
  href: string;
};

export const SOCIALS: Social[] = [
  { name: "Instagram", icon: "InstagramLogo", color: "#E1306C", href: "#" },
  { name: "YouTube", icon: "YoutubeLogo", color: "#FF0033", href: "#" },
  { name: "X", icon: "XLogo", color: "#FFFFFF", href: "#" },
  { name: "Facebook", icon: "FacebookLogo", color: "#1877F2", href: "#" },
  { name: "Threads", icon: "ThreadsLogo", color: "#FFFFFF", href: "#" },
  { name: "Discord", icon: "DiscordLogo", color: "#5865F2", href: "#" },
  { name: "Reddit", icon: "RedditLogo", color: "#FF4500", href: "#" },
  { name: "Telegram", icon: "TelegramLogo", color: "#29A9EA", href: "#" },
  { name: "LinkedIn", icon: "LinkedinLogo", color: "#0A66C2", href: "#" },
  { name: "WhatsApp", icon: "WhatsappLogo", color: "#25D366", href: "#" },
];

export const FOOTER_LINKS = [
  {
    heading: "Sports",
    links: [
      { label: "Formula 1", href: "/sports/formula-1" },
      { label: "Football", href: "/sports/football" },
      { label: "Cricket", href: "/sports/cricket" },
      { label: "Basketball", href: "/sports/basketball" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "All Sports", href: "#sports" },
      { label: "Coverage", href: "#coverage" },
      { label: "Community", href: "#community" },
      { label: "Predictions", href: "#community" },
    ],
  },
  {
    heading: "Shop",
    links: [
      { label: "Fan Collection", href: "#merch" },
      { label: "Hoodies", href: "#merch" },
      { label: "Jerseys", href: "#merch" },
      { label: "Accessories", href: "#merch" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Contact", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
];
