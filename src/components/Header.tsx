import Link from "next/link";
import { activeLeagues } from "@/lib/venues";

export function Header() {
  const leagues = activeLeagues();
  return (
    <header className="border-b-4 border-ink bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-black uppercase tracking-tight">
          <span aria-hidden className="inline-block h-4 w-4 bg-accent" />
          GameDay Rules
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-0.5 text-sm font-bold uppercase tracking-wide sm:gap-1">
          {leagues.map((l) => (
            <Link key={l} href={"/" + l.toLowerCase()} className="rounded px-2 py-2 hover:bg-white/10 sm:px-3">
              {l}
            </Link>
          ))}
          <Link href="/guides" className="rounded px-2 py-2 hover:bg-white/10 sm:px-3">
            Guides
          </Link>
        </nav>
      </div>
    </header>
  );
}
