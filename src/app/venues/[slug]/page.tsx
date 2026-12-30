import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ItemRule } from "@/data/types";
import { AffiliateSlots, venueAffiliateBagQuery, venueAffiliateKinds } from "@/components/AffiliateSlots";
import { BagBadge, CashlessBadge, LeagueBadge, VerifiedBadge } from "@/components/Badges";
import { GateChecklist, type ChecklistItem } from "@/components/GateChecklist";
import { venueBagAnswer, venueSeoDescription, venueSeoTitle } from "@/lib/seo";
import { venueFaqs } from "@/lib/venue-faq";
import { SITE_URL, getVenue, leagueLabel, location, teamList, venueLeagues, venues, verifiedDate, verifiedMonth } from "@/lib/venues";

export const dynamicParams = false;

export function generateStaticParams() {
  return venues.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const v = getVenue(slug);
  if (!v) return {};
  const title = venueSeoTitle(v);
  const description = venueSeoDescription(v);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/venues/${v.slug}` },
    openGraph: { title, description, url: `/venues/${v.slug}`, type: "article" },
    twitter: { card: "summary", title, description },
  };
}

const ITEM_LABELS: Record<string, string> = {
  portableChargers: "Portable chargers",
  waterBottles: "Water bottles",
  cameras: "Cameras",
  signs: "Signs & banners",
  umbrellas: "Umbrellas",
};

const STATUS_STYLE: Record<ItemRule["status"], string> = {
  allowed: "bg-green-100 text-green-900 border-green-700",
  restricted: "bg-amber-100 text-amber-950 border-amber-700",
  prohibited: "bg-red-100 text-red-900 border-red-700",
  "not-stated": "bg-neutral-100 text-neutral-700 border-neutral-400",
};

const STATUS_TEXT: Record<ItemRule["status"], string> = {
  allowed: "Allowed",
  restricted: "Restricted",
  prohibited: "Prohibited",
  "not-stated": "Not stated",
};

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="rounded-md border-2 border-ink bg-white p-4 sm:p-5">
      <h2 id={`${id}-h`} className="mb-3 border-b-2 border-ink pb-2 text-xl font-black uppercase tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function VenuePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = getVenue(slug);
  if (!v) notFound();

  const faqs = venueFaqs(v);
  const url = `${SITE_URL}/venues/${v.slug}`;
  const placeType = "StadiumOrArena";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": placeType,
      "@id": url,
      name: v.name,
      url,
      address: {
        "@type": "PostalAddress",
        addressLocality: v.city,
        addressRegion: v.state,
        addressCountry: v.state === "ON" ? "CA" : "US",
      },
      description: `${v.name} is home to the ${teamList(v)}. Bag policy: ${v.bagPolicy.label}, max ${v.bagPolicy.maxDimensions}.`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "All venues", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: leagueLabel(v), item: `${SITE_URL}/${v.league.toLowerCase()}` },
        { "@type": "ListItem", position: 3, name: v.name, item: url },
      ],
    },
  ];

  const checklist: ChecklistItem[] = [
    { id: "bag", label: `Bag fits the policy: ${v.bagPolicy.label} (max ${v.bagPolicy.maxDimensions})` },
    { id: "ticket", label: "Mobile ticket loaded in the team or Ticketmaster app, screen brightness up" },
    {
      id: "pay",
      label:
        v.cashless.status === "cashless"
          ? "Card or mobile wallet ready (venue is cashless)"
          : "Card or mobile wallet ready (cash not confirmed)",
    },
    { id: "water", label: `Water bottle: ${v.items.waterBottles.status === "not-stated" ? "check the official policy" : v.items.waterBottles.status}` },
    { id: "camera", label: `Camera: ${v.items.cameras.status === "not-stated" ? "check the official policy" : v.items.cameras.status}` },
    { id: "extras", label: "Left backpacks, large umbrellas, outside food and prohibited items behind" },
    { id: "parking", label: "Parking prepaid or transit route planned" },
    { id: "source", label: "Checked the official venue page for event-specific changes" },
  ];

  const mobileText =
    v.mobileTicketing.required === true ? "Mobile tickets" : v.mobileTicketing.required === false ? "See note" : "Check venue";

  return (
    <article className="space-y-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <nav aria-label="Breadcrumb" className="text-sm">
        <Link href="/" className="underline">All venues</Link> <span aria-hidden>/</span>{" "}
        {venueLeagues(v).map((league, i) => (
          <span key={league}>
            {i > 0 ? " · " : null}
            <Link href={`/${league.toLowerCase()}`} className="underline">{league}</Link>
          </span>
        ))}{" "}
        <span aria-hidden>/</span> {v.name}
      </nav>

      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <LeagueBadge venue={v} />
          <VerifiedBadge venue={v} />
        </div>
        <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">{v.name} Bag Policy</h1>
        <p className="max-w-3xl text-base text-neutral-800 sm:text-lg">{venueBagAnswer(v)}</p>
        <p className="text-lg font-semibold text-neutral-800">
          {teamList(v)} · {location(v)}
        </p>
      </header>

      <section aria-labelledby="glance-h" className="rounded-md border-2 border-ink bg-white shadow-[4px_4px_0_0_#0b0f14]">
        <h2 id="glance-h" className="border-b-2 border-ink bg-ink px-4 py-2 text-sm font-black uppercase tracking-widest text-white">
          At a Glance
        </h2>
        <dl className="grid grid-cols-2 divide-line sm:grid-cols-5 sm:divide-x-2">
          <div className="border-b-2 border-line p-3 sm:border-b-0">
            <dt className="text-xs font-bold uppercase tracking-wide text-neutral-600">Bag policy</dt>
            <dd className="mt-1"><BagBadge venue={v} /></dd>
          </div>
          <div className="border-b-2 border-l-2 border-line p-3 sm:border-b-0 sm:border-l-0">
            <dt className="text-xs font-bold uppercase tracking-wide text-neutral-600">Max bag size</dt>
            <dd className="mt-1 font-mono text-sm font-bold">{v.bagPolicy.maxDimensions}</dd>
          </div>
          <div className="border-b-2 border-line p-3 sm:border-b-0">
            <dt className="text-xs font-bold uppercase tracking-wide text-neutral-600">Cashless</dt>
            <dd className="mt-1"><CashlessBadge venue={v} /></dd>
          </div>
          <div className="border-b-2 border-l-2 border-line p-3 sm:border-b-0 sm:border-l-0">
            <dt className="text-xs font-bold uppercase tracking-wide text-neutral-600">Mobile tickets</dt>
            <dd className="mt-1 text-sm font-bold">{mobileText}</dd>
          </div>
          <div className="col-span-2 p-3 sm:col-span-1">
            <dt className="text-xs font-bold uppercase tracking-wide text-neutral-600">Verified</dt>
            <dd className="mt-1 text-sm font-bold">{verifiedMonth(v.lastVerified)}</dd>
          </div>
        </dl>
      </section>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <Section id="bag-policy" title="Bag Policy">
            <ul className="list-disc space-y-1.5 pl-5">
              {v.bagPolicy.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded border border-line bg-paper p-3">
                <dt className="text-xs font-bold uppercase tracking-wide text-neutral-600">Medical bag exception</dt>
                <dd className="mt-1 text-sm">{v.bagPolicy.medicalException}</dd>
              </div>
              <div className="rounded border border-line bg-paper p-3">
                <dt className="text-xs font-bold uppercase tracking-wide text-neutral-600">Diaper bag exception</dt>
                <dd className="mt-1 text-sm">{v.bagPolicy.diaperBagException}</dd>
              </div>
              <div className="rounded border border-line bg-paper p-3 sm:col-span-2">
                <dt className="text-xs font-bold uppercase tracking-wide text-neutral-600">Bag check / lockers</dt>
                <dd className="mt-1 text-sm">{v.bagPolicy.bagCheck}</dd>
              </div>
            </dl>
          </Section>

          <Section id="items" title="Allowed & Prohibited Items">
            <ul className="divide-y divide-line">
              {(Object.keys(ITEM_LABELS) as (keyof typeof v.items)[]).map((k) => {
                const r = v.items[k];
                return (
                  <li key={k} className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-start sm:gap-3">
                    <div className="flex w-full items-center justify-between gap-2 sm:w-48 sm:shrink-0 sm:justify-start">
                      <span className="font-bold">{ITEM_LABELS[k]}</span>
                      <span className={`rounded border px-1.5 py-0.5 text-[11px] font-bold uppercase ${STATUS_STYLE[r.status]}`}>
                        {STATUS_TEXT[r.status]}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-800">
                      {r.status === "not-stated"
                        ? r.note.replace(/^Not stated on the official page we checked\.\s*/, "") || "Check the official venue page."
                        : r.note}
                    </p>
                  </li>
                );
              })}
            </ul>
          </Section>

          <Section id="payment" title="Cashless & Tickets">
            <dl className="space-y-3">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-neutral-600">Payment</dt>
                <dd className="mt-0.5">{v.cashless.note}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-neutral-600">Tickets</dt>
                <dd className="mt-0.5">{v.mobileTicketing.note}</dd>
              </div>
            </dl>
          </Section>

          <AffiliateSlots kinds={venueAffiliateKinds(v)} bagQuery={venueAffiliateBagQuery(v)} />

          <Section id="getting-there" title="Parking & Transit">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="mb-1 text-sm font-bold uppercase tracking-wide text-neutral-600">Parking</h3>
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {v.parking.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-1 text-sm font-bold uppercase tracking-wide text-neutral-600">Public transit</h3>
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {v.transit.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          {v.notes && v.notes.length > 0 && (
            <Section id="notes" title="Good to Know">
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {v.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </Section>
          )}

          <Section id="faq" title="FAQ">
            <dl className="space-y-4">
              {faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-bold">{f.q}</dt>
                  <dd className="mt-0.5 text-sm text-neutral-800">{f.a}</dd>
                </div>
              ))}
            </dl>
          </Section>
        </div>

        <aside className="space-y-5">
          <section aria-labelledby="checklist-h">
            <h2 id="checklist-h" className="mb-2 text-xl font-black uppercase tracking-tight">
              Game-Day Gate Checklist
            </h2>
            <GateChecklist slug={v.slug} items={checklist} />
          </section>

          <section aria-labelledby="source-h" className="rounded-md border-2 border-ink bg-white p-4">
            <h2 id="source-h" className="mb-2 text-sm font-black uppercase tracking-widest">
              Official Source
            </h2>
            <a
              href={v.officialSource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline decoration-2 underline-offset-2"
            >
              {v.officialSource.label} ↗
            </a>
            <p className="mt-2 text-sm text-neutral-700">Last verified {verifiedDate(v.lastVerified)}.</p>
          </section>
        </aside>
      </div>
    </article>
  );
}
