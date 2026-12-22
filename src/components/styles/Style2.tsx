import Image from "next/image";
import Link from "next/link";
import { Logo, RoofEmblem } from "../Logo";
import { PickButton, StyleFlow, StylePanel, ZipStart } from "./StyleFlow";

const manrope = { fontFamily: "var(--font-manrope), system-ui, sans-serif" };

function Icon({ kind }: { kind: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
      {kind === "shingle" && (<><path d="M3 17 16 6l13 11" {...common} /><path d="M7 15v11h18V15" {...common} /><path d="M7 20h18M11 20v6M17 20v6M23 20v6" {...common} /></>)}
      {kind === "tile" && (<><path d="M3 17 16 6l13 11" {...common} /><path d="M6 19c2-3 4-3 6 0s4 3 6 0 4-3 6 0 3 2 3 2M6 25c2-3 4-3 6 0s4 3 6 0 4-3 6 0 3 2 3 2" {...common} /></>)}
      {kind === "metal" && (<><path d="M3 17 16 6l13 11" {...common} /><path d="M9 12v14M14 8v18M19 8v18M24 12v14" {...common} /></>)}
      {kind === "flat" && (<><path d="M5 13h22v13H5z" {...common} /><path d="M5 13l4-5h14l4 5" {...common} /><path d="M10 19h5v7" {...common} /></>)}
      {kind === "storm" && (<><path d="M9 19a5 5 0 0 1 .6-9.9A7 7 0 0 1 23 11a4 4 0 0 1 0 8" {...common} /><path d="m16 18-3 6h4l-2 5" {...common} /></>)}
      {kind === "repair" && (<><path d="M16 4s-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13z" {...common} /><path d="M13 18a3 3 0 0 0 3 3" {...common} /></>)}
    </svg>
  );
}

const GRID = [
  { key: "shingle", title: "Asphalt shingle", sub: "Roof replacement or repair" },
  { key: "tile", title: "Tile roof", sub: "Clay or concrete tile" },
  { key: "metal", title: "Metal roof", sub: "Standing seam or panels" },
  { key: "flat", title: "Flat / low-slope", sub: "Membrane or built-up" },
  { key: "storm", title: "Storm & hail damage", sub: "Wind, hail, heavy rain" },
  { key: "repair", title: "Leak repair", sub: "Active leaks and flashing" },
] as const;

export function Style2() {
  return (
    <StyleFlow theme="utility">
      <div className="pt-11 bg-white pb-10 text-[#0A1633]" style={manrope}>
        <div className="bg-[#0A1633] text-white">
          <header className="border-b border-white/10">
            <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-4 sm:px-6">
              <Link href="/" aria-label="Roofing Contractor Finder home" className="flex items-center gap-2">
                <RoofEmblem className="h-8 w-8" />
                <span className="text-[13px] font-extrabold uppercase tracking-[0.04em]">Roofing Contractor <span className="text-[#7FB0FF]">Finder</span></span>
              </Link>
              <Link href="/es" className="text-[13px] font-bold text-slate-200 hover:text-white">ES</Link>
            </div>
          </header>
          <div className="mx-auto max-w-[1120px] px-4 pb-7 pt-6 sm:px-6 sm:pb-10 sm:pt-9">
            <h1 className="text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-[2.5rem]">Find a roofer in your area</h1>
            <p className="mt-2 text-[15px] text-slate-300 sm:text-[17px]">Enter your ZIP code, or tap what you need below.</p>
            <StylePanel
              className="mt-5 max-w-[760px]"
              idle={
                <ZipStart
                  className="flex flex-wrap gap-2 rounded-md bg-white p-1.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)]"
                  inputClassName="h-14 min-w-0 flex-1 rounded bg-white px-4 text-[18px] font-semibold text-[#0A1633] placeholder:font-normal placeholder:text-slate-500 focus:outline-none"
                  buttonClassName="h-14 shrink-0 rounded bg-[#0A58E6] px-5 text-[16px] font-extrabold text-white transition hover:bg-[#0847bd] active:scale-[0.98] sm:px-8"
                  buttonLabel="Search"
                  placeholder="Enter ZIP code"
                />
              }
            />
          </div>
        </div>

        <section className="mx-auto max-w-[1120px] px-4 pt-6 sm:px-6 sm:pt-8">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-[1.125rem] font-extrabold tracking-tight sm:text-[1.375rem]">What do you need help with?</h2>
            <span className="text-[13px] font-semibold text-slate-500">Tap to start</span>
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
            {GRID.map((g) => (
              <li key={g.key}>
                <PickButton
                  service={g.key}
                  className="group flex h-full min-h-[124px] w-full flex-col items-start justify-between gap-3 rounded-md border-2 border-slate-200 bg-white p-3.5 text-left shadow-[0_2px_0_#CBD5E1] transition hover:border-[#0A1633] active:translate-y-[2px] active:shadow-none sm:min-h-[140px] sm:p-5"
                >
                  <span className="flex w-full items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded bg-[#EAF1FE] text-[#0A58E6] transition-colors group-hover:bg-[#0A58E6] group-hover:text-white">
                      <Icon kind={g.key} />
                    </span>
                    <svg viewBox="0 0 20 20" className="mt-1 h-4 w-4 text-slate-400 group-hover:text-[#0A1633]" aria-hidden="true"><path d="m7.5 4.5 5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                  <span>
                    <span className="block text-[15px] font-extrabold leading-tight sm:text-[17px]">{g.title}</span>
                    <span className="mt-0.5 block text-[12.5px] leading-snug text-slate-600 sm:text-[14px]">{g.sub}</span>
                  </span>
                </PickButton>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto mt-10 max-w-[1120px] px-4 sm:px-6">
          <div className="grid overflow-hidden rounded-md border-2 border-[#0A1633] lg:grid-cols-[1fr_minmax(0,0.8fr)]">
            <div className="p-5 sm:p-8">
              <h2 className="text-[1.375rem] font-extrabold tracking-tight">How it works</h2>
              <ol className="mt-4 grid gap-4">
                {[
                  ["1", "Choose your roof or project", "Tap a button above or search by ZIP code."],
                  ["2", "Answer two quick questions", "Tell us the details and when you want the work done."],
                  ["3", "Get a free estimate", "A local roofing contractor contacts you to schedule it."],
                ].map(([n, t, b]) => (
                  <li key={n} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-[#0A1633] text-[13px] font-extrabold text-white">{n}</span>
                    <span>
                      <span className="block text-[16px] font-bold">{t}</span>
                      <span className="block text-[14px] text-slate-600">{b}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <dl className="mt-6 grid grid-cols-3 divide-x-2 divide-slate-200 border-y-2 border-slate-200 text-center">
                {[["Free", "estimates"], ["No", "obligation"], ["50", "states"]].map(([a, b]) => (
                  <div key={b} className="py-3">
                    <dt className="text-[1.25rem] font-extrabold">{a}</dt>
                    <dd className="text-[13px] text-slate-600">{b}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative hidden min-h-[320px] lg:block">
              <Image src="/images/styles/roof-metal.jpg" alt="Farmhouse with a dark standing seam metal roof" fill sizes="420px" className="object-cover" />
            </div>
          </div>
        </section>

        <footer className="mt-12 border-t-2 border-slate-200">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <Logo />
            <p className="text-[13px] text-slate-600">Roofing Contractor Finder connects homeowners with local roofing contractors. <Link href="/privacy" className="underline underline-offset-2">Privacy</Link></p>
          </div>
        </footer>
      </div>
    </StyleFlow>
  );
}
