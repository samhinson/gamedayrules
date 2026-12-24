import type { Metadata } from "next";
import { LeagueIndex } from "@/components/LeagueIndex";
import { venueCount } from "@/lib/venues";

export const metadata: Metadata = {
  title: "NBA Arena Bag Policies & Game-Day Rules",
  description: `Bag policy, max bag size, prohibited items, cashless rules, parking and transit for all ${venueCount(
    "NBA",
  )} NBA arenas.`,
  alternates: { canonical: "/nba" },
  openGraph: {
    title: "NBA Arena Bag Policies & Game-Day Rules",
    description: `Bag policies and game-day rules for all ${venueCount("NBA")} NBA arenas.`,
    url: "/nba",
  },
};

export default function NbaPage() {
  return <LeagueIndex league="NBA" />;
}
