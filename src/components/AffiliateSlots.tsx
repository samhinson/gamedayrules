import {
  amazonAffiliateUrl,
  anyAffiliateSlotEnabled,
  spotheroAffiliateUrl,
} from "@/config/affiliates";

export type AffiliateSlotKind = "parking" | "clear-bag" | "stadium-bag" | "portable-charger";

const SLOT_COPY: Record<
  AffiliateSlotKind,
  { title: string; body: string; cta: string; query?: string }
> = {
  parking: {
    title: "Find event parking",
    body: "Compare nearby lots and garages before you go.",
    cta: "See parking on SpotHero",
  },
  "clear-bag": {
    title: "Clear stadium bags",
    body: "Shop clear bags sized for stadium bag policies.",
    cta: "Shop clear bags on Amazon",
    query: "clear stadium bag 12x6x12",
  },
  "stadium-bag": {
    title: "Stadium bags",
    body: "Shop small clutches and stadium-size bags.",
    cta: "Shop stadium bags on Amazon",
    query: "stadium approved clutch bag",
  },
  "portable-charger": {
    title: "Portable chargers",
    body: "Shop a compact power bank that can fit in an approved bag.",
    cta: "Shop portable chargers on Amazon",
    query: "portable charger power bank",
  },
};

function slotHref(kind: AffiliateSlotKind): string | null {
  if (kind === "parking") return spotheroAffiliateUrl();
  const query = SLOT_COPY[kind].query;
  return query ? amazonAffiliateUrl(query) : null;
}

export function AffiliateDisclosure() {
  if (!anyAffiliateSlotEnabled()) return null;
  return (
    <p className="text-xs text-neutral-600">
      GameDay Rules may earn a commission if you book or buy through these links. This does not change the price you pay.
    </p>
  );
}

export function AffiliateSlots({
  kinds,
  heading = "Game-day gear and parking",
}: {
  kinds: AffiliateSlotKind[];
  heading?: string;
}) {
  const slots = kinds
    .map((kind) => ({ kind, href: slotHref(kind), copy: SLOT_COPY[kind] }))
    .filter((s): s is { kind: AffiliateSlotKind; href: string; copy: (typeof SLOT_COPY)[AffiliateSlotKind] } => Boolean(s.href));

  if (slots.length === 0) return null;

  return (
    <section aria-labelledby="affiliate-slots-h" className="rounded-md border-2 border-ink bg-white p-4 sm:p-5">
      <h2 id="affiliate-slots-h" className="mb-3 border-b-2 border-ink pb-2 text-xl font-black uppercase tracking-tight">
        {heading}
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {slots.map(({ kind, href, copy }) => (
          <li key={kind} className="rounded border border-line bg-paper p-3">
            <p className="font-bold">{copy.title}</p>
            <p className="mt-1 text-sm text-neutral-700">{copy.body}</p>
            <a
              href={href}
              target="_blank"
              rel="sponsored nofollow"
              className="mt-2 inline-block text-sm font-bold underline decoration-2 underline-offset-2"
            >
              {copy.cta} ↗
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-3">
        <AffiliateDisclosure />
      </div>
    </section>
  );
}

export function venueAffiliateKinds(clearBag: boolean): AffiliateSlotKind[] {
  return ["parking", clearBag ? "clear-bag" : "stadium-bag", "portable-charger"];
}

export function guideAffiliateKinds(slug: string): AffiliateSlotKind[] {
  if (slug === "portable-charger-stadium-rules") return ["portable-charger"];
  if (slug === "nfl-clear-bag-policy") return ["clear-bag", "portable-charger"];
  if (slug === "nba-bag-policies" || slug === "mlb-bag-policies") return ["stadium-bag", "portable-charger"];
  if (slug === "stadium-water-bottle-rules" || slug === "cashless-stadiums-and-arenas") return ["parking"];
  return [];
}
