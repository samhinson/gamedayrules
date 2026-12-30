import type { Venue } from "@/data/types";
import { verifiedMonth } from "@/lib/venues";

const TITLE_MIN = 45;
const TITLE_MAX = 60;
const DESC_MIN = 140;
const DESC_MAX = 155;

/** Hand-tuned SERP titles for high-impression pages when the template is weak. */
const VENUE_TITLE_OVERRIDES: Record<string, string> = {
  "arrowhead-stadium": "Arrowhead Stadium Bag Policy: 12x6x12 Clear Bag 2026",
  "td-garden": "TD Garden Bag Policy: 6x4x1.5 Small Clutch Only 2026",
  "chase-center": "Chase Center Bag Policy: Bags up to 14x14x6 2026",
  "mercedes-benz-stadium": "Mercedes-Benz Stadium Bag Policy: Clear 12x6x12 2026",
  "ball-arena": "Ball Arena Bag Policy: 4x6x1.5 Clutch Only 2026",
  "kaseya-center": "Kaseya Center Bag Policy: 10x6x2 Bags Only 2026",
  "ford-field": "Ford Field Bag Policy: 12x6x12 Clear Bag 2026",
  "acrisure-stadium": "Acrisure Stadium Bag Policy: Clear Bags & Concerts",
  "toyota-center": "Toyota Center Bag Policy: 10x6x2 Bags & Concerts",
  "madison-square-garden": "Madison Square Garden Bag Policy: 22x14x9 Bags 2026",
  "target-center": "Target Center Bag Policy: 5x9 Clutch Only 2026",
};

const VENUE_DESCRIPTION_OVERRIDES: Record<string, string> = {
  "arrowhead-stadium":
    'Arrowhead Stadium bag policy: clear bag required, max 12" x 6" x 12", plus a 4.5" x 6.5" clutch. Regular purses are not allowed. Verified Dec 2026.',
  "td-garden":
    'TD Garden bag policy: small bags, clutches and wristlets only, max 6" x 4" x 1.5". Larger bags are not allowed. Concerts may differ. Verified Dec 2026.',
  "chase-center":
    'Chase Center bag policy: bags and purses up to 14" x 14" x 6". Bags need not be clear. Backpacks are not permitted. Concert pages repeat this rule.',
  "mercedes-benz-stadium":
    'Mercedes-Benz Stadium bag policy: clear bag required, max 12" x 6" x 12", plus a 4.5" x 6.5" clutch. Concert pages list the same rules. Verified 2026.',
  "ball-arena":
    'Ball Arena bag policy: clutches, wristlets and fanny packs 4" x 6" x 1.5" or smaller. Bags and purses are not allowed. Same rule for most events. 2026.',
  "kaseya-center":
    'Kaseya Center bag policy: only bags not exceeding 10" x 6" x 2". Larger bags, purses and backpacks are prohibited. Medical and infant bags allowed. 2026.',
  "ford-field":
    'Ford Field bag policy: clear bag required, max 12" x 6" x 12", plus a 4.5" x 6.5" clutch. Regular purses and backpacks are not allowed. Verified 2026.',
  "acrisure-stadium":
    'Acrisure Stadium bag policy: clear bag required, max 12" x 6" x 12", plus a 4.5" x 6.5" clutch. Concert pages use the same NFL clear-bag rule. 2026.',
  "toyota-center":
    'Toyota Center bag policy: bags no larger than 10" x 6" x 2". Concerts use the same size limit. Rockets games require designated bag entrances. 2026.',
  "madison-square-garden":
    'Madison Square Garden bag policy: bags need not be clear, but oversized bags larger than 22" x 14" x 9" are prohibited. All bags are X-ray screened. 2026.',
  "target-center":
    'Target Center bag policy: small clutch only, max 5" x 9". Larger purses are prohibited. Concert rules can differ by event. Verified Dec 2026.',
  "us-bank-stadium":
    'U.S. Bank Stadium bag policy: clear bag required, max 12" x 6" x 12", plus a 4.5" x 6.5" clutch. Other events, including concerts, can differ. 2026.',
};

function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const sliced = text.slice(0, max - 1);
  const at = Math.max(sliced.lastIndexOf(" "), sliced.lastIndexOf(","), sliced.lastIndexOf(":"));
  return (at > max * 0.6 ? sliced.slice(0, at) : sliced).trimEnd() + "…";
}

