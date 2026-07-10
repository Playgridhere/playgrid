// Debate content, reputation model and leaderboards for the per-poll
// "Join Discussion" pages. Numbers are editorial / illustrative.

import { COMMUNITY, type CommunityPost } from "@/lib/content";

export type Stance = "for" | "against" | "neutral";

export type Argument = {
  id: string;
  author: string;
  avatar: string;
  reputation: number;
  badge: string;
  stance: Stance;
  body: string;
  upvotes: number;
  time: string;
};

export type Leader = {
  name: string;
  avatar: string;
  points: number;
  badge: string;
};

export type Discussion = {
  slug: string;
  sport: string;
  accent: string;
  type: CommunityPost["type"];
  question: string;
  intro: string;
  meta: string;
  participants: number;
  poll?: { option: string; pct: number }[];
  /** Labels for the two sides of the debate. */
  sides: { for: string; against: string };
  arguments: Argument[];
  leaders: Leader[];
};

/**
 * Reputation model. Points are awarded client-side as a fan participates so the
 * mechanic is tangible on the page; a real backend would persist these.
 */
export const POINTS = {
  vote: 5,
  argument: 15,
  upvote: 2,
} as const;

// Rank ladder — reputation earned unlocks the next badge.
export const RANKS = [
  { name: "Rookie", min: 0 },
  { name: "Regular", min: 50 },
  { name: "Analyst", min: 150 },
  { name: "Strategist", min: 350 },
  { name: "Legend", min: 750 },
] as const;

export function rankFor(points: number) {
  let current: (typeof RANKS)[number] = RANKS[0];
  let next: (typeof RANKS)[number] | null = null;
  for (let i = 0; i < RANKS.length; i++) {
    if (points >= RANKS[i].min) {
      current = RANKS[i];
      next = RANKS[i + 1] ?? null;
    }
  }
  return { current, next };
}

