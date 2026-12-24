import type { Metadata } from "next";
import { VenueBrowser } from "@/components/VenueBrowser";
import { latestVerified, venueCount, venues, verifiedMonth } from "@/lib/venues";

export const metadata: Metadata = {
  title: { absolute: "GameDay Rules: NFL & NBA Bag Policies, Prohibited Items & Game-Day Rules" },
  description: `Look up the bag policy, max bag size, prohibited items, cashless rules, parking and transit for all ${venueCount(
    "NFL",
  )} NFL stadiums and ${venueCount("NBA")} NBA arenas.`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const sorted = [...venues].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">Can I bring this bag?</h1>
        <p className="max-w-3xl text-base text-neutral-800 sm:text-lg">
          Bag policies, max bag sizes, prohibited items, cashless rules, parking and transit for all{" "}
          <strong>{venueCount("NFL")} NFL stadiums</strong> and <strong>{venueCount("NBA")} NBA arenas</strong>. Checked
          against official venue pages. <span className="font-semibold">Verified {verifiedMonth(latestVerified())}.</span>
        </p>
      </section>
      <VenueBrowser venues={sorted} />
    </div>
  );
}
