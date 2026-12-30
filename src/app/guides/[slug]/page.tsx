import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Venue } from "@/data/types";
import { AffiliateSlots, guideAffiliateBagQuery, guideAffiliateKinds } from "@/components/AffiliateSlots";
import { BagBadge } from "@/components/Badges";
import {
  GUIDE_SLUGS,
  ITEM_STATUS_LABELS,
  ITEM_STATUS_STYLES,
  getGuide,
  getGuides,
  type GuideCell,
  type GuideGroup,
  type GuideTable,
} from "@/lib/guides";
import { SITE_NAME, SITE_URL, latestVerified, leagueLabel, location, teamList, verifiedMonth } from "@/lib/venues";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  const url = "/guides/" + g.slug;
  const absoluteTitle =
    g.slug === "stadium-water-bottle-rules" || g.slug === "cashless-stadiums-and-arenas" ? g.title : undefined;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : g.title,
    description: g.description,
    alternates: { canonical: url },
    openGraph: { title: g.title, description: g.description, url, type: "article" },
    twitter: { card: "summary", title: g.title, description: g.description },
  };
}

function VenueLink({ venue }: { venue: Venue }) {
  return (
    <Link href={"/venues/" + venue.slug} className="font-bold underline decoration-2 underline-offset-2 hover:text-accent">
      {venue.name}
    </Link>
  );
}

function Cell({ cell }: { cell: GuideCell | undefined }) {
  if (!cell) return null;
  if (cell.kind === "text") return <span>{cell.text}</span>;
  if (cell.kind === "status") {
    return (
      <span className={"inline-flex whitespace-nowrap rounded border px-2 py-0.5 text-xs font-bold uppercase tracking-wide " + ITEM_STATUS_STYLES[cell.status]}>
        {ITEM_STATUS_LABELS[cell.status]}
      </span>
    );
  }
  if (cell.kind === "verdict") {
    return <BagBadge venue={{ bagPolicy: { verdict: cell.verdict, label: cell.label } } as Venue} />;
  }
  return cell.cashless ? (
    <span className="inline-flex whitespace-nowrap rounded border border-neutral-800 bg-neutral-900 px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
      Cashless
    </span>
  ) : (
    <span className="inline-flex whitespace-nowrap rounded border border-neutral-400 bg-white px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-neutral-600">
      Cash: check venue
    </span>
  );
}

