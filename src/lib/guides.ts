import type { BagPolicyVerdict, ItemStatus, League, Venue } from "@/data/types";
import { BAG_VERDICT_LABELS } from "@/data/types";
import { leagueListSummary, leagueVenueNoun, venueCount, venueInLeague, venues, venuesByLeague } from "@/lib/venues";

export const ITEM_STATUS_LABELS: Record<ItemStatus, string> = {
  allowed: "Allowed",
  restricted: "Restricted",
  prohibited: "Prohibited",
  "not-stated": "Not stated",
};

export const ITEM_STATUS_STYLES: Record<ItemStatus, string> = {
  allowed: "bg-green-100 text-green-900 border-green-700",
  restricted: "bg-amber-100 text-amber-950 border-amber-700",
  prohibited: "bg-red-100 text-red-900 border-red-700",
  "not-stated": "bg-neutral-100 text-neutral-700 border-neutral-400",
};

export type GuideCell =
  | { kind: "text"; text: string }
  | { kind: "status"; status: ItemStatus }
  | { kind: "verdict"; verdict: BagPolicyVerdict; label: string }
  | { kind: "cashless"; cashless: boolean };

export interface GuideColumn {
  key: string;
  label: string;
}

export interface GuideRow {
  venue: Venue;
  cells: Record<string, GuideCell>;
}

export interface GuideTable {
  id: string;
  title: string;
  intro?: string;
  columns: GuideColumn[];
  rows: GuideRow[];
  /** Shown instead of the table when there are no rows (e.g. MLB before ballparks are added). */
  emptyMessage?: string;
}

export interface GuideGroup {
  title: string;
  description?: string;
  venues: Venue[];
}

export interface GuideSection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  groups?: GuideGroup[];
  table?: GuideTable;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface Guide {
  slug: string;
  /** Short label for cards and related links. */
  shortTitle: string;
  /** <title> text (site name appended by the layout template). */
  title: string;
  h1: string;
  description: string;
  intro: string[];
  sections: GuideSection[];
  faqs: GuideFaq[];
}

const LEAGUE_ORDER: League[] = ["NFL", "NBA", "MLB", "NHL", "NWSL", "MLS"];
const ITEM_STATUSES: ItemStatus[] = ["allowed", "restricted", "prohibited", "not-stated"];

function allVenues(): Venue[] {
  return [...venues].sort((a, b) => a.name.localeCompare(b.name));
}

function plural(n: number, one: string, many = one + "s"): string {
  return n + " " + (n === 1 ? one : many);
}

function names(list: Venue[]): string {
  const n = list.map((v) => v.name);
  if (n.length <= 1) return n.join("");
  if (n.length === 2) return n.join(" and ");
  return n.slice(0, -1).join(", ") + " and " + n.at(-1);
}

function countBy<T extends string>(list: Venue[], pick: (v: Venue) => T, keys: T[] = []): Record<T, number> {
  const out = {} as Record<T, number>;
  for (const k of keys) out[k] = 0;
  for (const v of list) out[pick(v)] = (out[pick(v)] ?? 0) + 1;
  return out;
}

function leagueBreakdown(list: Venue[]): string {
  return LEAGUE_ORDER.filter((l) => list.some((v) => venueInLeague(v, l)))
    .map((l) => {
      const n = list.filter((v) => venueInLeague(v, l)).length;
      return n + " of " + venueCount(l) + " " + l + " " + leagueVenueNoun(l);
    })
    .join(", ");
}

const verdictCell = (v: Venue): GuideCell => ({ kind: "verdict", verdict: v.bagPolicy.verdict, label: v.bagPolicy.label });

