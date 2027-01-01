import type { Venue } from "@/data/types";
import { SITE_YEAR } from "@/config/site";
import { verifiedMonth } from "@/lib/venues";

const TITLE_MIN = 45;
const TITLE_MAX = 60;
const DESC_MIN = 140;
const DESC_MAX = 155;

const DIM =
  String.raw`(\d+(?:\.\d+)?(?:\/\d+)?)\s*"?\s*[x×]\s*(\d+(?:\.\d+)?(?:\/\d+)?)\s*"?(?:\s*[x×]\s*(\d+(?:\.\d+)?(?:\/\d+)?)\s*"?)?`;

/** Year shown in titles: SITE_YEAR only after this year's verification. */
export function seoYear(iso: string | undefined): string | null {
  const verified = verifiedYear(iso);
  if (!verified) return null;
  return verified === String(SITE_YEAR) ? String(SITE_YEAR) : verified;
}

function withSeoYear(title: string, year: string | null): string {
  return year ? `${title} ${year}` : title;
}

/** Hand-tuned SERP titles for high-impression pages when the template is weak. Year is appended only when the override asks for it. */
const VENUE_TITLE_OVERRIDES: Record<string, { title: string; year?: boolean }> = {
  "arrowhead-stadium": { title: "Arrowhead Stadium Bag Policy: Clear 12x6x12 or Clutch" },
  "td-garden": { title: "TD Garden Bag Policy: 6x4x1.5 Small Clutch Only", year: true },
  "chase-center": { title: "Chase Center Bag Policy: Bags up to 14x14x6", year: true },
  "mercedes-benz-stadium": { title: "Mercedes-Benz Stadium Bag Policy: Clear Bag or Clutch" },
  "ball-arena": { title: "Ball Arena Bag Policy: 4x6x1.5 Clutch Only", year: true },
  "kaseya-center": { title: "Kaseya Center Bag Policy: 10x6x2 Bags Only", year: true },
  "ford-field": { title: "Ford Field Bag Policy: Clear 12x6x12 or Clutch", year: true },
  "acrisure-stadium": { title: "Acrisure Stadium Bag Policy: Clear Bag or Clutch" },
  "toyota-center": { title: "Toyota Center Bag Policy: 10x6x2 Bags & Concerts" },
  "madison-square-garden": { title: "Madison Square Garden Bag Policy: 22x14x9 Bags", year: true },
  "target-center": { title: "Target Center Bag Policy: 5x9 Clutch Only", year: true },
};

const VENUE_DESCRIPTION_OVERRIDES: Record<string, string> = {
  "arrowhead-stadium":
    'Arrowhead Stadium bag policy: clear bag up to 12" x 6" x 12", or a small clutch up to 4.5" x 6.5". Regular purses are not allowed. Verified {verified}.',
  "td-garden":
    'TD Garden bag policy: small bags, clutches and wristlets only, max 6" x 4" x 1.5". Larger bags are not allowed. Concerts may differ. Verified {verified}.',
  "chase-center":
    'Chase Center bag policy: bags and purses up to 14" x 14" x 6". Bags need not be clear. Backpacks are not permitted. Concert pages repeat this rule.',
  "mercedes-benz-stadium":
    'Mercedes-Benz Stadium bag policy: clear bag up to 12" x 6" x 12", or a small clutch up to 4.5" x 6.5". Concert pages list the same rules. Verified {year}.',
  "ball-arena":
    'Ball Arena bag policy: clutches, wristlets and fanny packs 4" x 6" x 1.5" or smaller. Bags and purses are not allowed. Same rule for most events. {year}.',
  "kaseya-center":
    'Kaseya Center bag policy: only bags not exceeding 10" x 6" x 2". Larger bags, purses and backpacks are prohibited. Medical and infant bags allowed. {year}.',
  "ford-field":
    'Ford Field bag policy: clear bag up to 12" x 6" x 12", or a small clutch up to 4.5" x 6.5". Regular purses and backpacks are not allowed. Verified {year}.',
  "acrisure-stadium":
    'Acrisure Stadium bag policy: clear bag up to 12" x 6" x 12", or a small clutch up to 4.5" x 6.5". Concert pages use the same NFL clear-bag rule. {year}.',
  "toyota-center":
    'Toyota Center bag policy: bags no larger than 10" x 6" x 2". Concerts use the same size limit. Rockets games require designated bag entrances. {year}.',
  "madison-square-garden":
    'Madison Square Garden bag policy: bags need not be clear, but oversized bags larger than 22" x 14" x 9" are prohibited. All bags are X-ray screened. {year}.',
  "target-center":
    'Target Center bag policy: small clutch only, max 5" x 9". Larger purses are prohibited. Concert rules can differ by event. Verified {verified}.',
  "us-bank-stadium":
    'U.S. Bank Stadium bag policy: clear bag up to 12" x 6" x 12", or a small clutch up to 4.5" x 6.5". Other events, including concerts, can differ. {year}.',
};

