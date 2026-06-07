export const navItems = ["Heroes", "Tournaments", "Patches", "News"];

export const heroStats = [
  { label: "Current Mode", value: "All Pick" },
  { label: "Ranked Season", value: "Active" },
  { label: "Aegis Watch", value: "The International" },
];

export const featuredHeroes = [
  {
    name: "Juggernaut",
    role: "Carry / Pusher / Escape",
    attribute: "Agility",
    image:
      "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/juggernaut.png",
    tags: ["Blade Fury", "Omnislash", "Healing Ward"],
  },
  {
    name: "Invoker",
    role: "Carry / Nuker / Disabler",
    attribute: "Intelligence",
    image:
      "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png",
    tags: ["Quas", "Wex", "Exort"],
  },
  {
    name: "Phantom Assassin",
    role: "Carry / Escape",
    attribute: "Agility",
    image:
      "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/phantom_assassin.png",
    tags: ["Stifling Dagger", "Blur", "Coup de Grace"],
  },
];

export const tournamentCards = [
  {
    eyebrow: "The International",
    title: "Road to the Aegis",
    body: "Follow the world championship where elite teams fight through drafts, lanes, Roshan control, and late-game discipline for the Aegis of Champions.",
    metric: "5v5",
    meta: "Captain's Mode",
  },
  {
    eyebrow: "Dota Pro Circuit",
    title: "Regional rivalries, global pressure",
    body: "Track roster momentum, match form, and signature hero pools as teams prepare for major-stage best-of-three and best-of-five series.",
    metric: "BO3",
    meta: "Upper Bracket",
  },
  {
    eyebrow: "Gameplay Update",
    title: "Patch notes shape the battlefield",
    body: "Balance changes ripple through laning, item timings, neutral objectives, and the hero meta before the first horn even sounds.",
    metric: "7.xx",
    meta: "Live Meta",
  },
];

export const patchNotes = [
  "Roshan timings, high-ground pressure, and buyback discipline remain match-defining levers.",
  "Core itemization still rewards clean farming patterns, smoke movement, and objective trades.",
  "Supports decide tempo through vision, rune control, stacking, and precise spell usage.",
];
