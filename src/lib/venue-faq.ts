import type { Venue } from "@/data/types";

export interface Faq {
  q: string;
  a: string;
}

function officialPointer(v: Venue): string {
  return `Confirm with the official source linked on this page (${v.officialSource.label}) before you go.`;
}

function purseAnswer(v: Venue): string {
  if (v.pursePolicy) return `${v.pursePolicy} ${officialPointer(v)}`;
  const purseRules = v.bagPolicy.rules.filter((r) => /purse|clutch|handbag|wristlet/i.test(r));
  if (purseRules.length) {
    return `${purseRules.join(" ")} ${officialPointer(v)}`;
  }
  return `The official page we checked does not state a separate purse policy for ${v.name}. Do not assume the general bag policy covers purses. ${officialPointer(v)}`;
}

function diaperAnswer(v: Venue): string {
  const d = v.bagPolicy.diaperBagException;
  if (/^not stated/i.test(d)) {
    return `We could not verify a diaper-bag policy for ${v.name} on the official page we checked. ${d} ${officialPointer(v)}`;
  }
  return `${d} ${officialPointer(v)}`;
}

function concertAnswer(v: Venue): string {
  if (v.concertBagPolicy) return `${v.concertBagPolicy} ${officialPointer(v)}`;
  const eventNotes = [...(v.notes ?? []), ...v.bagPolicy.rules].filter((t) =>
    /concert|vary by event|varies per event|other events|non-nfl|specific event|event listing|event page/i.test(t),
  );
  if (eventNotes.length) {
    return `${eventNotes.join(" ")} Concert rules can differ from the game-day policy. ${officialPointer(v)}`;
  }
  return `We could not verify a separate concert bag policy for ${v.name} on the official page we checked. Do not assume the general bag policy applies to concerts. ${officialPointer(v)}`;
}

export function venueFaqs(v: Venue): Faq[] {
  const b = v.bagPolicy;
  const items = v.items;
  const itemLine = (label: string, r: { status: string; note: string }) =>
    r.status === "not-stated" ? `${label}: ${r.note}` : `${label}: ${r.note}`;
  return [
    {
      q: `What is the bag policy at ${v.name}?`,
      a: `${b.label}. ${b.rules.join(" ")} Medical bags: ${b.medicalException} Diaper bags: ${b.diaperBagException}`,
    },
    {
      q: `What size bag can I bring into ${v.name}?`,
      a: `Maximum bag size: ${b.maxDimensions}.`,
    },
    {
      q: `What is the concert bag policy at ${v.name}?`,
      a: concertAnswer(v),
    },
    {
      q: `Can I bring a purse into ${v.name}?`,
      a: purseAnswer(v),
    },
    {
      q: `Can I bring a diaper bag into ${v.name}?`,
      a: diaperAnswer(v),
    },
    {
      q: `Is ${v.name} cashless?`,
      a: v.cashless.note,
    },
    {
      q: `Can I bring a water bottle or camera into ${v.name}?`,
      a: `${itemLine("Water bottles", items.waterBottles)} ${itemLine("Cameras", items.cameras)}`,
    },
    {
      q: `Are there mobile tickets at ${v.name}?`,
      a: v.mobileTicketing.note,
    },
    {
      q: `How do I get to ${v.name}?`,
      a: `Parking: ${v.parking.join(" ")} Transit: ${v.transit.join(" ")}`,
    },
  ];
}
