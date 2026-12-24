import Link from "next/link";

export function Header() {
  return (
    <header className="border-b-4 border-ink bg-ink text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-black uppercase tracking-tight">
          <span aria-hidden className="inline-block h-4 w-4 bg-accent" />
          GameDay Rules
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-1 text-sm font-bold uppercase tracking-wide">
          <Link href="/nfl" className="rounded px-3 py-2 hover:bg-white/10">
            NFL
          </Link>
          <Link href="/nba" className="rounded px-3 py-2 hover:bg-white/10">
            NBA
          </Link>
        </nav>
      </div>
    </header>
  );
}
