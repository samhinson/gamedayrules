// Validates src/data/venues.json before a rebuild.
// Usage: npm run validate:data
import { readFileSync } from "node:fs";

const venues = JSON.parse(readFileSync(new URL("../src/data/venues.json", import.meta.url), "utf8"));
const errors = [];
const slugs = new Set();
const leagues = ["NFL", "NBA", "MLB", "NHL", "NWSL", "MLS"];
const verdicts = new Set(["clear-bag", "small-clutch-only", "small-bag", "size-limited"]);
const itemStatuses = new Set(["allowed", "restricted", "prohibited", "not-stated"]);
const itemKeys = ["portableChargers", "waterBottles", "cameras", "signs", "umbrellas"];

if (!Array.isArray(venues)) {
  console.error("venues.json must be an array of venues");
  process.exit(1);
}

for (const v of venues) {
  const id = v.slug ?? "(missing slug)";
  for (const k of ["slug", "name", "league", "city", "state", "lastVerified"]) {
    if (typeof v[k] !== "string" || !v[k]) errors.push(id + ": missing " + k);
  }
  if (!/^[a-z0-9-]+$/.test(v.slug ?? "")) errors.push(id + ": slug must be lowercase letters, numbers and hyphens");
  if (slugs.has(v.slug)) errors.push(id + ": duplicate slug");
  slugs.add(v.slug);
  if (!leagues.includes(v.league)) errors.push(id + ": league must be NFL, NBA, MLB, NHL, NWSL or MLS");
  if (v.leagues !== undefined) {
    if (!Array.isArray(v.leagues) || v.leagues.length === 0) errors.push(id + ": leagues must be a non-empty array when present");
    else {
      const seen = new Set();
      for (const l of v.leagues) {
        if (!leagues.includes(l)) errors.push(id + ": leagues contains invalid league " + l);
        if (seen.has(l)) errors.push(id + ": duplicate league " + l);
        seen.add(l);
      }
      if (!v.leagues.includes(v.league)) errors.push(id + ": leagues must include the primary league");
    }
  }
  if (!Array.isArray(v.teams) || v.teams.length === 0) errors.push(id + ": teams must be a non-empty array");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.lastVerified ?? "")) errors.push(id + ": lastVerified must be YYYY-MM-DD");
  const b = v.bagPolicy ?? {};
  if (!verdicts.has(b.verdict)) errors.push(id + ": invalid bagPolicy.verdict");
  for (const k of ["label", "maxDimensions", "medicalException", "diaperBagException", "bagCheck"]) {
    if (typeof b[k] !== "string" || !b[k]) errors.push(id + ": missing bagPolicy." + k);
  }
  if (!Array.isArray(b.rules) || b.rules.length === 0) errors.push(id + ": bagPolicy.rules must be non-empty");
  for (const k of itemKeys) {
    const r = v.items?.[k];
    if (!r || !itemStatuses.has(r.status) || typeof r.note !== "string") errors.push(id + ": invalid items." + k);
  }
  if (!["cashless", "not-confirmed"].includes(v.cashless?.status)) errors.push(id + ": invalid cashless.status");
  const mt = v.mobileTicketing;
  if (!mt || typeof mt.note !== "string" || !(mt.required === null || typeof mt.required === "boolean"))
    errors.push(id + ": invalid mobileTicketing (required must be true, false or null)");
  if (!Array.isArray(v.parking) || !Array.isArray(v.transit)) errors.push(id + ": parking and transit must be arrays");
  if (!/^https?:\/\//.test(v.officialSource?.url ?? "")) errors.push(id + ": officialSource.url must be a URL");
  for (const k of ["pursePolicy", "concertBagPolicy"]) {
    if (v[k] !== undefined && (typeof v[k] !== "string" || !v[k])) errors.push(id + ": " + k + " must be a non-empty string when present");
  }
}

const venueLeagues = (v) => (Array.isArray(v.leagues) && v.leagues.length ? v.leagues : [v.league]);
const count = (league) => venues.filter((v) => venueLeagues(v).includes(league)).length;
const nfl = count("NFL");
const nba = count("NBA");
const mlb = count("MLB");
const nhl = count("NHL");
const nwsl = count("NWSL");
const mls = count("MLS");
if (nfl !== 30) errors.push("Expected 30 NFL stadiums, found " + nfl);
if (nba !== 30) errors.push("Expected 30 NBA arenas, found " + nba);
// MLB is optional until the ballparks are merged; once present it may grow toward (and must not exceed) 30.
if (mlb > 30) errors.push("Expected at most 30 MLB ballparks, found " + mlb);
// NHL starts with a partial directory and can grow to all 32 arenas.
if (nhl > 32) errors.push("Expected at most 32 NHL arenas, found " + nhl);
// NWSL and MLS start small; shared venues count toward each listed league without duplicating pages.
if (nwsl > 20) errors.push("Expected at most 20 NWSL stadiums, found " + nwsl);
if (mls > 30) errors.push("Expected at most 30 MLS stadiums, found " + mls);

if (errors.length) {
  console.error("venues.json has " + errors.length + " problem(s):");
  for (const e of errors) console.error(" - " + e);
  process.exit(1);
}
console.log(
  "venues.json OK: " +
    venues.length +
    " venues (" +
    nfl +
    " NFL, " +
    nba +
    " NBA, " +
    mlb +
    " MLB, " +
    nhl +
    " NHL, " +
    nwsl +
    " NWSL, " +
    mls +
    " MLS)",
);