function Groups({ groups }: { groups: GuideGroup[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {groups.map((grp) => (
        <div key={grp.title} className="rounded border-2 border-line bg-paper p-3">
          <h3 className="font-black">{grp.title}</h3>
          {grp.description && <p className="mt-1 text-sm text-neutral-700">{grp.description}</p>}
          {grp.venues.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm">
              {grp.venues.map((v) => (
                <li key={v.slug}>
                  <VenueLink venue={v} />
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

function Table({ table }: { table: GuideTable }) {
  if (table.rows.length === 0) {
    return (
      <p className="rounded-md border-2 border-dashed border-neutral-400 bg-paper p-6 text-center text-neutral-700">
        {table.emptyMessage ?? "No venues to show yet."}
      </p>
    );
  }
  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <table className="w-full min-w-[640px] border-collapse border-2 border-ink bg-white text-left text-sm">
        <caption className="sr-only">{table.title}</caption>
        <thead className="bg-ink text-white">
          <tr>
            <th scope="col" className="px-3 py-2 font-black uppercase tracking-wide">Venue</th>
            {table.columns.map((c) => (
              <th key={c.key} scope="col" className="px-3 py-2 font-black uppercase tracking-wide">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(({ venue, cells }) => (
            <tr key={venue.slug} className="border-t-2 border-line align-top odd:bg-white even:bg-paper">
              <th scope="row" className="px-3 py-2 font-normal">
                <VenueLink venue={venue} />
                <span className="block text-xs text-neutral-600">
                  {leagueLabel(venue)} · {teamList(venue)} · {location(venue)}
                </span>
              </th>
              {table.columns.map((c) => (
                <td key={c.key} className="px-3 py-2">
                  <Cell cell={cells[c.key]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();

  const url = SITE_URL + "/guides/" + g.slug;
  const related = getGuides().filter((o) => o.slug !== g.slug);
  const latest = latestVerified();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.h1,
      description: g.description,
      url,
      mainEntityOfPage: url,
      dateModified: latest,
      author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/" },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "All venues", item: SITE_URL + "/" },
        { "@type": "ListItem", position: 2, name: "Guides", item: SITE_URL + "/guides" },
        { "@type": "ListItem", position: 3, name: g.shortTitle, item: url },
      ],
    },
  ];

  return (
    <article className="space-y-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <nav aria-label="Breadcrumb" className="text-sm">
        <Link href="/" className="underline">All venues</Link> <span aria-hidden>/</span>{" "}
        <Link href="/guides" className="underline">Guides</Link> <span aria-hidden>/</span> {g.shortTitle}
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">{g.h1}</h1>
        {g.intro.map((p) => (
          <p key={p} className="max-w-3xl text-base text-neutral-800 sm:text-lg">
            {p}
          </p>
        ))}
        <p className="text-sm font-semibold text-neutral-700">Based on official venue pages, verified {verifiedMonth(latest)}.</p>
      </header>

      {g.sections.length > 1 && (
        <nav aria-label="On this page" className="rounded-md border-2 border-line bg-white p-3 text-sm">
          <p className="mb-1 text-xs font-bold uppercase tracking-wide text-neutral-600">On this page</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {g.sections.map((s) => (
              <li key={s.id}>
                <a href={"#" + s.id} className="underline">{s.title}</a>
              </li>
            ))}
            <li><a href="#faq" className="underline">FAQ</a></li>
          </ul>
        </nav>
      )}

      {g.sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={s.id + "-h"} className="scroll-mt-4 space-y-3 rounded-md border-2 border-ink bg-white p-4 sm:p-5">
          <h2 id={s.id + "-h"} className="border-b-2 border-ink pb-2 text-xl font-black uppercase tracking-tight">
            {s.title}
          </h2>
          {s.paragraphs?.map((p) => (
            <p key={p} className="text-neutral-800">{p}</p>
          ))}
          {s.bullets && (
            <ul className="list-disc space-y-1 pl-5 text-neutral-800">
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {s.groups && <Groups groups={s.groups} />}
          {s.table && (
            <>
              {s.table.intro && <p className="text-neutral-800">{s.table.intro}</p>}
              <Table table={s.table} />
            </>
          )}
        </section>
      ))}

      <section id="faq" aria-labelledby="faq-h" className="scroll-mt-4 space-y-3 rounded-md border-2 border-ink bg-white p-4 sm:p-5">
        <h2 id="faq-h" className="border-b-2 border-ink pb-2 text-xl font-black uppercase tracking-tight">
          Frequently asked questions
        </h2>
        <dl className="space-y-3">
          {g.faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-black">{f.q}</dt>
              <dd className="text-neutral-800">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <AffiliateSlots kinds={guideAffiliateKinds(g.slug)} bagQuery={guideAffiliateBagQuery(g.slug)} />

      <p className="text-sm text-neutral-700">
        Policies change and can vary by event. Always confirm with the venue&apos;s official page, linked on every venue page, before you go.
      </p>

      <section aria-labelledby="related-h" className="space-y-2">
        <h2 id="related-h" className="text-lg font-black uppercase tracking-tight">More guides</h2>
        <ul className="flex flex-wrap gap-2">
          {related.map((o) => (
            <li key={o.slug}>
              <Link href={"/guides/" + o.slug} className="inline-block rounded-full border-2 border-ink bg-white px-3 py-1 text-sm font-bold hover:bg-neutral-100">
                {o.shortTitle}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/guides" className="inline-block rounded-full border-2 border-ink bg-ink px-3 py-1 text-sm font-bold text-white">
              All guides
            </Link>
          </li>
        </ul>
      </section>
    </article>
  );
}
