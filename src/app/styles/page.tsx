import Link from "next/link";
import { Logo } from "@/components/Logo";
import { STYLES } from "@/components/styles/styles-meta";

export default function StylesIndex() {
  return (
    <div className="min-h-screen bg-slate-50 text-[#0A1633]" style={{ fontFamily: "var(--font-manrope), system-ui, sans-serif" }}>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="Roofing Contractor Finder home"><Logo /></Link>
          <Link href="/" className="text-[14px] font-semibold text-slate-600 hover:text-[#0A1633]">Current site</Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        <h1 className="text-[2rem] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[2.5rem]">5 style options</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
          Each option is a full working page. Tap one to open it, try the buttons, and use the bar at the bottom to jump between styles.
        </p>
        <ol className="mt-8 grid gap-4">
          {STYLES.map((s) => (
            <li key={s.n}>
              <Link
                href={"/styles/" + s.n}
                className="group flex items-center gap-4 rounded-xl border border-slate-300 bg-white p-5 shadow-sm transition hover:border-[#0A58E6] hover:bg-blue-50/40 active:scale-[0.99]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#0A1633] text-[20px] font-extrabold text-white">{s.n}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-bold">Style {s.n}: {s.name}</span>
                  <span className="mt-1 block text-[15px] leading-snug text-slate-600">{s.desc}</span>
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0A58E6] text-white transition-colors group-hover:bg-[#0847bd]" aria-hidden="true">
                  <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]">
                    <path d="M4 10h11m-4-4.5 4.5 4.5-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </main>
    </div>
  );
}