function firstSize(text: string): string | null {
  const m = text.match(
    /(\d+(?:\.\d+)?)\s*"?\s*[x×]\s*(\d+(?:\.\d+)?)\s*"?(?:\s*[x×]\s*(\d+(?:\.\d+)?)\s*"?)?/i,
  );
  if (!m) return null;
  return m[3] ? `${m[1]}x${m[2]}x${m[3]}` : `${m[1]}x${m[2]}`;
}

function clutchSize(text: string): string | null {
  const m = text.match(/(\d+(?:\.\d+)?)\s*"?\s*[x×]\s*(\d+(?:\.\d+)?)\s*"?(?:\s*[x×]\s*(\d+(?:\.\d+)?)\s*"?)?\s*(?:clutch|wallet)/i);
  if (!m) return null;
  return m[3] ? `${m[1]}x${m[2]}x${m[3]}` : `${m[1]}x${m[2]}`;
}

function verifiedYear(iso: string | undefined): string | null {
  if (!iso || !/^\d{4}-/.test(iso)) return null;
  return iso.slice(0, 4);
}

function hasConcertPolicy(v: Venue): boolean {
  return Boolean(v.concertBagPolicy && v.concertBagPolicy.trim());
}

/** Short key fact for titles, using only stored bag-policy fields. */
export function venueTitleFact(v: Venue): string | null {
  const max = v.bagPolicy?.maxDimensions?.trim();
  const verdict = v.bagPolicy?.verdict;
  if (!max && !v.bagPolicy?.label) return null;

  if (verdict === "clear-bag") {
    const size = max ? firstSize(max) : null;
    return size ? `Clear ${size} Bag` : "Clear Bag Required";
  }
  if (verdict === "small-clutch-only") {
    const size = max ? firstSize(max) : null;
    return size ? `${size} Clutch Only` : "Small Clutch Only";
  }
  if (max) {
    const size = firstSize(max);
    if (size) return `Bags up to ${size}`;
    return v.bagPolicy.label || null;
  }
  return v.bagPolicy.label || null;
}

function pickTitle(candidates: string[]): string {
  const cleaned = candidates.map((c) => c.replace(/\s+/g, " ").trim()).filter(Boolean);
  const inRange = cleaned.filter((c) => c.length >= TITLE_MIN && c.length <= TITLE_MAX);
  if (inRange.length) return inRange[0];
  const under = cleaned.filter((c) => c.length <= TITLE_MAX).sort((a, b) => b.length - a.length);
  if (under.length) return under[0];
  return clip(cleaned[0] ?? "Bag Policy", TITLE_MAX);
}

export function venueSeoTitle(v: Venue): string {
  const override = VENUE_TITLE_OVERRIDES[v.slug];
  if (override) return override;

  const base = `${v.name} Bag Policy`;
  const fact = venueTitleFact(v);
  const year = verifiedYear(v.lastVerified);
  const concerts = hasConcertPolicy(v);

  const candidates = [
    fact && concerts && year ? `${base}: ${fact}, Concerts ${year}` : "",
    fact && concerts ? `${base}: ${fact}, Concerts` : "",
    fact && year ? `${base}: ${fact} ${year}` : "",
    fact && year ? `${base}: ${fact} Rules ${year}` : "",
    fact ? `${base}: ${fact}` : "",
    concerts && year ? `${base}: Concerts ${year}` : "",
    year ? `${base} Size Limit ${year}` : "",
    year ? `${base} ${year}` : "",
    `${base} and Size Limit`,
    base,
  ];
  return pickTitle(candidates);
}

function descriptionFact(v: Venue): string {
  const max = v.bagPolicy?.maxDimensions?.trim();
  const verdict = v.bagPolicy?.verdict;
  const clutch = max ? clutchSize(max) : null;

  if (verdict === "clear-bag" && max) {
    const size = firstSize(max);
    const sizeBit = size ? `max ${size.replace(/x/g, '" x ') + '"'}` : `max ${max}`;
    const clutchBit = clutch ? `, plus a ${clutch.replace(/x/g, '" x ') + '"'} clutch` : "";
    return `clear bag required, ${sizeBit}${clutchBit}`;
  }
  if (verdict === "small-clutch-only" && max) {
    return `small clutch only, max ${max}`;
  }
  if (max) return `max bag size ${max}`;
  if (v.bagPolicy?.label) return v.bagPolicy.label.toLowerCase();
  return "see the official bag rules";
}

function appendIfFits(base: string, clause: string): string {
  const next = `${base} ${clause}`.replace(/\s+/g, " ").trim();
  return next.length <= DESC_MAX ? next : base;
}

function fitDescription(text: string): string {
  let out = text.replace(/\s+/g, " ").trim();
  if (out.length > DESC_MAX) {
    const sentences = out.split(/(?<=\.)\s+/);
    out = "";
    for (const sentence of sentences) {
      const next = out ? `${out} ${sentence}` : sentence;
      if (next.length <= DESC_MAX) out = next;
      else break;
    }
    if (!out) out = clip(text, DESC_MAX);
  }
  const pads = [
    "Confirm with the official venue page before you go.",
    "Check the official venue page before you go.",
    "Rules can vary by event.",
    "See the official source.",
    "See details on this page.",
    "Check before you go.",
    "See more.",
    "More info.",
  ];
  for (const pad of pads) {
    if (out.length >= DESC_MIN) break;
    out = appendIfFits(out, pad);
  }
  return out;
}

export function venueSeoDescription(v: Venue): string {
  const override = VENUE_DESCRIPTION_OVERRIDES[v.slug];
  if (override) return fitDescription(override);

  const fact = descriptionFact(v);
  const month = v.lastVerified ? verifiedMonth(v.lastVerified) : "";
  let out = `${v.name} bag policy: ${fact}.`;
  if (hasConcertPolicy(v)) out = appendIfFits(out, "Concert rules are listed on this page.");
  if (month) out = appendIfFits(out, `Verified ${month}.`);
  if (v.pursePolicy) out = appendIfFits(out, "Purse rules are included.");
  out = appendIfFits(out, "Prohibited items, parking and transit are listed here.");
  return fitDescription(out);
}

/** One or two sentences that answer "what bag can I bring?" from stored fields only. */
export function venueBagAnswer(v: Venue): string {
  const name = v.name;
  const label = v.bagPolicy?.label?.trim();
  const max = v.bagPolicy?.maxDimensions?.trim();
  const firstRule = v.bagPolicy?.rules?.find((r) => r.trim())?.trim();

  if (label && max) {
    return `The bag policy at ${name} is ${label.toLowerCase()}. You can bring a bag up to ${max}.`;
  }
  if (max) return `At ${name}, the maximum bag size is ${max}.`;
  if (label) return `At ${name}, the bag policy is ${label.toLowerCase()}. Check the official rules for the size limit.`;
  if (firstRule) return firstRule;
  return `Check the official bag policy for ${name} before you go. The size limit was not listed in our venue data.`;
}

