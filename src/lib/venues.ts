import data from "@/data/venues.json";
import type { BagPolicyVerdict, League, Venue } from "@/data/types";

export const venues = data as Venue[];

export const SITE_NAME = "GameDay Rules";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gamedayrules.vercel.app").replace(/\/$/, "");
export const SITE_DESCRIPTION =
  "Bag policies, prohibited items, cashless rules, parking and transit for every NFL stadium and NBA arena. Checked against official venue pages.";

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
  return `${months[(m ?? 1) - 1]} ${y}`;
}

/** "2026-12-23" -> "Dec 23, 2026" */
export function verifiedDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[(m ?? 1) - 1]} ${d}, ${y}`;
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
  return `${v.city}, ${v.state}`;
}