function fillDescriptionOverride(template: string, v: Venue): string {
  const year = seoYear(v.lastVerified) ?? "";
  const verified = v.lastVerified ? verifiedMonth(v.lastVerified) : year;
  return template.replaceAll("{verified}", verified).replaceAll("{year}", year);
}

export interface BagAllowance {
  clearPretty: string | null;
  clearCompact: string | null;
  altPretty: string | null;
  altCompact: string | null;
  altKind: string | null;
  extraPretty: string | null;
}

function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const sliced = text.slice(0, max - 1);
  const at = Math.max(sliced.lastIndexOf(" "), sliced.lastIndexOf(","), sliced.lastIndexOf(":"));
  return (at > max * 0.6 ? sliced.slice(0, at) : sliced).trimEnd() + "…";
}

function dimMatch(text: string): RegExpMatchArray | null {
  return text.match(new RegExp(DIM, "i"));
}

function prettyDim(match: RegExpMatchArray): string {
  return match[3] ? `${match[1]}" x ${match[2]}" x ${match[3]}"` : `${match[1]}" x ${match[2]}"`;
}

function compactDim(match: RegExpMatchArray): string {
  return match[3] ? `${match[1]}x${match[2]}x${match[3]}` : `${match[1]}x${match[2]}`;
}

function allDims(text: string): RegExpMatchArray[] {
  return [...text.matchAll(new RegExp(DIM, "gi"))];
}

function altKindFrom(text: string): string {
  if (/non-clear bag/i.test(text)) return "non-clear bag";
  if (/fanny pack or clutch/i.test(text)) return "fanny pack or clutch";
  if (/wristlet/i.test(text)) return "wristlet or clutch";
  if (/wallet/i.test(text) && !/clutch/i.test(text)) return "wallet";
  if (/clutch|purse|handbag/i.test(text)) return "small clutch";
  return "small bag";
}

function ruleAlt(rules: string): { pretty: string; compact: string; kind: string } | null {
  const patterns = [
    new RegExp(`(?:clutch|wristlet|wallet|purse|handbag|fanny pack)[^.]{0,48}${DIM}`, "i"),
    new RegExp(`${DIM}[^.]{0,32}(?:clutch|wristlet|wallet|purse|handbag|fanny pack)`, "i"),
    new RegExp(`(?:non-clear bags?)[^.]{0,32}${DIM}`, "i"),
  ];
  for (const pattern of patterns) {
    const m = rules.match(pattern);
    if (!m) continue;
    const dim = dimMatch(m[0]);
    if (!dim) continue;
    return { pretty: prettyDim(dim), compact: compactDim(dim), kind: altKindFrom(m[0] + " " + rules) };
  }
  return null;
}

