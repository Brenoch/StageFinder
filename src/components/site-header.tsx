import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-md bg-[var(--blue)] text-sm font-black text-white">
            SF
          </span>
          <span className="text-lg font-black">StageFinder</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-bold text-[var(--muted)] md:flex">
          <Link href="/#vagas" className="hover:text-[var(--foreground)]">
            Vagas
          </Link>
          <Link href="/#alertas" className="hover:text-[var(--foreground)]">
            Alertas
          </Link>
          <Link href="/admin" className="hover:text-[var(--foreground)]">
            Admin
          </Link>
        </nav>
        <Link
          href="/login"
          className="rounded-md border border-[var(--line)] bg-white px-4 py-2 text-sm font-black text-[var(--foreground)] transition hover:border-[var(--blue)]"
        >
          Entrar
        </Link>
      </div>
    </header>
  );
}
