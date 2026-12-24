import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-3 py-10 text-center">
      <h1 className="text-3xl font-black">Venue not found</h1>
      <p>That page doesn&apos;t exist. Try searching all venues instead.</p>
      <Link href="/" className="inline-block rounded border-2 border-ink bg-white px-4 py-2 font-bold underline">
        All venues
      </Link>
    </div>
  );
}