// ---------------------------------------------------------------- NFL clear bag
function nflClearBagGuide(): Guide {
  const nfl = venuesByLeague("NFL");
  const clear = nfl.filter((v) => v.bagPolicy.verdict === "clear-bag");
  const other = nfl.filter((v) => v.bagPolicy.verdict !== "clear-bag");

  const faqs: GuideFaq[] = [
    {
      q: "What is the NFL clear bag policy?",
      a: 'The NFL clear bag policy lets fans bring one clear plastic, vinyl or PVC bag no larger than 12" x 6" x 12", or a one-gallon clear plastic freezer bag, plus one small clutch or wallet no larger than 4.5" x 6.5". Non-clear backpacks, purses and totes are not allowed.',
    },
    {
      q: "Can I bring a purse to an NFL game?",
      a: 'Only if it is a small clutch no larger than 4.5" x 6.5", or a clear purse within the 12" x 6" x 12" limit. Regular purses are not allowed under the NFL clear bag policy.',
    },
    {
      q: "Are clear backpacks allowed at NFL stadiums?",
      a: 'Yes, a clear backpack is allowed as long as it is no larger than 12" x 6" x 12". Clear fanny packs and clear cinch bags within that size are also allowed.',
    },
    {
      q: "Are diaper bags allowed at NFL games?",
      a: "Under the NFL policy, diapers and wipes must be carried in a clear bag and diaper bags are prohibited, but individual stadiums handle medical and family exceptions differently. Check the stadium page and contact guest services ahead of time if you need an exception.",
    },
    {
      q: "Do all NFL stadiums follow the clear bag policy?",
      a:
        other.length === 0
          ? "All " + nfl.length + " NFL stadiums in our directory follow the clear bag policy."
          : clear.length + " of " + nfl.length + " NFL stadiums follow the clear bag policy. " + names(other) + " " + (other.length === 1 ? "uses" : "use") + " a stricter rule, so check the stadium page before you go.",
    },
  ];

  return {
    slug: "nfl-clear-bag-policy",
    shortTitle: "NFL Clear Bag Policy",
    title: "NFL Clear Bag Policy: 12x6x12 Rules, Exceptions & Stadium-by-Stadium Guide",
    h1: "NFL Clear Bag Policy Guide",
    description:
      'The NFL clear bag policy explained: the 12" x 6" x 12" clear bag rule, clutch and medical exceptions, and a stadium-by-stadium table for all ' +
      nfl.length +
      " NFL stadiums.",
    intro: [
      "NFL stadiums follow the league's clear bag policy, which limits what you can carry through the gate" +
          (other.length ? " (with " + plural(other.length, "exception") + ", noted below)" : "") +
          '. The short version: one clear bag up to 12" x 6" x 12", plus one small clutch. Below is the full rule, the exceptions, and a table linking to every NFL stadium\'s page.',
    ],
    sections: [
      {
        id: "standard-rule",
        title: "The standard NFL clear bag rule",
        paragraphs: ["At NFL games you may bring:"],
        bullets: [
          'One clear plastic, vinyl or PVC bag no larger than 12" x 6" x 12". Clear backpacks, clear fanny packs and clear cinch bags within those dimensions are OK.',
          "Or one one-gallon clear plastic freezer bag (Ziploc or similar).",
          'Plus one small clutch or wallet no larger than 4.5" x 6.5", with or without a strap.',
          "No backpacks, purses, fanny packs, cinch bags, camera or binocular cases, or diaper bags unless they are clear and within the size limit.",
        ],
      },
      {
        id: "exceptions",
        title: "Clutch, medical and diaper exceptions",
        paragraphs: [
          'The small clutch is the one non-clear bag most fans can bring. It must be no larger than 4.5" x 6.5", roughly the size of a large wallet.',
          "Medically necessary items are allowed after inspection. Diaper and family exceptions are handled stadium by stadium: some require diapers and wipes to be in a clear bag, others ask you to contact guest services. Each stadium page lists its medical, diaper bag and bag check details.",
        ],
      },
      ...(other.length
        ? [
            {
              id: "exceptions-by-stadium",
              title: "Stadiums that differ from the league policy",
              paragraphs: [
                names(other) +
                  " " +
                  (other.length === 1 ? "does" : "do") +
                  " not follow the standard clear bag rule. See the table below for " +
                  (other.length === 1 ? "its" : "their") +
                  " policy.",
              ],
              bullets: other.map((v) => v.name + ": " + v.bagPolicy.label + " (max " + v.bagPolicy.maxDimensions + ")."),
            } satisfies GuideSection,
          ]
        : []),
      {
        id: "stadium-table",
        title: "NFL clear bag policy by stadium",
        table: {
          id: "nfl-table",
          title: "NFL stadium bag policies",
          columns: [
            { key: "policy", label: "Bag policy" },
            { key: "max", label: "Max bag size" },
            { key: "diaper", label: "Diaper bag exception" },
            { key: "bagcheck", label: "Bag check / storage" },
          ],
          rows: nfl.map((v) => ({
            venue: v,
            cells: {
              policy: verdictCell(v),
              max: { kind: "text", text: v.bagPolicy.maxDimensions },
              diaper: { kind: "text", text: v.bagPolicy.diaperBagException },
              bagcheck: { kind: "text", text: v.bagPolicy.bagCheck },
            },
          })),
        },
      },
    ],
    faqs,
  };
}