const DISCUSSIONS: Record<string, Discussion> = {
  "f1-two-stop-or-one-stop": {
    slug: "f1-two-stop-or-one-stop",
    sport: "Formula 1",
    accent: "#FF3B3B",
    type: "poll",
    question: "Two-stop or one-stop in the wet?",
    intro:
      "Track is drying in patches but a second front is due before lap 40. Do you commit to an aggressive two-stop and use the tyre delta to attack, or hold track position on a single stop and bet on the safety car?",
    meta: "4,812 votes · closes in 2h",
    participants: 1284,
    poll: [
      { option: "Two-stop, attack", pct: 63 },
      { option: "One-stop, track position", pct: 37 },
    ],
    sides: { for: "Two-stop, attack", against: "One-stop, track position" },
    arguments: [
      {
        id: "a1",
        author: "ApexHunter",
        avatar: "/avatars/1.webp",
        reputation: 742,
        badge: "Legend",
        stance: "for",
        body: "Fresh inters are worth ~1.5s a lap in these conditions. Two-stop gives you two tyre-offset windows to attack — track position means nothing if the guy behind is three seconds a lap quicker.",
        upvotes: 214,
        time: "38m",
      },
      {
        id: "a2",
        author: "PitWallPaul",
        avatar: "/avatars/2.webp",
        reputation: 511,
        badge: "Strategist",
        stance: "against",
        body: "Every stop in the wet is a coin flip in the pit lane. One-stop keeps you out of traffic and out of the pit-entry lottery. Track position under a likely safety car wins this outright.",
        upvotes: 168,
        time: "31m",
      },
      {
        id: "a3",
        author: "DeltaQueen",
        avatar: "/avatars/3.webp",
        reputation: 389,
        badge: "Strategist",
        stance: "for",
        body: "The undercut is brutal right now. Anyone who stays out a lap too long is handing three seconds to the field. Commit early and control the delta.",
        upvotes: 97,
        time: "24m",
      },
      {
        id: "a4",
        author: "GridWalker",
        avatar: "/avatars/4.webp",
        reputation: 156,
        badge: "Analyst",
        stance: "against",
        body: "If the second front hits on lap 38 like the radar says, the two-stoppers pit into the worst of it. One-stop and cross your fingers for the red flag.",
        upvotes: 61,
        time: "17m",
      },
    ],
    leaders: [
      { name: "ApexHunter", avatar: "/avatars/1.webp", points: 742, badge: "Legend" },
      { name: "PitWallPaul", avatar: "/avatars/2.webp", points: 511, badge: "Strategist" },
      { name: "DeltaQueen", avatar: "/avatars/3.webp", points: 389, badge: "Strategist" },
    ],
  },

  "football-inverted-full-back": {
    slug: "football-inverted-full-back",
    sport: "Football",
    accent: "#19E37D",
    type: "thread",
    question: "The inverted full-back is breaking low blocks. Change my mind.",
    intro:
      "Tucking a full-back into midfield gives you a spare man in build-up and an extra body to overload the half-spaces. Is it genuinely unlocking deep blocks, or just moving the problem and leaving you exposed on the counter?",
    meta: "218 replies · 1.2K reactions",
    participants: 863,
    sides: { for: "It breaks low blocks", against: "It's overrated / risky" },
    arguments: [
      {
        id: "a1",
        author: "TikiTakaTom",
        avatar: "/avatars/5.webp",
        reputation: 604,
        badge: "Strategist",
        stance: "for",
        body: "The spare man in central midfield is the whole point — you free the pivot to receive on the half-turn and suddenly the block has to step, and once it steps there's space in behind.",
        upvotes: 152,
        time: "1h",
      },
      {
        id: "a2",
        author: "BackFourBen",
        avatar: "/avatars/6.webp",
        reputation: 298,
        badge: "Analyst",
        stance: "against",
        body: "Great until you lose the ball. Now your full-back is 30 yards from his flank and the winger has a highway. Against a good transition side it's suicide.",
        upvotes: 118,
        time: "52m",
      },
      {
        id: "a3",
        author: "GegenGita",
        avatar: "/avatars/7.webp",
        reputation: 421,
        badge: "Strategist",
        stance: "for",
        body: "It's not about the full-back, it's about the rest defence it enables. Two pivots + inverted FB = you can commit five to the attack and still be solid on the counter.",
        upvotes: 88,
        time: "40m",
      },
    ],
    leaders: [
      { name: "GegenGita", avatar: "/avatars/7.webp", points: 421, badge: "Strategist" },
      { name: "TikiTakaTom", avatar: "/avatars/5.webp", points: 604, badge: "Strategist" },
      { name: "BackFourBen", avatar: "/avatars/6.webp", points: 298, badge: "Analyst" },
    ],
  },

  "basketball-spacing-vs-star-power": {
    slug: "basketball-spacing-vs-star-power",
    sport: "Basketball",
    accent: "#FF9E1B",
    type: "take",
    question: "Spacing beats star power in a seven-game series.",
    intro:
      "Over seven games a defence can scheme a single star into the ground — but you can't guard five shooters at once. Does elite spacing really out-live raw star power when the whistles tighten and the rotations shrink?",
    meta: "Community take of the day",
    participants: 549,
    sides: { for: "Spacing wins", against: "Stars win" },
    arguments: [
      {
        id: "a1",
        author: "PickAndPop",
        avatar: "/avatars/8.webp",
        reputation: 333,
        badge: "Strategist",
        stance: "for",
        body: "You can double a star. You can't double a corner shooter without giving up a 45% three. Over seven games the math just grinds star-heavy teams down.",
        upvotes: 74,
        time: "2h",
      },
      {
        id: "a2",
        author: "IsoKing",
        avatar: "/avatars/1.webp",
        reputation: 275,
        badge: "Analyst",
        stance: "against",
        body: "In the clutch, spacing doesn't create its own shot. You need someone who can get a bucket when the set breaks down — that's what wins Game 7s, not standing in the corner.",
        upvotes: 66,
        time: "1h",
      },
      {
        id: "a3",
        author: "SwitchEverything",
        avatar: "/avatars/2.webp",
        reputation: 189,
        badge: "Analyst",
        stance: "for",
        body: "Modern defences switch 1-5. The only thing that reliably breaks a switch is a shooter the help can't leave. Spacing is the counter to the counter.",
        upvotes: 41,
        time: "44m",
      },
    ],
    leaders: [
      { name: "PickAndPop", avatar: "/avatars/8.webp", points: 333, badge: "Strategist" },
      { name: "IsoKing", avatar: "/avatars/1.webp", points: 275, badge: "Analyst" },
      { name: "SwitchEverything", avatar: "/avatars/2.webp", points: 189, badge: "Analyst" },
    ],
  },

  "cricket-bowling-all-rounder": {
    slug: "cricket-bowling-all-rounder",
    sport: "Cricket",
    accent: "#3D6DFF",
    type: "thread",
    question: "Is the bowling all-rounder the most undervalued pick in T20?",
    intro:
      "A player who bowls four tight overs and clears the ropes at the death lets you play an extra specialist. Are bowling all-rounders the real currency of T20 squad-building, or a luxury that costs you when they're only two-thirds of a player in both disciplines?",
    meta: "96 replies · trending",
    participants: 402,
    sides: { for: "Most undervalued", against: "Overrated luxury" },
    arguments: [
      {
        id: "a1",
        author: "DeathOverDan",
        avatar: "/avatars/3.webp",
        reputation: 356,
        badge: "Strategist",
        stance: "for",
        body: "Balance is everything in T20. A genuine bowling all-rounder buys you a seventh batter or a fifth bowler — that flexibility is worth more than one extra specialist who only does half the job.",
        upvotes: 58,
        time: "3h",
      },
      {
        id: "a2",
        author: "PowerplayPria",
        avatar: "/avatars/4.webp",
        reputation: 244,
        badge: "Analyst",
        stance: "against",
        body: "Undervalued? They're the first name on every team sheet — that's the definition of valued. The truly undervalued pick is the wrist-spinner who takes wickets through the middle.",
        upvotes: 47,
        time: "2h",
      },
      {
        id: "a3",
        author: "YorkerYusuf",
        avatar: "/avatars/5.webp",
        reputation: 172,
        badge: "Analyst",
        stance: "for",
        body: "Matchups win T20s. An all-rounder who can bowl the tough overs AND float up the order to attack a specific bowler is a captain's dream. You can't teach flexibility.",
        upvotes: 29,
        time: "1h",
      },
    ],
    leaders: [
      { name: "DeathOverDan", avatar: "/avatars/3.webp", points: 356, badge: "Strategist" },
      { name: "PowerplayPria", avatar: "/avatars/4.webp", points: 244, badge: "Analyst" },
      { name: "YorkerYusuf", avatar: "/avatars/5.webp", points: 172, badge: "Analyst" },
    ],
  },
};

export const getDiscussion = (slug: string): Discussion | undefined =>
  DISCUSSIONS[slug];

/** Slugs that have a full discussion page (all community posts). */
export const DISCUSSION_SLUGS = COMMUNITY.map((p) => p.slug);