/** Parse permitted bag sizes from maxDimensions, then fill gaps from the stored rules. */
export function parseBagAllowance(v: Venue): BagAllowance {
  const max = v.bagPolicy?.maxDimensions?.trim() ?? "";
  const rules = (v.bagPolicy?.rules ?? []).join(" ");
  const dims = allDims(max);
  const empty: BagAllowance = {
    clearPretty: null,
    clearCompact: null,
    altPretty: null,
    altCompact: null,
    altKind: null,
    extraPretty: null,
  };

  if (v.bagPolicy?.verdict === "clear-bag" && dims[0]) {
    const allowance: BagAllowance = {
      ...empty,
      clearPretty: prettyDim(dims[0]),
      clearCompact: compactDim(dims[0]),
    };
    if (dims[1]) {
      allowance.altPretty = prettyDim(dims[1]);
      allowance.altCompact = compactDim(dims[1]);
      allowance.altKind = altKindFrom(max);
    } else {
      const fromRules = ruleAlt(rules);
      if (fromRules) {
        allowance.altPretty = fromRules.pretty;
        allowance.altCompact = fromRules.compact;
        allowance.altKind = fromRules.kind;
      }
    }
    return allowance;
  }

  if (dims.length >= 2 && /clear/i.test(max)) {
    return {
      ...empty,
      extraPretty: max,
      altPretty: prettyDim(dims[0]),
      altCompact: compactDim(dims[0]),
      altKind: /clutch/i.test(max) ? "clutch or clear bag" : "bag",
      clearPretty: prettyDim(dims[1]),
      clearCompact: compactDim(dims[1]),
    };
  }

  if (dims[0]) {
    return {
      ...empty,
      altPretty: prettyDim(dims[0]),
      altCompact: compactDim(dims[0]),
      altKind: v.bagPolicy?.verdict === "small-clutch-only" ? "small clutch" : "bag",
    };
  }

  return empty;
}

function verifiedYear(iso: string | undefined): string | null {
  if (!iso || !/^\d{4}-/.test(iso)) return null;
  return iso.slice(0, 4);
}

function hasConcertPolicy(v: Venue): boolean {
  return Boolean(v.concertBagPolicy && v.concertBagPolicy.trim());
}

function shortAlt(kind: string | null): string {
  if (!kind) return "Bag";
  if (kind === "non-clear bag") return "Bag";
  if (kind === "fanny pack or clutch") return "Clutch";
  if (kind === "wristlet or clutch") return "Clutch";
  if (kind === "wallet") return "Wallet";
  if (kind === "clutch or clear bag") return "Clutch";
  if (kind === "small clutch") return "Clutch";
  return "Bag";
}

/** Short key fact for titles, using only stored bag-policy fields. */
export function venueTitleFact(v: Venue): string | null {
  const allowance = parseBagAllowance(v);
  const max = v.bagPolicy?.maxDimensions?.trim();
  const verdict = v.bagPolicy?.verdict;

  if (verdict === "clear-bag" && allowance.clearCompact) {
    if (allowance.altCompact) {
      if (allowance.altKind === "non-clear bag") {
        return `Clear ${allowance.clearCompact} or ${allowance.altCompact} Bag`;
      }
      return `Clear ${allowance.clearCompact} or ${shortAlt(allowance.altKind)} ${allowance.altCompact}`;
    }
    return `Clear ${allowance.clearCompact} Bag`;
  }

  if (verdict === "small-clutch-only") {
    if (allowance.altCompact && /clear/i.test(max ?? "")) {
      return `${allowance.altCompact} Clutch or Clear Bag`;
    }
    return allowance.altCompact ? `${allowance.altCompact} Clutch Only` : "Small Clutch Only";
  }

  if (allowance.clearCompact && allowance.altCompact && /clear/i.test(max ?? "")) {
    return `${allowance.altCompact} or Clear ${allowance.clearCompact}`;
  }

  if (allowance.altCompact) return `Bags up to ${allowance.altCompact}`;
  if (v.bagPolicy?.label) return v.bagPolicy.label;
  return null;
}

function shortTitleFacts(v: Venue): string[] {
  const allowance = parseBagAllowance(v);
  const facts = titleFacts(v);
  if (allowance.altCompact && v.bagPolicy?.verdict !== "clear-bag") {
    facts.push(allowance.altCompact + (v.bagPolicy.verdict === "small-clutch-only" ? " Clutch" : " Bags"));
  }
  if (allowance.clearCompact && v.bagPolicy?.verdict === "clear-bag") {
    facts.push(`Clear ${allowance.clearCompact}`);
  }
  return [...new Set(facts)];
}

function pickTitle(candidates: string[]): string {
  const cleaned = candidates.map((c) => c.replace(/\s+/g, " ").trim()).filter(Boolean);
  const inRange = cleaned.filter((c) => c.length >= TITLE_MIN && c.length <= TITLE_MAX);
  if (inRange.length) return inRange[0];
  const under = cleaned.filter((c) => c.length <= TITLE_MAX).sort((a, b) => b.length - a.length);
  if (under.length) return under[0];
  return clip(cleaned[0] ?? "Bag Policy", TITLE_MAX);
}