// ---------------------------------------------------------------- NBA
const NBA_CATEGORIES: { verdict: BagPolicyVerdict; title: string; description: string }[] = [
  { verdict: "small-clutch-only", title: "Small clutch only", description: 'Only a small clutch, wristlet or wallet-size bag (roughly 7" x 5" or smaller). Larger bags are not allowed.' },
  { verdict: "small-bag", title: "Small bags only", description: 'Small non-clear bags allowed (for example up to 10" x 6" x 2"), but no full-size purses or backpacks.' },
  { verdict: "size-limited", title: "Size-limited bags", description: 'Bags and purses allowed up to a larger limit (for example 14" x 14" x 6"). Backpacks are usually banned.' },
  { verdict: "clear-bag", title: "Clear bag", description: "Bags must be clear, similar to the NFL rule." },
];

function nbaGuide(): Guide {
  const nba = venuesByLeague("NBA");
  const counts = countBy(nba, (v) => v.bagPolicy.verdict, NBA_CATEGORIES.map((c) => c.verdict));
  const cats = NBA_CATEGORIES.filter((c) => (counts[c.verdict] ?? 0) > 0);

  return {
    slug: "nba-bag-policies",
    shortTitle: "NBA Bag Policies Compared",
    title: "NBA Bag Policies Compared: Arena-by-Arena Bag Rules & Size Limits",
    h1: "NBA Arena Bag Policies Compared",
    description:
      "NBA arena bag policies compared: how NBA rules differ from the NFL clear bag policy, which arenas allow only a small clutch, and a table of bag size limits for all " +
      nba.length +
      " NBA arenas.",
    intro: [
      "Unlike the NFL, the NBA has no single league-wide bag policy. Each arena sets its own rules, so a bag that gets you into one game can be turned away at the next. This guide groups all " +
        nba.length +
        " NBA arenas by policy type and compares their size limits.",
    ],
    sections: [
      {
        id: "nba-vs-nfl",
        title: "How NBA bag rules differ from the NFL",
        bullets: [
          "The NFL uses one clear bag policy across nearly all its stadiums. NBA arenas choose their own policy, and most do not require clear bags.",
          "NBA limits are usually about size, not transparency: from clutch-only arenas to arenas that allow bags up to 14\" x 14\" x 6\".",
          "Arena policies can change for concerts and other events, so check the event listing as well as the arena page.",
          "Backpacks are banned at most NBA arenas, even where larger purses are allowed.",
        ],
      },
      {
        id: "categories",
        title: "NBA arenas by bag policy type",
        paragraphs: [
          cats.map((c) => plural(counts[c.verdict] ?? 0, "arena") + ": " + c.title.toLowerCase()).join("; ") + ".",
        ],
        groups: cats.map((c) => ({
          title: c.title + " (" + (counts[c.verdict] ?? 0) + ")",
          description: c.description,
          venues: nba.filter((v) => v.bagPolicy.verdict === c.verdict),
        })),
      },
      {
        id: "nba-table",
        title: "NBA arena bag policy comparison",
        table: {
          id: "nba-table",
          title: "All NBA arenas",
          columns: [
            { key: "policy", label: "Bag policy" },
            { key: "max", label: "Max bag size" },
            { key: "medical", label: "Medical exception" },
            { key: "bagcheck", label: "Bag check" },
          ],
          rows: nba.map((v) => ({
            venue: v,
            cells: {
              policy: verdictCell(v),
              max: { kind: "text", text: v.bagPolicy.maxDimensions },
              medical: { kind: "text", text: v.bagPolicy.medicalException },
              bagcheck: { kind: "text", text: v.bagPolicy.bagCheck },
            },
          })),
        },
      },
    ],
    faqs: [
      {
        q: "Do NBA arenas have a clear bag policy?",
        a:
          (counts["clear-bag"] ?? 0) === 0
            ? "Most NBA arenas do not use a clear bag policy. They set size limits instead, which vary by arena."
            : "Most NBA arenas do not use a clear bag policy and set size limits instead. " + plural(counts["clear-bag"] ?? 0, "arena") + " in our directory " + ((counts["clear-bag"] ?? 0) === 1 ? "uses" : "use") + " a clear-bag rule.",
      },
      {
        q: "Can I bring a backpack to an NBA game?",
        a: "Usually no. Most NBA arenas prohibit backpacks. Where bags are allowed, they are typically limited to small bags, purses or clutches within the arena's size limit. Check the arena page before you go.",
      },
      {
        q: "Can I bring a purse to an NBA game?",
        a:
          "It depends on the arena. " +
          plural(counts["small-clutch-only"] ?? 0, "NBA arena") +
          " allow only a small clutch, while others allow small bags or purses up to a larger size limit such as 14\" x 14\" x 6\".",
      },
      {
        q: "Is there bag check at NBA arenas?",
        a: "Some NBA arenas offer bag check or lockers for bags that do not meet the policy, and others do not. Each arena page lists its bag check details.",
      },
    ],
  };
}

