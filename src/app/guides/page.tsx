import type { Metadata } from "next";
import Link from "next/link";
import { getGuides } from "@/lib/guides";
import { SITE_NAME, SITE_URL, latestVerified, leagueListSummary, verifiedMonth } from "@/lib/venues";

const TITLE = "Stadium & Arena Guides: Bag Policies, Chargers, Cashless & Water Bottles Compared";
const DESCRIPTION =
  "Cross-venue guides comparing bag policies, portable charger rules, cashless status and water bottle rules across " +
  leagueListSummary() +
  " venues.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/guides" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/guides", type: "website" },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function GuidesIndexPage() {
  const guides = getGuides();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: TITLE,
      description: DESCRIPTION,
      url: SITE_URL + "/guides",
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL + "/" },
      hasPart: guides.map((g) => ({ "@type": "Article", headline: g.h1, url: SITE_URL + "/guides/" + g.slug })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "All venues", item: SITE_URL + "/" },
        { "@type": "ListItem", position: 2, name: "Guides", item: SITE_URL + "/guides" },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link href="/" className="underline">All venues</Link> <span aria-hidden>/</span> Guides
      </nav>
      <section className="space-y-2">
        <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">Stadium &amp; Arena Guides</h1>
        <p className="max-w-3xl text-neutral-800">
          Side-by-side comparisons of bag policies and game-day rules across {leagueListSummary()} venues.{" "}
          <span className="font-semibold">Verified {verifiedMonth(latestVerified())}.</span>
        </p>
      </section>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <li key={g.slug}>
            <Link
              href={"/guides/" + g.slug}
              className="group flex h-full flex-col gap-2 rounded-md border-2 border-ink bg-white p-4 shadow-[3px_3px_0_0_#0b0f14] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#0b0f14]"
            >
              <h2 className="text-lg font-black leading-tight group-hover:underline">{g.h1}</h2>
              <p className="text-sm text-neutral-700">{g.description}</p>
              <span className="mt-auto pt-1 text-sm font-bold uppercase tracking-wide text-accent">Read guide →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
