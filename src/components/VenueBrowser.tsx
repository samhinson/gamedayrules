"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BAG_VERDICT_LABELS, type BagPolicyVerdict, type League, type Venue } from "@/data/types";
import { LEAGUES, leagueCounts, venueInLeague, venueLeagues } from "@/lib/venues";
import { VenueCard } from "./VenueCard";

type LeagueTab = "All" | League;
const LEAGUE_TABS: LeagueTab[] = ["All", ...LEAGUES];
const VERDICTS: BagPolicyVerdict[] = ["clear-bag", "small-clutch-only", "small-bag", "size-limited"];

function norm(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

const TAB_HREF: Record<LeagueTab, string> = {
  All: "/",
  NFL: "/nfl",
  NBA: "/nba",
  MLB: "/mlb",
  NHL: "/nhl",
  NWSL: "/nwsl",
  MLS: "/mls",
};

export function VenueBrowser({
  venues,
  initialLeague = "All",
  counts: countsProp,
}: {
  venues: Venue[];
  initialLeague?: LeagueTab;
  /** League counts across the whole directory (league pages pass global counts). */
  counts?: Record<LeagueTab, number>;
}) {
  const [query, setQuery] = useState("");
  const [league, setLeague] = useState<LeagueTab>(initialLeague);
  const [verdicts, setVerdicts] = useState<BagPolicyVerdict[]>([]);

  const results = useMemo(() => {
    const q = norm(query.trim());
    return venues.filter((v) => {
      if (league !== "All" && !venueInLeague(v, league)) return false;
      if (verdicts.length && !verdicts.includes(v.bagPolicy.verdict)) return false;
      if (!q) return true;
      const hay = norm([v.name, v.city, v.state, ...venueLeagues(v), ...v.teams].join(" "));
      return q.split(/\s+/).every((part) => hay.includes(part));
    });
  }, [venues, query, league, verdicts]);

  function toggleVerdict(v: BagPolicyVerdict) {
    setVerdicts((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]));
  }

  const counts = useMemo(() => {
    if (countsProp) return countsProp;
    return leagueCounts();
  }, [venues, countsProp]);

  return (
    <section aria-label="Find a venue" className="space-y-4">
      <div>
        <label htmlFor="venue-search" className="mb-1 block text-sm font-bold uppercase tracking-wide">
          Search by team, venue or city
        </label>
        <input
          id="venue-search"
          type="search"
          inputMode="search"
          autoComplete="off"
          placeholder="e.g. Lakers, MetLife, Denver"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-md border-2 border-ink bg-white px-4 py-3 text-lg shadow-[3px_3px_0_0_#0b0f14] placeholder:text-neutral-500"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="League" className="flex max-w-full overflow-x-auto rounded-md border-2 border-ink">
          {LEAGUE_TABS.filter((t) => t === "All" || counts[t] > 0 || t === initialLeague).map((t) => {
            const active = league === t;
            return (
              <Link
                key={t}
                role="tab"
                aria-selected={active}
                href={TAB_HREF[t]}
                onClick={(e) => {
                  // On the homepage, switch tabs client-side; on league pages, navigate.
                  if (initialLeague === "All") {
                    e.preventDefault();
                    setLeague(t);
                  }
                }}
                className={`px-4 py-2 text-sm font-black uppercase tracking-wide ${
                  active ? "bg-ink text-white" : "bg-white text-ink hover:bg-neutral-100"
                } border-r-2 border-ink last:border-r-0`}
              >
                {t} <span className="font-mono text-xs opacity-80">({counts[t]})</span>
              </Link>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5" aria-label="Filter by bag policy">
          <span className="mr-1 text-xs font-bold uppercase tracking-wide text-neutral-600">Bag policy:</span>
          {VERDICTS.map((v) => {
            const active = verdicts.includes(v);
            return (
              <button
                key={v}
                type="button"
                aria-pressed={active}
                onClick={() => toggleVerdict(v)}
                className={`rounded-full border-2 px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                  active ? "border-accent bg-accent text-white" : "border-ink bg-white text-ink hover:bg-neutral-100"
                }`}
              >
                {BAG_VERDICT_LABELS[v]}
              </button>
            );
          })}
          {(verdicts.length > 0 || query) && (
            <button
              type="button"
              onClick={() => {
                setVerdicts([]);
                setQuery("");
              }}
              className="px-2 py-1 text-xs font-bold uppercase underline"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <p className="text-sm font-semibold text-neutral-700" aria-live="polite">
        {results.length} {results.length === 1 ? "venue" : "venues"}
      </p>

      {results.length === 0 ? (
        <p className="rounded-md border-2 border-dashed border-neutral-400 bg-white p-6 text-center">
          No venues match. Try a team name like “Jets” or a city like “Boston”.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((v) => (
            <li key={v.slug}>
              <VenueCard venue={v} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
