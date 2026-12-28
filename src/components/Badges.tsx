import { BAG_VERDICT_LABELS, type Venue } from "@/data/types";
import { VERDICT_STYLES, leagueLabel, verifiedMonth } from "@/lib/venues";

export function BagBadge({ venue }: { venue: Venue }) {
  const { verdict, label } = venue.bagPolicy;
  return (
    <span className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-bold uppercase tracking-wide ${VERDICT_STYLES[verdict]}`}>
      {label || BAG_VERDICT_LABELS[verdict]}
    </span>
  );
}

export function CashlessBadge({ venue }: { venue: Venue }) {
  if (venue.cashless.status === "cashless") {
    return (
      <span className="inline-flex items-center rounded border border-neutral-800 bg-neutral-900 px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
        Cashless
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded border border-neutral-400 bg-white px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-neutral-600">
      Cash: check venue
    </span>
  );
}

export function VerifiedBadge({ venue }: { venue: Venue }) {
  return (
    <span className="inline-flex items-center gap-1 rounded border border-green-700 bg-green-50 px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-green-900">
      <span aria-hidden>✓</span> Verified {verifiedMonth(venue.lastVerified)}
    </span>
  );
}

export function LeagueBadge({ venue }: { venue: Venue }) {
  return (
    <span className="inline-flex items-center rounded bg-ink px-2 py-0.5 text-xs font-black uppercase tracking-wider text-white">
      {leagueLabel(venue)}
    </span>
  );
}
