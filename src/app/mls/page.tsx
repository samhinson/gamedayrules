import type { Metadata } from "next";
import { LeagueIndex } from "@/components/LeagueIndex";
import { venueCount } from "@/lib/venues";

export const metadata: Metadata = {
  title: "MLS Stadium Bag Policies & Game-Day Rules",
  description:
    venueCount("MLS") === 1
      ? "Bag policy, max bag size, prohibited items, cashless rules, parking and transit for the MLS stadium in this directory."
      : `Bag policy, max bag size, prohibited items, cashless rules, parking and transit for ${venueCount("MLS")} MLS stadiums.`,
  alternates: { canonical: "/mls" },
  openGraph: {
    title: "MLS Stadium Bag Policies & Game-Day Rules",
    description:
      venueCount("MLS") === 1
        ? "Bag policies and game-day rules for the MLS stadium in this directory."
        : `Bag policies and game-day rules for ${venueCount("MLS")} MLS stadiums.`,
    url: "/mls",
  },
};

export default function MlsPage() {
  return <LeagueIndex league="MLS" />;
}
