import Link from "next/link";
import type { Venue } from "@/data/types";
import { location, teamList } from "@/lib/venues";
import { BagBadge, CashlessBadge, LeagueBadge, VerifiedBadge } from "./Badges";

export function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Link
      href={`/venues/${venue.slug}`}
      className="group flex h-full flex-col gap-3 rounded-md border-2 border-ink bg-white p-4 shadow-[3px_3px_0_0_#0b0f14] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#0b0f14]"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-black leading-tight group-hover:underline">{venue.name}</h3>
          <p className="text-sm font-semibold text-neutral-700">{teamList(venue)}</p>
          <p className="text-sm text-neutral-600">{location(venue)}</p>
        </div>
        <LeagueBadge venue={venue} />
      </div>
      <dl className="rounded border border-line bg-paper px-3 py-2 text-sm">
        <dt className="text-xs font-bold uppercase tracking-wide text-neutral-600">Max bag</dt>
        <dd className="font-mono text-[15px] font-bold">{venue.bagPolicy.maxDimensions}</dd>
      </dl>
      <div className="mt-auto flex flex-wrap gap-1.5">
        <BagBadge venue={venue} />
        <CashlessBadge venue={venue} />
        <VerifiedBadge venue={venue} />
      </div>
    </Link>
  );
}
