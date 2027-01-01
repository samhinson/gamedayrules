# Verification log

What was checked, when, against which official page, and what is still open. Newest first. Read this before rechecking or changing venue data, and add an entry after each pass.

## 2027-01-01: cashless and water bottle rules, all 97 venues

**Why:** the cashless and water bottle guide titles use `SITE_YEAR`, and the earlier 2027 recheck ([PR 3](https://github.com/samhinson/gamedayrules/pull/3)) covered bag policies.

**Scope:** only `cashless` and `items.waterBottles` in `src/data/venues.json`. Bag policies and other fields were not rechecked. No `lastVerified` dates were changed.

**Method:** compared stored notes with live official venue, team or league pages. 96 of 97 venues were read live; the exception is Benchmark International Arena (below).

**Result:** commit `d287cf8`. Cashless: 93 confirmed, 4 not confirmed. Water bottles: 64 restricted, 30 prohibited, 2 allowed, 1 not stated.

### Changed

| Venue | Change | Source |
| --- | --- | --- |
| Gainbridge Fieldhouse | Water: prohibited → restricted. One empty plastic refillable bottle, 32 oz or less | [A-Z guide](https://www.gainbridgefieldhouse.com/plan-your-visit/a-z-guide) |
| Arrowhead Stadium | Now confirmed cashless | [Know before you go](https://www.arrowheadstadiumkc.com/plan-your-visit/know-before-you-go) |
| Kia Center | Now confirmed cashless inside the arena; box office takes cash | [Magic FAQ](https://www.nba.com/magic/frequently-asked-questions), [box office](https://www.kiacenter.com/box-office) |
| U.S. Bank Stadium | Water: Vikings games separated from other events | [A-Z guide](https://www.usbankstadium.com/plan-your-visit/a-z-guide) |
| Hard Rock Stadium | Water: added that reusable bottles are not permitted | [A-Z guide](https://www.hardrockstadium.com/a-z-guide/) |
| American Family Field | Removed cash-to-card kiosk locations no longer found on official pages | [Access guide](https://www.mlb.com/brewers/ballpark/disability-access-guide) |
| State Farm Stadium | Added cash-to-card ATMs | [A-Z guide](https://www.statefarmstadium.com/a-z-guide) |
| Raymond James Stadium | Added reverse ATMs | [A-Z guide](https://raymondjamesstadium.com/az-guide) |
| Spectrum Center | Added cash-to-card kiosks | [A-Z guide](https://www.spectrumcentercharlotte.com/plan-your-visit/a-z-guide) |
| Tropicana Field | Added reverse ATM locations | [Ballpark guide](https://www.mlb.com/rays/ballpark/information/guide) |
| Chase Center | Still not confirmed; added cash-to-card kiosk details | [2026-27 Warriors guide](https://www.chasecenter.com/news/know-before-you-go-know-before-you-go-2026-27-warriors-season/) |
| Northwest Stadium | Still not confirmed; added that sportsbook beverage service is cashless | [Sportsbook](https://northweststadium.com/sportsbook) |

### Still open

- **Benchmark International Arena:** the site blocks automated reads, so the stored notes were only compared with a search engine's copy. That copy of the [arena guide](https://www.benchmarkintlarena.com/arena-guide/) contradicts itself on metal bottles at Lightning games. Needs a person to check.
- **Sutter Health Park:** cashless and water rules are confirmed. `lastVerified` stays at 2026-12-24 because the bag sizes are in an image on the [security page](https://www.mlb.com/athletics/ballpark/security) that could not be opened.
- **Chase Center and Northwest Stadium:** no current official page found that plainly says the whole venue is cashless.

### Leave as is unless the official page changes

- **Ball Arena and Coors Field** are "not confirmed" on purpose: both officially accept cash at some locations.
- **EverBank Stadium:** official pages disagree on one or two water bottles per person. The stored note says so.
- **United Center:** its own site blocks automated reads. Cashless and no outside food or beverage were confirmed on the [Bulls page](https://www.nba.com/bulls/know-before-you-go).
- **Gainbridge Fieldhouse:** the [prohibited items page](https://www.gainbridgefieldhouse.com/prohibited-items) lists bottles without the exception. The A-Z guide has the exception, so do not change it back from the first page alone.
