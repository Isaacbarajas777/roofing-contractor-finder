import Link from "next/link";

/** Slim switcher pinned to the top of each /styles/N page. */
export function StyleBar({ current }: { current: number }) {
  return (
    <nav
      aria-label="Style switcher"
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0A1633]/95 text-white backdrop-blur"
    >
      <div className="mx-auto flex h-11 max-w-[1280px] items-center justify-between gap-2 px-3 sm:px-6">
        <Link href="/styles" className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[13px] font-semibold text-slate-200 hover:text-white">
          <span aria-hidden="true">←</span> All styles
        </Link>
        <div className="flex items-center gap-1">
          <span className="mr-1 hidden text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-400 sm:inline">Style</span>
          {[1, 2, 3, 4, 5].map((n) => (
            <Link
              key={n}
              href={"/styles/" + n}
              aria-current={n === current ? "page" : undefined}
              aria-label={"Style " + n}
              className={
                "flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-semibold transition-colors " +
                (n === current ? "bg-white text-[#0A1633]" : "text-slate-200 hover:bg-white/10 hover:text-white")
              }
            >
              {n}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
