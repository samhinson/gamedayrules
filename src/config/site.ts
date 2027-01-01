/**
 * Display year for search titles and other year-stamped copy.
 *
 * Set this by hand after the yearly policy check. Do not derive it from the
 * build date: a rebuild must not label unverified venue data with a new year.
 *
 * A venue page uses this year in its title only when `lastVerified` is in
 * SITE_YEAR. Pages that have not been rechecked keep the year they were last
 * verified.
 */
export const SITE_YEAR = 2027;