// ---------------------------------------------------------------- MLB
function findFoodRule(v: Venue): string | null {
  const texts = [...v.bagPolicy.rules, ...(v.notes ?? []), v.items.waterBottles.note];
  return texts.find((t) => /\bfood\b/i.test(t) && !/^not stated/i.test(t)) ?? null;
}

function mlbGuide(): Guide {
  const mlb = venuesByLeague("MLB");
  const clear = mlb.filter((v) => v.bagPolicy.verdict === "clear-bag");
  const standard = mlb.filter((v) => v.bagPolicy.verdict !== "clear-bag");
  const has = mlb.length > 0;

  return {
    slug: "mlb-bag-policies",
    shortTitle: "MLB Bag Policies Compared",
    title: "MLB Ballpark Bag Policies Compared: Clear Bags, Food & Water Rules",
    h1: "MLB Ballpark Bag Policies Compared",
    description:
      "MLB ballpark bag policies compared: which ballparks use clear bags and which allow standard bags, outside food and sealed water bottle rules, and a ballpark-by-ballpark table.",
    intro: [
      "MLB has no league-wide bag policy, and ballparks range from clear-bag rules to generous size limits. Many ballparks are also more relaxed than NFL stadiums about outside food and sealed bottled water, but the details vary from park to park. This guide compares every MLB ballpark in our directory.",
      ...(has ? [] : ["MLB ballpark pages are being added. This guide will fill in with a ballpark-by-ballpark comparison as soon as they are published."]),
    ],
    sections: [
      {
        id: "clear-vs-standard",
        title: "Clear-bag vs standard-bag ballparks",
        paragraphs: has
          ? [
              clear.length + " of " + mlb.length + " MLB ballparks use a clear bag policy, and " + standard.length + " allow standard (non-clear) bags within a size limit.",
            ]
          : ["Once the ballparks are added, this section will split them into clear-bag and standard-bag ballparks."],
        groups: has
          ? [
              { title: "Clear bag ballparks (" + clear.length + ")", venues: clear },
              { title: "Standard bag ballparks (" + standard.length + ")", venues: standard },
            ].filter((g) => g.venues.length > 0)
          : undefined,
      },
      {
        id: "food-water",
        title: "Outside food and sealed water",
        paragraphs: [
          "Unlike most NFL stadiums, many MLB ballparks let fans bring some outside food, often with limits on container size or type, and many allow a factory-sealed plastic water bottle. Rules differ by ballpark, and some ban outside food entirely, so check the ballpark page before packing snacks.",
        ],
        table: {
          id: "mlb-food-table",
          title: "Outside food and water bottles by ballpark",
          columns: [
            { key: "food", label: "Outside food (from official policy)" },
            { key: "water", label: "Water bottles" },
            { key: "waternote", label: "Water bottle details" },
          ],
          rows: mlb.map((v) => ({
            venue: v,
            cells: {
              food: { kind: "text", text: findFoodRule(v) ?? "See the ballpark page and official policy." },
              water: { kind: "status", status: v.items.waterBottles.status },
              waternote: { kind: "text", text: v.items.waterBottles.note },
            },
          })),
          emptyMessage: "MLB ballpark data is coming soon.",
        },
      },
      {
        id: "mlb-table",
        title: "MLB ballpark bag policy comparison",
        table: {
          id: "mlb-bag-table",
          title: "All MLB ballparks",
          columns: [
            { key: "policy", label: "Bag policy" },
            { key: "max", label: "Max bag size" },
            { key: "diaper", label: "Diaper bag exception" },
            { key: "bagcheck", label: "Bag check" },
          ],
          rows: mlb.map((v) => ({
            venue: v,
            cells: {
              policy: verdictCell(v),
              max: { kind: "text", text: v.bagPolicy.maxDimensions },
              diaper: { kind: "text", text: v.bagPolicy.diaperBagException },
              bagcheck: { kind: "text", text: v.bagPolicy.bagCheck },
            },
          })),
          emptyMessage: "MLB ballpark data is coming soon.",
        },
      },
    ],
    faqs: [
      {
        q: "Do MLB ballparks have a clear bag policy?",
        a: has
          ? clear.length + " of " + mlb.length + " MLB ballparks use a clear bag policy. The rest allow standard bags within a size limit. Check the ballpark page for exact dimensions."
          : "Some MLB ballparks use clear bag policies and others allow standard bags within a size limit. Check the ballpark page for exact dimensions.",
      },
      {
        q: "Can I bring outside food into an MLB ballpark?",
        a: "Many MLB ballparks allow some outside food, often with limits on size or containers, but some do not. Check the ballpark's official policy before you go.",
      },
      {
        q: "Can I bring a water bottle into an MLB ballpark?",
        a: "Many ballparks allow a factory-sealed plastic water bottle, and some allow empty reusable bottles. The table above lists each ballpark's water bottle rule.",
      },
      {
        q: "Can I bring a backpack to a baseball game?",
        a: "It depends on the ballpark. Some allow backpacks within a size limit, sometimes only if clear, while others ban them. Check the ballpark page.",
      },
    ],
  };
}

