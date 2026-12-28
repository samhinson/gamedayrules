import type { Metadata } from "next";
import { LeagueIndex } from "@/components/LeagueIndex";
import { venueCount } from "@/lib/venues";

export const metadata: Metadata = {
  title: "NWSL Stadium Bag Policies & Game-Day Rules",
  description:
    venueCount("NWSL") === 1
      ? "Bag policy, max bag size, prohibited items, cashless rules, parking and transit for the NWSL stadium in this directory."
      : `Bag policy, max bag size, prohibited items, cashless rules, parking and transit for ${venueCount("NWSL")} NWSL stadiums.`,
  alternates: { canonical: "/nwsl" },
  openGraph: {
    title: "NWSL Stadium Bag Policies & Game-Day Rules",
    description:
      venueCount("NWSL") === 1
        ? "Bag policies and game-day rules for the NWSL stadium in this directory."
        : `Bag policies and game-day rules for ${venueCount("NWSL")} NWSL stadiums.`,
    url: "/nwsl",
  },
};

export default function NwslPage() {
  return <LeagueIndex league="NWSL" />;
}
