import Link from "next/link";
import { latestVerified, venueCount, verifiedDate } from "@/lib/venues";

export function Footer() {
  return (
    <footer className="mt-12 border-t-4 border-ink bg-white">
      <div className="mx-auto max-w-6xl space-y-2 px-4 py-6 text-sm text-neutral-700">
        <p className="font-bold text-ink">GameDay Rules</p>
        <p>
          Bag policies, prohibited items, cashless rules, parking and transit for {venueCount("NFL")} NFL stadiums and{" "}
          {venueCount("NBA")} NBA arenas. Last checked {verifiedDate(latestVerified())}.
        </p>
        <p>
          Policies change and can vary by event. Always confirm with the venue&apos;s official page, linked on every venue
          page, before you go. GameDay Rules is an independent reference and is not affiliated with the NFL, NBA or any team.
        </p>
        <p className="flex gap-4 pt-1 font-semibold">
          <Link href="/" className="underline">All venues</Link>
          <Link href="/nfl" className="underline">NFL stadiums</Link>
          <Link href="/nba" className="underline">NBA arenas</Link>
        </p>
      </div>
    </footer>
  );
}
