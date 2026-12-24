import type { Venue } from "@/data/types";
import { VenueCard } from "./VenueCard";

export function VenueGrid({ venues }: { venues: Venue[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {venues.map((v) => (
        <li key={v.slug}>
          <VenueCard venue={v} />
        </li>
      ))}
    </ul>
  );
}
