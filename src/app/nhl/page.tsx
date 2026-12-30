import type { Metadata } from "next";
import { LeagueIndex } from "@/components/LeagueIndex";
import { venueCount } from "@/lib/venues";

export const metadata: Metadata = {
  title: "NHL Arena Bag Policies & Game-Day Rules",
  description:
    venueCount("NHL") === 1
      ? "Bag policy, max bag size, prohibited items, cashless rules, parking and transit for the NHL arena in this directory."
      : `Bag policy, max bag size, prohibited items, cashless rules, parking and transit for ${venueCount("NHL")} NHL arenas.`,
  alternates: { canonical: "/nhl" },
  openGraph: {
    title: "NHL Arena Bag Policies & Game-Day Rules",
    description:
      venueCount("NHL") === 1
        ? "Bag policies and game-day rules for the NHL arena in this directory."
        : `Bag policies and game-day rules for ${venueCount("NHL")} NHL arenas.`,
    url: "/nhl",
  },
};

export default function NhlPage() {
  return <LeagueIndex league="NHL" />;
}
