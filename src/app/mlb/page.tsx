import type { Metadata } from "next";
import { LeagueIndex } from "@/components/LeagueIndex";
import { venueCount } from "@/lib/venues";

export const metadata: Metadata = {
  title: "MLB Ballpark Bag Policies & Game-Day Rules",
  description: (venueCount("MLB") ? "Bag policy, max bag size, prohibited items, cashless rules, parking and transit for all " + venueCount("MLB") + " MLB ballparks." : "Bag policy, max bag size, prohibited items, cashless rules, parking and transit for MLB ballparks."),
  alternates: { canonical: "/mlb" },
  openGraph: {
    title: "MLB Ballpark Bag Policies & Game-Day Rules",
    description: (venueCount("MLB") ? "Bag policies and game-day rules for all " + venueCount("MLB") + " MLB ballparks." : "Bag policies and game-day rules for MLB ballparks."),
    url: "/mlb",
  },
};

export default function MlbPage() {
  return <LeagueIndex league="MLB" />;
}
