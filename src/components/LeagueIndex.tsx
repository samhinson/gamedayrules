import Link from "next/link";
import type { League } from "@/data/types";
import { VenueBrowser } from "@/components/VenueBrowser";
import { latestVerified, leagueVenueNoun, venueCount, venuesByLeague, verifiedMonth } from "@/lib/venues";

export function LeagueIndex({ league }: { league: League }) {
  const list = venuesByLeague(league);
  const kind = leagueVenueNoun(league);
  const Kind = kind === "stadiums" ? "Stadium" : kind === "arenas" ? "Arena" : "Ballpark";
  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link href="/" className="underline">All venues</Link> <span aria-hidden>/</span> {league}
      </nav>
      <section className="space-y-2">
        <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
          {league} {Kind} Bag Policies &amp; Game-Day Rules
        </h1>
        <p className="max-w-3xl text-neutral-800">
          {venueCount(league)} {league} {kind}. Bag policy, max bag size, allowed and prohibited items, cashless status,
          parking and transit for each. <span className="font-semibold">Verified {verifiedMonth(latestVerified())}.</span>
        </p>
      </section>
      <VenueBrowser
        venues={list}
        initialLeague={league}
        counts={{ All: venueCount(), NFL: venueCount("NFL"), NBA: venueCount("NBA"), MLB: venueCount("MLB") }}
      />
    </div>
  );
}