function titleFacts(v: Venue): string[] {
  const allowance = parseBagAllowance(v);
  const primary = venueTitleFact(v);
  const facts = [primary];
  if (v.bagPolicy?.verdict === "clear-bag" && allowance.clearCompact) {
    if (allowance.altCompact) facts.push(`Clear ${allowance.clearCompact} or Clutch`, "Clear Bag or Clutch");
    facts.push(`Clear ${allowance.clearCompact} Bag`);
  }
  return [...new Set(facts.filter((f): f is string => Boolean(f)))];
}

export function venueSeoTitle(v: Venue): string {
  const year = seoYear(v.lastVerified);
  const override = VENUE_TITLE_OVERRIDES[v.slug];
  if (override) return override.year ? withSeoYear(override.title, year) : override.title;

  const base = `${v.name} Bag Policy`;
  const concerts = hasConcertPolicy(v);
  const facts = shortTitleFacts(v);

  const candidates: string[] = [];
  for (const fact of facts) {
    if (concerts && year) candidates.push(`${base}: ${fact}, Concerts ${year}`);
    if (concerts) candidates.push(`${base}: ${fact}, Concerts`);
    if (year) candidates.push(`${base}: ${fact} ${year}`);
    if (year) candidates.push(`${base}: ${fact} Rules ${year}`);
    candidates.push(`${base}: ${fact}`);
  }
  if (year) candidates.push(`${base} ${year}`);
  candidates.push(base);
  return pickTitle(candidates);
}

function descriptionFact(v: Venue): string {
  const allowance = parseBagAllowance(v);
  const max = v.bagPolicy?.maxDimensions?.trim();
  const verdict = v.bagPolicy?.verdict;

  if (verdict === "clear-bag" && allowance.clearPretty) {
    if (allowance.altPretty && allowance.altKind) {
      return `clear bag up to ${allowance.clearPretty}, or a ${allowance.altKind} up to ${allowance.altPretty}`;
    }
    return `clear bag up to ${allowance.clearPretty}`;
  }
  if (verdict === "small-clutch-only" && max) {
    return /clear/i.test(max) ? `small clutch or clear bag, max ${max}` : `small clutch only, max ${max}`;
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
  if (override) return fitDescription(fillDescriptionOverride(override, v));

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
  const allowance = parseBagAllowance(v);
  const max = v.bagPolicy?.maxDimensions?.trim();
  const label = v.bagPolicy?.label?.trim();

  if (v.bagPolicy?.verdict === "clear-bag" && allowance.clearPretty) {
    if (allowance.altPretty && allowance.altKind) {
      return `You can bring a clear bag up to ${allowance.clearPretty} or a ${allowance.altKind} up to ${allowance.altPretty} into ${name}.`;
    }
    return `You can bring a clear bag up to ${allowance.clearPretty} into ${name}.`;
  }

  if (v.bagPolicy?.verdict === "small-clutch-only" && max) {
    if (/clear/i.test(max)) {
      const size = parseBagAllowance(v).altPretty ?? max;
      return `You can bring a small clutch or clear bag up to ${size} into ${name}.`;
    }
    const size = parseBagAllowance(v).altPretty ?? max;
    return `You can bring a small clutch up to ${size} into ${name}. Larger bags are not allowed.`;
  }

  if (max) {
    return `You can bring a bag up to ${max} into ${name}.`;
  }
  if (label) return `At ${name}, the bag policy is ${label.toLowerCase()}. Check the official rules for the size limit.`;
  return `Check the official bag policy for ${name} before you go. The size limit was not listed in our venue data.`;
}

/** Amazon search query for a venue clear-bag slot. Null when no clear-bag rule applies. */
export function venueClearBagSearchQuery(v: Venue): string | null {
  if (v.bagPolicy?.verdict !== "clear-bag") return null;
  const size = parseBagAllowance(v).clearCompact;
  return size ? `clear stadium bag ${size}` : "clear stadium bag";
}
