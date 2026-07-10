export type GlyphKey =
  | "f1"
  | "cricket"
  | "football"
  | "basketball"
  | "tennis"
  | "flag"
  | "open-wheel"
  | "volleyball"
  | "badminton"
  | "hockey"
  | "baseball";

export type Sport = {
  slug: string;
  name: string;
  short: string;
  category: string;
  accent: string;
  accentName: string;
  glyph: GlyphKey;
  image: string;
  tagline: string;
  /** Short, friendly introduction to the sport and its PlayGrid home. */
  intro: string;
  blurb: string;
  cadence: string;
  stats: { label: string; value: string }[];
  feed: { tag: string; title: string }[];
};

export const SPORTS: Sport[] = [
  {
    slug: "formula-1",
    name: "Formula 1",
    short: "Formula 1",
    category: "Motorsport",
    accent: "#FF3B3B",
    accentName: "Racing Red",
    glyph: "f1",
    image: "/sports/formula-1.webp",
    tagline: "Tenths of a second, decided a continent away.",
    intro:
      "Formula 1 is where cutting-edge engineering meets edge-of-your-seat racing — 20 drivers, 10 teams and a title decided by tenths. This is the home base for the PlayGrid F1 community.",
    blurb:
      "Strategy calls, tyre deltas, qualifying pace and the politics of the paddock. PlayGrid follows every session from FP1 to the chequered flag.",
    cadence: "Every race weekend",
    stats: [
      { label: "Sessions tracked", value: "Live" },
      { label: "Strategy breakdowns", value: "Per GP" },
      { label: "Driver ratings", value: "Post-race" },
    ],
    feed: [
      { tag: "Strategy", title: "Why the undercut stopped working this season" },
      { tag: "Qualifying", title: "Reading the gaps from the new floor regulations" },
      { tag: "Paddock", title: "The contract clauses shaping next year's grid" },
      { tag: "Tech", title: "How teams are clawing back straight-line speed" },
    ],
  },
  {
    slug: "cricket",
    name: "Cricket",
    short: "Cricket",
    category: "Bat & Ball",
    accent: "#3D6DFF",
    accentName: "Electric Blue",
    glyph: "cricket",
    image: "/sports/cricket.webp",
    tagline: "Five days or five overs, every ball tells a story.",
    intro:
      "From five-day Tests to twenty-over sprints, cricket is a game of patience, nerve and momentum swings. Here's your introduction to how PlayGrid follows every format.",
    blurb:
      "Test match patience and T20 chaos, covered with the same depth. Powerplay maths, match-ups, pitch reports and selection debates.",
    cadence: "Across all formats",
    stats: [
      { label: "Formats", value: "Test · ODI · T20" },
      { label: "Match previews", value: "Daily" },
      { label: "Player form", value: "Tracked" },
    ],
    feed: [
      { tag: "Analysis", title: "How spin is reshaping the middle overs" },
      { tag: "Preview", title: "Reading the pitch before the toss" },
      { tag: "Form", title: "The batting orders quietly being rebuilt" },
      { tag: "Debate", title: "Is the bowling all-rounder back in fashion?" },
    ],
  },
  {
    slug: "football",
    name: "Football",
    short: "Football",
    category: "The Beautiful Game",
    accent: "#19E37D",
    accentName: "Neon Green",
    glyph: "football",
    image: "/sports/football.webp",
    tagline: "Pressing traps, set pieces and the transfer carousel.",
    intro:
      "The world's game, played out across leagues, cups and continents with a story on every matchday. Here's your way into how PlayGrid reads the beautiful game.",
    blurb:
      "Tactical previews, xG that means something, and the transfer stories before they break. Club football and internationals, end to end.",
    cadence: "Every matchday",
    stats: [
      { label: "Leagues", value: "Top 7" },
      { label: "Tactical previews", value: "Weekly" },
      { label: "Transfer desk", value: "Live" },
    ],
    feed: [
      { tag: "Tactics", title: "Breaking down the inverted full-back era" },
      { tag: "Transfers", title: "The release clauses about to reshape Europe" },
      { tag: "Set pieces", title: "Why corners are the new market inefficiency" },
      { tag: "Preview", title: "The midfield duel that decides the derby" },
    ],
  },
  {
    slug: "basketball",
    name: "Basketball",
    short: "Basketball",
    category: "Hardwood",
    accent: "#FF9E1B",
    accentName: "Court Orange",
    glyph: "basketball",
    image: "/sports/basketball.webp",
    tagline: "Spacing, switches and the math of the modern offense.",
    intro:
      "Fast, tactical and relentlessly modern, basketball rewards spacing, IQ and clutch nerve. Here's how PlayGrid covers the game one possession at a time.",
    blurb:
      "Rotations, clutch splits and the analytics behind every possession. Regular season storylines straight through to the Finals.",
    cadence: "All season long",
    stats: [
      { label: "Box-score reads", value: "Nightly" },
      { label: "Film breakdowns", value: "Weekly" },
      { label: "Playoff race", value: "Tracked" },
    ],
    feed: [
      { tag: "Film", title: "The half-court sets winning the clutch minutes" },
      { tag: "Analytics", title: "What the new spacing tells us about defense" },
      { tag: "Trade", title: "Deadline targets that actually move the needle" },
      { tag: "Rookies", title: "The first-year guards changing their offenses" },
    ],
  },
  {
    slug: "tennis",
    name: "Tennis",
    short: "Tennis",
    category: "Racquet",
    accent: "#C6F84D",
    accentName: "Acid Lime",
    glyph: "tennis",
    image: "/sports/tennis.webp",
    tagline: "Surface to surface, the season never really stops.",
    intro:
      "One-on-one across hard, clay and grass, tennis is a season-long test of body and mind. Here's your introduction to the PlayGrid draw room.",
    blurb:
      "Draw analysis, serve patterns and the form lines that decide majors. Hard court, clay and grass, with the rivalries that carry them.",
    cadence: "Every Slam and tour stop",
    stats: [
      { label: "Surfaces", value: "Hard · Clay · Grass" },
      { label: "Draw analysis", value: "Each event" },
      { label: "Form lines", value: "Updated" },
    ],
    feed: [
      { tag: "Draw", title: "The quarter nobody wants to be in" },
      { tag: "Serve", title: "Patterns the top returners are exploiting" },
      { tag: "Clay", title: "Who actually transfers their hard-court game" },
      { tag: "Rivalry", title: "The next-gen matchup that defines the year" },
    ],
  },
  {
    slug: "nascar",
    name: "NASCAR",
    short: "NASCAR",
    category: "Stock Car",
    accent: "#FFD12E",
    accentName: "Golden Yellow",
    glyph: "flag",
    image: "/sports/nascar.webp",
    tagline: "Drafting, pit windows and the run to the playoffs.",
    intro:
      "Forty cars running inches apart at 200 mph — NASCAR is drafting, strategy and raw nerve. Here's how PlayGrid follows every stage and playoff cutline.",
    blurb:
      "Stage points, fuel strategy and the superspeedway chaos. Every short track and oval, with the playoff picture in focus.",
    cadence: "Every points race",
    stats: [
      { label: "Stage strategy", value: "Per race" },
      { label: "Playoff cutline", value: "Live" },
      { label: "Pit analysis", value: "Tracked" },
    ],
    feed: [
      { tag: "Strategy", title: "When to gamble the fuel window" },
      { tag: "Drafting", title: "The superspeedway alliances that decide wins" },
      { tag: "Playoffs", title: "The cutline math going into the round" },
      { tag: "Pit road", title: "Where the races are quietly being lost" },
    ],
  },
  {
    slug: "indycar",
    name: "IndyCar",
    short: "IndyCar",
    category: "Open Wheel",
    accent: "#1FD8E6",
    accentName: "Cyan",
    glyph: "open-wheel",
    image: "/sports/indycar.webp",
    tagline: "Ovals, street circuits and the push-to-pass gamble.",
    intro:
      "Ovals, street circuits and road courses in a single championship — IndyCar asks more of a driver than any series in the world. Here's your introduction.",
    blurb:
      "Hybrid power deployment, the Month of May and the road-course craft. PlayGrid covers the most versatile drivers in motorsport.",
    cadence: "Every race weekend",
    stats: [
      { label: "Circuit types", value: "Oval · Street · Road" },
      { label: "Strategy reads", value: "Per race" },
      { label: "Championship", value: "Tracked" },
    ],
    feed: [
      { tag: "Strategy", title: "Spending push-to-pass at the right moment" },
      { tag: "Indy 500", title: "What separates a Month of May contender" },
      { tag: "Road course", title: "The braking zones that make the passes" },
      { tag: "Hybrid", title: "How deployment is changing the racecraft" },
    ],
  },
  {
    slug: "volleyball",
    name: "Volleyball",
    short: "Volleyball",
    category: "Indoor",
    accent: "#FF4F87",
    accentName: "Coral",
    glyph: "volleyball",
    image: "/sports/volleyball.webp",
    tagline: "Serve pressure, blocking walls and the perfect set.",
    intro:
      "Explosive, rhythmic and deeply tactical, volleyball turns on serve pressure and the perfect set. Here's how PlayGrid breaks down every rotation.",
    blurb:
      "Rotations, serve-receive systems and the swings that win sets. Indoor and the global club and national circuits.",
    cadence: "Through the season",
    stats: [
      { label: "Rotations", value: "Broken down" },
      { label: "Match previews", value: "Weekly" },
      { label: "Player form", value: "Tracked" },
    ],
    feed: [
      { tag: "Systems", title: "The serve-receive that breaks a block" },
      { tag: "Tactics", title: "Reading the setter's tempo early" },
      { tag: "Preview", title: "The block-defense duel to watch" },
      { tag: "Form", title: "The outside hitters peaking at the right time" },
    ],
  },
  {
    slug: "badminton",
    name: "Badminton",
    short: "Badminton",
    category: "Racquet",
    accent: "#14E0B4",
    accentName: "Mint",
    glyph: "badminton",
    image: "/sports/badminton.webp",
    tagline: "Deception, defense and the fastest hitting in sport.",
    intro:
      "The fastest racquet sport on the planet, built on deception and lightning reflexes. Here's your introduction to PlayGrid's badminton coverage.",
    blurb:
      "Rally construction, net play and the conditioning behind three-game wars. Singles and doubles across the world tour.",
    cadence: "Across the tour",
    stats: [
      { label: "Disciplines", value: "Singles · Doubles" },
      { label: "Match analysis", value: "Per event" },
      { label: "Rankings", value: "Tracked" },
    ],
    feed: [
      { tag: "Rally", title: "How the best players hide the smash" },
      { tag: "Doubles", title: "The rotation that controls the net" },
      { tag: "Defense", title: "Turning a lift into a counter-attack" },
      { tag: "Tour", title: "The form guide heading into the finals" },
    ],
  },
  {
    slug: "hockey",
    name: "Hockey",
    short: "Hockey",
    category: "Ice",
    accent: "#5AA8FF",
    accentName: "Ice Blue",
    glyph: "hockey",
    image: "/sports/hockey.webp",
    tagline: "Forechecks, power plays and the goalie matchup.",
    intro:
      "Fast, physical and relentless, ice hockey lives on special teams and goaltending. Here's how PlayGrid follows the grind all the way to the playoffs.",
    blurb:
      "Line matching, special teams and the underlying numbers that explain the standings. Regular season through to the playoff grind.",
    cadence: "All season long",
    stats: [
      { label: "Special teams", value: "Tracked" },
      { label: "Goalie form", value: "Nightly" },
      { label: "Playoff race", value: "Live" },
    ],
    feed: [
      { tag: "Systems", title: "The forecheck that's flipping possession" },
      { tag: "Power play", title: "Why the one-timer setup keeps working" },
      { tag: "Goalies", title: "Reading workload before the playoff run" },
      { tag: "Standings", title: "The underlying numbers that don't lie" },
    ],
  },
  {
    slug: "baseball",
    name: "Baseball",
    short: "Baseball",
    category: "Diamond",
    accent: "#FF6A2C",
    accentName: "Amber",
    glyph: "baseball",
    image: "/sports/baseball.webp",
    tagline: "Match-ups, bullpen chess and the long summer grind.",
    intro:
      "A summer-long chess match of match-ups, bullpen calls and box scores. Here's your introduction to baseball on PlayGrid.",
    blurb:
      "Pitch mix, platoon splits and the analytics shaping every lineup card. From opening day through the pennant races.",
    cadence: "Every series",
    stats: [
      { label: "Pitch mix", value: "Charted" },
      { label: "Series previews", value: "Daily" },
      { label: "Standings", value: "Tracked" },
    ],
    feed: [
      { tag: "Pitching", title: "The new put-away pitch changing at-bats" },
      { tag: "Analytics", title: "What platoon splits really tell you" },
      { tag: "Bullpen", title: "Managing the leverage innings in October" },
      { tag: "Lineups", title: "The order tweaks quietly adding runs" },
    ],
  },
];

export const getSport = (slug: string) => SPORTS.find((s) => s.slug === slug);
