// Validates src/data/venues.json before a rebuild.
// Usage: npm run validate:data
import { readFileSync } from "node:fs";

const venues = JSON.parse(readFileSync(new URL("../src/data/venues.json", import.meta.url), "utf8"));
const errors = [];
const slugs = new Set();
const verdicts = new Set(["clear-bag", "small-clutch-only", "small-bag", "size-limited"]);
const itemStatuses = new Set(["allowed", "restricted", "prohibited", "not-stated"]);
const itemKeys = ["portableChargers", "waterBottles", "cameras", "signs", "umbrellas"];

for (const v of venues) {
  const id = v.slug ?? "(missing slug)";
  for (const k of ["slug", "name", "league", "city", "state", "lastVerified"]) {
    if (typeof v[k] !== "string" || !v[k]) errors.push(`${id}: missing ${k}`);
  }
  if (!/^[a-z0-9-]+$/.test(v.slug ?? "")) errors.push(`${id}: slug must be lowercase letters, numbers and hyphens`);
  if (slugs.has(v.slug)) errors.push(`${id}: duplicate slug`);
  slugs.add(v.slug);
  if (!["NFL", "NBA"].includes(v.league)) errors.push(`${id}: league must be NFL or NBA`);
  if (!Array.isArray(v.teams) || v.teams.length === 0) errors.push(`${id}: teams must be a non-empty array`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.lastVerified ?? "")) errors.push(`${id}: lastVerified must be YYYY-MM-DD`);
  const b = v.bagPolicy ?? {};
  if (!verdicts.has(b.verdict)) errors.push(`${id}: invalid bagPolicy.verdict`);
  for (const k of ["label", "maxDimensions", "medicalException", "diaperBagException", "bagCheck"]) {
    if (typeof b[k] !== "string" || !b[k]) errors.push(`${id}: missing bagPolicy.${k}`);
  }
  if (!Array.isArray(b.rules) || b.rules.length === 0) errors.push(`${id}: bagPolicy.rules must be non-empty`);
  for (const k of itemKeys) {
    const r = v.items?.[k];
    if (!r || !itemStatuses.has(r.status) || typeof r.note !== "string") errors.push(`${id}: invalid items.${k}`);
  }
  if (!["cashless", "not-confirmed"].includes(v.cashless?.status)) errors.push(`${id}: invalid cashless.status`);
  if (!Array.isArray(v.parking) || !Array.isArray(v.transit)) errors.push(`${id}: parking and transit must be arrays`);
  if (!/^https?:\/\//.test(v.officialSource?.url ?? "")) errors.push(`${id}: officialSource.url must be a URL`);
}

const nfl = venues.filter((v) => v.league === "NFL").length;
const nba = venues.filter((v) => v.league === "NBA").length;
if (nfl !== 30) errors.push(`Expected 30 NFL stadiums, found ${nfl}`);
if (nba !== 30) errors.push(`Expected 30 NBA arenas, found ${nba}`);

if (errors.length) {
  console.error(`venues.json has ${errors.length} problem(s):`);
  for (const e of errors) console.error(" - " + e);
  process.exit(1);
}
console.log(`venues.json OK: ${venues.length} venues (${nfl} NFL, ${nba} NBA)`);
