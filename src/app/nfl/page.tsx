import type { Metadata } from "next";
import { LeagueIndex } from "@/components/LeagueIndex";
import { venueCount } from "@/lib/venues";

export const metadata: Metadata = {
  title: "NFL Stadium Bag Policies & Game-Day Rules",
  description: `Clear bag policy, max bag size, prohibited items, cashless rules, parking and transit for all ${venueCount(
    "NFL",
  )} NFL stadiums.`,
  alternates: { canonical: "/nfl" },
  openGraph: {
    title: "NFL Stadium Bag Policies & Game-Day Rules",
    description: `Bag policies and game-day rules for all ${venueCount("NFL")} NFL stadiums.`,
    url: "/nfl",
  },
};

export default function NflPage() {
  return <LeagueIndex league="NFL" />;
}
