import Link from "next/link";
import { activeLeagues, latestVerified, leagueListSummary, leagueVenueNoun, venueCount, verifiedDate } from "@/lib/venues";

export function Footer() {
  const leagues = activeLeagues();
  const summary = leagues.map((l) => {
    const n = venueCount(l);
    return n + " " + l + " " + leagueVenueNoun(l, n !== 1);
  });
  const summaryText =
    summary.length <= 1 ? summary.join("") : summary.length === 2 ? summary.join(" and ") : summary.slice(0, -1).join(", ") + " and " + summary.at(-1);
  return (
    <footer className="mt-12 border-t-4 border-ink bg-white">
      <div className="mx-auto max-w-6xl space-y-2 px-4 py-6 text-sm text-neutral-700">
        <p className="font-bold text-ink">GameDay Rules</p>
        <p>
          Bag policies, prohibited items, cashless rules, parking and transit for {summaryText}. Last checked{" "}
          {verifiedDate(latestVerified())}.
        </p>
        <p>
          Policies change and can vary by event. Always confirm with the venue&apos;s official page, linked on every venue
          page, before you go. GameDay Rules is an independent reference and is not affiliated with the {leagueListSummary()}{" "}
          or any team.
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-1 pt-1 font-semibold">
          <Link href="/" className="underline">All venues</Link>
          {leagues.map((l) => (
            <Link key={l} href={"/" + l.toLowerCase()} className="underline">
              {l} {leagueVenueNoun(l)}
            </Link>
          ))}
          <Link href="/guides" className="underline">Guides</Link>
        </p>
      </div>
    </footer>
  );
}
