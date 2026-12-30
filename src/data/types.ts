export type League = "NFL" | "NBA" | "MLB" | "NHL" | "NWSL" | "MLS";

/**
 * Bag policy verdict used for badges and quick filters.
 * - clear-bag:         NFL-style policy. Larger bags must be clear (max 12" x 6" x 12"), plus a small clutch.
 * - small-clutch-only: Only a small clutch / wristlet / wallet-size bag (roughly 7" x 5" or smaller). No larger bags.
 * - small-bag:         Small non-clear bags allowed (e.g. up to 10" x 6" x 2" or 6" x 9" x 2"), but no full-size purses/backpacks.
 * - size-limited:      Bags/purses allowed up to a larger limit (e.g. 14" x 14" x 6" or 12" x 12" x 6"). Backpacks usually banned.
 */
export type BagPolicyVerdict = "clear-bag" | "small-clutch-only" | "small-bag" | "size-limited";

export type CashlessStatus = "cashless" | "not-confirmed";

export type ItemStatus = "allowed" | "restricted" | "prohibited" | "not-stated";

export interface ItemRule {
  status: ItemStatus;
  note: string;
}

export interface Venue {
  slug: string;
  name: string;
  /** Primary league used for breadcrumbs and the default league page. */
  league: League;
  /**
   * All leagues that use this venue. Omit when the venue belongs only to `league`.
   * Shared venues stay one page and appear on each listed league index.
   */
  leagues?: League[];
  teams: string[];
  city: string;
  state: string;
  bagPolicy: {
    verdict: BagPolicyVerdict;
    /** Short human label, e.g. "Clear bag only" */
    label: string;
    /** Max bag dimensions a typical fan can bring, e.g. '12" x 6" x 12" clear bag' */
    maxDimensions: string;
    /** Exact rules, plain language. */
    rules: string[];
    medicalException: string;
    diaperBagException: string;
    bagCheck: string;
  };
  items: {
    portableChargers: ItemRule;
    waterBottles: ItemRule;
    cameras: ItemRule;
    signs: ItemRule;
    umbrellas: ItemRule;
  };
  cashless: {
    status: CashlessStatus;
    note: string;
  };
  mobileTicketing: {
    required: boolean | null;
    note: string;
  };
  parking: string[];
  transit: string[];
  officialSource: {
    url: string;
    label: string;
  };
  /** ISO date (YYYY-MM-DD) the venue's official policy was last checked. */
  lastVerified: string;
  /** Optional caveats, e.g. "Policy varies by event". */
  notes?: string[];
  /**
   * Official wording about purses, if the checked source states a purse rule.
   * Omit when the official page does not mention purses.
   */
  pursePolicy?: string;
  /**
   * Official wording about concerts or other non-league events.
   * Omit when a separate concert bag policy could not be verified.
   */
  concertBagPolicy?: string;
}

export const BAG_VERDICT_LABELS: Record<BagPolicyVerdict, string> = {
  "clear-bag": "Clear bag",
  "small-clutch-only": "Small clutch only",
  "small-bag": "Small bags only",
  "size-limited": "Size-limited bags",
};
