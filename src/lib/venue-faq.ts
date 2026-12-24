import type { Venue } from "@/data/types";

export interface Faq {
  q: string;
  a: string;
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