// ---------------------------------------------------------------- portable chargers
type ItemKey = "portableChargers" | "waterBottles";

function itemGuideSections(key: ItemKey, label: string): { sections: GuideSection[]; counts: Record<League, Record<ItemStatus, number>> } {
  const counts = {} as Record<League, Record<ItemStatus, number>>;
  const sections: GuideSection[] = [];
  for (const l of LEAGUE_ORDER) {
    const list = venuesByLeague(l);
    if (!list.length) continue;
    counts[l] = { ...countBy(list, (v) => v.items[key].status, ITEM_STATUSES) };
    const c = counts[l];
    sections.push({
      id: l.toLowerCase() + "-table",
      title: label + " at " + l + " " + leagueVenueNoun(l),
      paragraphs: [
        "Of " + list.length + " " + l + " " + leagueVenueNoun(l) + ": " + c.allowed + " say allowed, " + c.restricted + " restricted, " + c.prohibited + " prohibited, and " + c["not-stated"] + " do not state a rule on the official page we checked.",
      ],
      table: {
        id: l.toLowerCase() + "-" + key,
        title: l + " " + leagueVenueNoun(l),
        columns: [
          { key: "status", label: label },
          { key: "note", label: "Details" },
        ],
        rows: list.map((v) => ({
          venue: v,
          cells: {
            status: { kind: "status", status: v.items[key].status },
            note: { kind: "text", text: v.items[key].note },
          },
        })),
      },
    });
  }
  return { sections, counts };
}

