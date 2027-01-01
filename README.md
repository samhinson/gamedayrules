# GameDay Rules

A fast, static directory of game-day rules for NFL, NBA, MLB, NHL, NWSL and MLS venues: bag policy, max bag size, medical and diaper bag exceptions, allowed and prohibited items, cashless status, mobile ticketing, parking and transit.

- **Scope:** 30 NFL stadiums, 30 NBA arenas, 30 MLB ballparks, plus the first NHL arenas and NWSL and MLS stadiums. Shared venues are one page each: MetLife Stadium (Giants & Jets), SoFi Stadium (Rams & Chargers), Audi Field (D.C. United & Washington Spirit), and arenas shared by NBA and NHL teams. The Lakers (Crypto.com Arena) and Clippers (Intuit Dome) have separate pages.
- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS. Every page is statically generated at build time.
- **Hosting:** Vercel (free `*.vercel.app` subdomain for now).

## Pages

| Route | What it is |
| --- | --- |
| `/` | Search (team, venue, city), league tabs, bag-policy filters, venue cards |
| `/nfl`, `/nba`, `/mlb`, `/nhl`, `/nwsl`, `/mls` | League index pages |
| `/venues/[slug]` | Venue detail: At a Glance, bag policy, items, cashless & tickets, parking & transit, gate checklist, official source, FAQ + JSON-LD, including concert, purse and diaper-bag questions |
| `/sitemap.xml`, `/robots.txt` | Generated from the venue data |

## Data

All venue data lives in **`src/data/venues.json`**, an array of venue objects. Types are in **`src/data/types.ts`**.

Each venue has:

```jsonc
{
  "slug": "metlife-stadium",
  "name": "MetLife Stadium",
  "league": "NFL",                  // "NFL" | "NBA" | "MLB" | "NHL" | "NWSL" | "MLS"
  "leagues": ["MLS", "NWSL"],       // optional; include when one venue page serves more than one league
  "teams": ["New York Giants", "New York Jets"],
  "city": "East Rutherford",
  "state": "NJ",
  "bagPolicy": {
    "verdict": "clear-bag",        // "clear-bag" | "small-clutch-only" | "small-bag" | "size-limited"
    "label": "Clear bag",          // short badge text
    "maxDimensions": "12\" x 6\" x 12\" clear bag + 4.5\" x 6.5\" clutch",
    "rules": ["..."],
    "medicalException": "...",
    "diaperBagException": "...",
    "bagCheck": "..."
  },
  "items": {
    "portableChargers": { "status": "allowed", "note": "..." },   // status: allowed | restricted | prohibited | not-stated
    "waterBottles": { "status": "...", "note": "..." },
    "cameras": { "status": "...", "note": "..." },
    "signs": { "status": "...", "note": "..." },
    "umbrellas": { "status": "...", "note": "..." }
  },
  "cashless": { "status": "cashless", "note": "..." },          // "cashless" | "not-confirmed"
  "mobileTicketing": { "required": true, "note": "..." },       // true | false | null
  "parking": ["..."],
  "transit": ["..."],
  "officialSource": { "url": "https://...", "label": "..." },
  "lastVerified": "2027-01-01",
  "notes": ["..."]               // optional
}
```

Bag policy verdicts:

- `clear-bag`: NFL-style clear bag policy (clear bag up to 12" x 6" x 12" plus a small clutch). Also used for FedExForum's clear-bag rule.
- `small-clutch-only`: only a small clutch, wristlet or wallet-size bag.
- `small-bag`: small bags up to roughly 10" x 6" x 2" (or similar), no full-size purses or backpacks.
- `size-limited`: bags allowed up to a larger limit such as 14" x 14" x 6".

## Weekly update routine

Start with **`docs/VERIFICATION_LOG.md`**: it records what was last checked, the sources used and what is still open. Add an entry after each pass.

For each venue whose official policy page changed (or on the weekly pass):

1. Open the venue's `officialSource.url` and compare it with the stored fields.
2. Edit only that venue's object in `src/data/venues.json`. Keep the JSON valid (double quotes, no trailing commas).
3. Set its `lastVerified` to the date you checked it, e.g. `"2027-01-01"`. The site shows this as "Verified Jan 2027".
4. For a new calendar year, recheck official bag policies, then set `SITE_YEAR` in `src/config/site.ts`. Search titles use `SITE_YEAR` only for venues whose `lastVerified` is in that year, so an unverified page is not relabeled by a rebuild.
5. Validate and rebuild:

   ```bash
   npm run validate:data
   npm run build
   ```

6. Commit and push. Vercel redeploys automatically from the connected GitHub repo.

To add a venue, append a new object with a unique `slug`; its page, sitemap entry and cards are generated automatically.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Configuration

- `SITE_YEAR` in `src/config/site.ts`: displayed year for search titles. Update it only after the yearly policy recheck. It is not taken from the build date.
- `NEXT_PUBLIC_SITE_URL`: canonical site URL used for metadata, `sitemap.xml` and `robots.txt`. Defaults to `https://gamedayrules.vercel.app`. Set it in Vercel when a custom domain is added.
- `NEXT_PUBLIC_SPOTHERO_AFFILIATE_URL`: SpotHero affiliate URL for the parking slot on venue pages (and the water-bottle and cashless guides). Leave empty to hide the slot.
- `NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG`: Amazon Associates tag for clear-bag / stadium-bag and portable-charger slots on venue pages and bag or charger guides. Leave empty to hide those slots.

Affiliate links use `rel="sponsored nofollow"`. An FTC-style disclosure appears only when at least one slot is rendered.

## Disclaimer

Policies change and can vary by event. Every venue page links to the official source. GameDay Rules is independent and not affiliated with the NFL, NBA, MLB, NHL, NWSL, MLS or any team.
