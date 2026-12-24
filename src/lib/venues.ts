import data from "@/data/venues.json";
import type { BagPolicyVerdict, League, Venue } from "@/data/types";

export const venues = data as Venue[];

export const SITE_NAME = "GameDay Rules";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gamedayrules.vercel.app").replace(/\/$/, "");

/** Display order for leagues across nav, filters and copy. */
export const LEAGUES: League[] = ["NFL", "NBA", "MLB"];

/** "stadiums" | "arenas" | "ballparks" */
export function leagueVenueNoun(league: League, plural = true): string {
  if (league === "NBA") return plural ? "arenas" : "arena";
  if (league === "MLB") return plural ? "ballparks" : "ballpark";
  return plural ? "stadiums" : "stadium";
}

export function leaguePath(league: League): string {
  return `/` + league.toLowerCase();
}

/** Leagues that currently have at least one venue in venues.json. */
export function activeLeagues(): League[] {
  return LEAGUES.filter((l) => venues.some((v) => v.league === l));
}

function joinList(parts: string[]): string {
  if (parts.length <= 1) return parts.join("");
  if (parts.length === 2) return parts.join(" and ");
  return `` + parts.slice(0, -1).join(", ") + ` and ` + parts.at(-1);
}

/** "30 NFL stadiums, 30 NBA arenas and 30 MLB ballparks" (only leagues with venues). */
export function leagueCountSummary(): string {
  return joinList(activeLeagues().map((l) => `` + venueCount(l) + ` ` + l + ` ` + leagueVenueNoun(l)));
}

/** "NFL, NBA and MLB" (only leagues with venues). */
export function leagueListSummary(): string {
  return joinList(activeLeagues());
}

export const SITE_DESCRIPTION =
  `Bag policies, prohibited items, cashless rules, parking and transit for every ` +
  joinList(activeLeagues().map((l) => `` + l + ` ` + leagueVenueNoun(l, false))) +
  `. Checked against official venue pages.`;

export function getVenue(slug: string): Venue | undefined {
  return venues.find((v) => v.slug === slug);
}

export function venuesByLeague(league: League): Venue[] {
  return venues.filter((v) => v.league === league).sort((a, b) => a.name.localeCompare(b.name));
}

export function venueCount(league?: League): number {
  return league ? venues.filter((v) => v.league === league).length : venues.length;
}

/** "2026-12-23" -> "Dec 2026" */
export function verifiedMonth(iso: string): string {
  const [y, m] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `` + months[(m ?? 1) - 1] + ` ` + y;
}

/** "2026-12-23" -> "Dec 23, 2026" */
export function verifiedDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `` + months[(m ?? 1) - 1] + ` ` + d + `, ` + y;
}

export function latestVerified(): string {
  return venues.map((v) => v.lastVerified).sort().at(-1) ?? "";
}

export const VERDICT_STYLES: Record<BagPolicyVerdict, string> = {
  "clear-bag": "bg-sky-100 text-sky-900 border-sky-700",
  "small-clutch-only": "bg-amber-100 text-amber-950 border-amber-700",
  "small-bag": "bg-orange-100 text-orange-950 border-orange-700",
  "size-limited": "bg-emerald-100 text-emerald-950 border-emerald-700",
};

export function teamList(v: Venue): string {
  return v.teams.join(" & ");
}

export function location(v: Venue): string {
  return `` + v.city + `, ` + v.state;
}