function chargerGuide(): Guide {
  const { sections } = itemGuideSections("portableChargers", "Portable chargers");
  const all = allVenues();
  const rentals = all.filter((v) => /rent|kiosk|chargefuze|charging station/i.test(v.items.portableChargers.note));
  const allowed = all.filter((v) => v.items.portableChargers.status === "allowed");
  const restricted = all.filter((v) => v.items.portableChargers.status === "restricted");
  const prohibited = all.filter((v) => v.items.portableChargers.status === "prohibited");

  return {
    slug: "portable-charger-stadium-rules",
    shortTitle: "Portable Charger Rules",
    title: "Are Portable Chargers Allowed at Stadiums? Power Bank Rules",
    h1: "Can You Bring a Portable Charger to a Stadium or Arena?",
    description:
      "Usually yes if it fits in your approved bag. See which " +
      leagueListSummary() +
      " venues allow portable chargers or power banks, which restrict them, and where you can rent one.",
    intro: [
      "Most venues do not publish a specific portable charger rule. When they do not, the safe assumption is that a small power bank is fine as long as it fits inside your approved bag and passes screening. This guide lists what each venue's official page says.",
    ],
    sections: [
      {
        id: "summary",
        title: "Quick summary",
        paragraphs: [
          "Across " + all.length + " venues, " + allowed.length + " explicitly allow portable chargers, " + restricted.length + (restricted.length === 1 ? " restricts" : " restrict") + " them, " + prohibited.length + " prohibit them, and " + (all.length - allowed.length - restricted.length - prohibited.length) + " do not state a rule.",
        ],
        bullets: [
          "Keep the charger in your approved bag so it can be screened with everything else.",
          "Large power stations, jump starters and tool batteries are often treated differently from small phone chargers.",
          "If your phone dies, many venues rent portable chargers from kiosks inside.",
        ],
        groups: rentals.length ? [{ title: "Venues that mention charger rentals or charging stations (" + rentals.length + ")", venues: rentals }] : undefined,
      },
      ...sections,
    ],
    faqs: [
      {
        q: "Can I bring a portable charger into a stadium?",
        a: "Usually yes, if it fits in your approved bag, but many venues do not state a rule. Check the venue's row in the tables above and its official page.",
      },
      {
        q: "Are power banks allowed at NFL games?",
        a: "Small power banks are generally allowed if they fit in your clear bag or clutch. Some NFL stadiums publish specific rules, listed in the NFL table above.",
      },
      {
        q: "Can I rent a portable charger at a stadium or arena?",
        a: rentals.length
          ? "Yes, at a number of venues. " + plural(rentals.length, "venue") + " in our directory mention charger rentals or charging stations, including " + names(rentals.slice(0, 4)) + "."
          : "Some venues rent portable chargers from kiosks inside. Check the venue page for details.",
      },
    ],
  };
}

// ---------------------------------------------------------------- cashless
function cashlessGuide(): Guide {
  const all = allVenues();
  const cashless = all.filter((v) => v.cashless.status === "cashless");
  const unknown = all.filter((v) => v.cashless.status !== "cashless");
  const reverse = cashless.filter((v) => /reverse atm|cash-to-card|cash to card|ready credit|prepaid/i.test(v.cashless.note));

  const sections: GuideSection[] = [
    {
      id: "summary",
      title: "How many venues are cashless?",
      paragraphs: [
        cashless.length + " of " + all.length + " venues are confirmed cashless on their official pages" + (leagueBreakdown(cashless) ? " (" + leagueBreakdown(cashless) + ")" : "") + ". The other " + unknown.length + " do not confirm cashless status, so bring a card or mobile wallet either way.",
      ],
    },
    {
      id: "reverse-atm",
      title: "What to do if you only have cash: reverse ATMs",
      paragraphs: [
        "Many cashless venues have reverse ATMs, also called cash-to-card kiosks. You insert cash and receive a prepaid debit card for the same amount, which you can use at concessions and team stores. Some kiosks charge a fee or have a maximum amount, so check the signage.",
      ],
      groups: reverse.length ? [{ title: "Cashless venues that mention reverse ATMs or cash-to-card kiosks (" + reverse.length + ")", venues: reverse }] : undefined,
    },
  ];

  for (const l of LEAGUE_ORDER) {
    const list = venuesByLeague(l);
    if (!list.length) continue;
    const n = list.filter((v) => v.cashless.status === "cashless").length;
    sections.push({
      id: l.toLowerCase() + "-cashless",
      title: "Cashless " + l + " " + leagueVenueNoun(l),
      paragraphs: [n + " of " + list.length + " " + l + " " + leagueVenueNoun(l) + " are confirmed cashless."],
      table: {
        id: l.toLowerCase() + "-cashless-table",
        title: l + " " + leagueVenueNoun(l),
        columns: [
          { key: "status", label: "Cashless status" },
          { key: "note", label: "Details" },
        ],
        rows: list.map((v) => ({
          venue: v,
          cells: {
            status: { kind: "cashless", cashless: v.cashless.status === "cashless" },
            note: { kind: "text", text: v.cashless.note },
          },
        })),
      },
    });
  }

  return {
    slug: "cashless-stadiums-and-arenas",
    shortTitle: "Cashless Stadiums & Arenas",
    title: "Are Stadiums Cashless? Which Venues Don't Take Cash",
    h1: "Cashless Stadiums & Arenas Guide",
    description:
      "Most major stadiums take only cards and mobile pay. See which " +
      leagueListSummary() +
      " venues are cashless, what to bring instead of cash, and how reverse ATMs work.",
    intro: [
      "Most major stadiums and arenas now take only cards and mobile payments. This guide lists which venues are confirmed cashless, explains reverse ATMs for fans who carry cash, and links to every venue page.",
    ],
    sections,
    faqs: [
      {
        q: "Are stadiums cashless?",
        a: cashless.length + " of the " + all.length + " venues in our directory are confirmed cashless. Even where cashless status is not confirmed, card and mobile payments are accepted everywhere.",
      },
      {
        q: "What is a reverse ATM?",
        a: "A reverse ATM, or cash-to-card kiosk, converts cash into a prepaid debit card that you can spend at a cashless venue.",
      },
      {
        q: "Can I pay with Apple Pay or Google Pay at a cashless stadium?",
        a: "Cashless venues generally accept major credit and debit cards and mobile wallets such as Apple Pay and Google Pay. Check the venue page for details.",
      },
    ],
  };
}

