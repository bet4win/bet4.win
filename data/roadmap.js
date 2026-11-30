// What's coming next — the release schedule the homepage roadmap renders.
//
// This is deliberately NOT part of `games.js`. A catalogue entry needs art, a
// launch URL and a set of published figures; a roadmap entry is a name, a
// mechanic and a month. Keeping unbuilt titles out of `games.js` is also what
// stops them appearing in the grid, the sitemap and the share-card generator,
// all of which key off `status === "active"` but would still need a thumbnail to
// render at all.
//
// A title stays on the rail after it SHIPS, flagged `delivered: true`, rather than coming off
// it. A roadmap that only ever shows unkept promises is a wish list — the nodes an operator can
// check against the catalogue above are the whole reason to believe the rest of it. Delivered
// titles rotate off once newer ones have proved the cadence (Chicken, September, did on
// 2026-10-15; Diamond Mine and Keno Party, October, on 2026-11-29).
//
// A delivered title is deliberately never the "next" one: `upcomingReleases` skips it when it
// picks `nextId`, so the accent stays on what is actually still coming. Its live catalogue entry
// (art, launch URL, published figures) lives in `games.js`; this entry is still just a name, a
// mechanic and a month.
//
// !! SHIP WINDOWS ARE UNCONFIRMED except the delivered ones, which are facts rather
// than forecasts, and those the product owner has signed off (marked on the entry:
// Naga Queen's December, 2026-11-29). The rest is placed on the "a new original every month" cadence
// the rest of the site promises. Those are the one thing on this page nobody can
// check from the outside, so they want a real sign-off before this goes live —
// edit `ships` below and nothing else changes.
//
// `ships` is YYYY-MM. It is parsed, not printed: the section sorts on it, labels
// it, and works out which title is next.
export const roadmap = [
  {
    id: "sunset-peak",
    title: "Sunset Peak",
    // A step game, catalogued beside Chicken and Dragon.
    category: "Minefield",
    ships: "2026-11",
    delivered: true,
    // Condensed from the game's own rules copy (sunset-peak/public/locales/en/game.json).
    teaser:
      "An ibex climbs to the summit one leap at a time. Every ledge it lands on raises the multiplier; the one that crumbles ends the climb.",
  },
  {
    id: "neon-coast",
    title: "Neon Coast",
    category: "Crash",
    ships: "2026-11",
    // Delivered: launched as a November game by the product owner, 2026-11-30.
    delivered: true,
    // Condensed from the game's own rules copy (neon-coast/public/locales/en/game.json).
    teaser:
      "Multiplayer crash on a Miami beachfront at midnight. The multiplier climbs with the supercar's speed — cash out before it pulls away down the coast.",
  },
  {
    id: "scratch-files",
    title: "Scratch Files",
    category: "Instant",
    // November, alongside Sunset Peak: set by the product owner, 2026-11-14.
    ships: "2026-11",
    // Delivered: the product owner, 2026-11-29.
    delivered: true,
    // Condensed from the game's own rules copy (scratch/public/locales/en/game.json).
    teaser:
      "An alien-conspiracy scratch card. Scratch the foil off nine cells; three of the same symbol win its multiplier, up to 5,000×.",
  },
  {
    id: "sunset-riders",
    title: "Sunset Riders",
    category: "Crash",
    ships: "2026-11",
    // Delivered: launched as a November game by the product owner, 2026-11-30.
    delivered: true,
    // Condensed from the game's own rules copy (sunset-riders/public/locales/en/game.json).
    teaser:
      "Multiplayer crash on a desert highway. The multiplier climbs with the biker's speed — cash out before he rides off into the sunset.",
  },
  {
    id: "santas-ride",
    title: "Santa's Ride",
    category: "Crash",
    ships: "2026-11",
    // Delivered: released 2026-11-30 (its release post), in time for December.
    delivered: true,
    // Condensed from the game's own rules copy (santas-ride/public/locales/en/game.json).
    teaser:
      "Multiplayer crash on Christmas Eve. The multiplier climbs with Santa's speed up a snowy mountain road, and every cash-out is a present falling out of his sack.",
  },
  {
    id: "naga-queen",
    // The repo slug is `coils-of-the-naga`; the game is marketed as Naga Queen.
    title: "Naga Queen",
    // The first reel slot in the catalogue: 5 reels, 3 rows, 25 fixed lines.
    category: "Slots",
    // December: confirmed by the product owner, 2026-11-29.
    ships: "2026-12",
    // Condensed from the game's own rules copy (coils-of-the-naga/public/locales/en/game.json).
    teaser:
      "A serpent-queen reel slot: 5 reels, 25 lines. Three Eggs hatch free spins, and every free spin she climbs her ladder, from ×1 to ×300.",
  },
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// "2026-10" -> "Oct 2026". Built by hand rather than with Intl.DateTimeFormat:
// this string is rendered on the server and then hydrated on the client, and the
// two run in different time zones often enough that a Date-based month can
// legitimately disagree across the boundary.
export function shipLabel(ships) {
  const [year, month] = ships.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

// Sorted, and with the nearest release flagged. `now` is injectable so the
// caller can pass a fixed date in a test; in the app it is the render time.
export function upcomingReleases(now = new Date()) {
  const current = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const sorted = [...roadmap].sort((a, b) => a.ships.localeCompare(b.ships));
  // The first title whose window has not already passed. Everything before it
  // stays on the rail — a roadmap that silently drops last month's release
  // looks like it was never promised.
  // Delivered titles are excluded: one that shipped this month would otherwise
  // win `ships >= current` and take the "Next" marker off the title that is
  // actually still coming.
  const nextId = sorted.find((r) => !r.delivered && r.ships >= current)?.id;
  return sorted.map((r) => ({
    ...r,
    label: shipLabel(r.ships),
    isNext: r.id === nextId,
    // Only ever refines the "Next" marker into "This month". The month name
    // itself is always rendered — it is the rail's axis, and a node labelled
    // only "This month" is the one stop you cannot place against the others.
    isThisMonth: r.ships === current,
  }));
}