// ---------------------------------------------------------------- water bottles
function waterGuide(): Guide {
  const { sections } = itemGuideSections("waterBottles", "Water bottles");
  const all = allVenues();
  const c = { ...countBy(all, (v) => v.items.waterBottles.status, ITEM_STATUSES) };

  return {
    slug: "stadium-water-bottle-rules",
    shortTitle: "Water Bottle Rules",
    title: "Can You Bring a Water Bottle Into a Stadium?",
    h1: "Stadium & Arena Water Bottle Policies",
    description:
      "Some stadiums allow a sealed bottle, some allow an empty reusable, and others ban outside bottles. Compare " +
      leagueListSummary() +
      " water bottle rules venue by venue.",
    intro: [
      "Water bottle rules vary more than almost any other item. Some venues allow one factory-sealed plastic bottle, some allow an empty reusable bottle you can refill at a fountain, and others ban outside bottles entirely. This guide compares every venue.",
    ],
    sections: [
      {
        id: "types",
        title: "The three common water bottle rules",
        bullets: [
          "Factory-sealed: one (sometimes two) unopened plastic bottles, often capped at 16.9 to 24 oz. Common at NFL stadiums that allow any outside water.",
          "Empty reusable: an empty plastic or soft-sided bottle, sometimes with a size limit, that you fill at water fountains or refill stations.",
          "No outside bottles: all outside beverages and containers are prohibited.",
          "Glass bottles, and often metal ones, are commonly banned even where plastic bottles are allowed. Check the details for your venue.",
        ],
        paragraphs: [
          "Across " + all.length + " venues: " + c.allowed + " allow water bottles, " + c.restricted + " allow them with restrictions, " + c.prohibited + " prohibit them, and " + c["not-stated"] + " do not state a rule on the official page we checked.",
        ],
      },
      ...sections,
    ],
    faqs: [
      {
        q: "Can I bring a water bottle into a stadium?",
        a: "It depends on the venue. Some allow a factory-sealed plastic bottle, some allow an empty reusable bottle, and others prohibit outside bottles. Check the venue's row above.",
      },
      {
        q: "Can I bring an empty water bottle to a game?",
        a: "Some venues allow an empty plastic or soft-sided bottle that you can refill inside, while others do not allow outside bottles at all. See the venue tables above.",
      },
      {
        q: "Are metal water bottles allowed at stadiums?",
        a: "Often no. Many venues that allow plastic bottles ban metal or glass bottles. Check the details column for your venue.",
      },
    ],
  };
}

export const GUIDE_SLUGS = [
  "nfl-clear-bag-policy",
  "nba-bag-policies",
  "mlb-bag-policies",
  "portable-charger-stadium-rules",
  "cashless-stadiums-and-arenas",
  "stadium-water-bottle-rules",
] as const;

/** Built at render time from venues.json, so newly merged venues appear automatically. */
export function getGuides(): Guide[] {
  return [nflClearBagGuide(), nbaGuide(), mlbGuide(), chargerGuide(), cashlessGuide(), waterGuide()];
}

export function getGuide(slug: string): Guide | undefined {
  return getGuides().find((g) => g.slug === slug);
}

export { BAG_VERDICT_LABELS };
