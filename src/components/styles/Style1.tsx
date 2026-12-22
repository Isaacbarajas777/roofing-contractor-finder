import Image from "next/image";
import Link from "next/link";
import { Logo } from "../Logo";
import { PickButton, StyleFlow, StylePanel, ZipStart } from "./StyleFlow";

const manrope = { fontFamily: "var(--font-manrope), system-ui, sans-serif" };

const CARDS = [
  { key: "shingle", title: "Asphalt shingle roofs", body: "The most common residential roof in the U.S.", img: "/images/styles/roof-shingle-detail.jpg", alt: "Close-up of gray architectural asphalt shingles" },
  { key: "tile", title: "Tile roofs", body: "Clay and concrete tile, common in the Southwest and Florida.", img: "/images/styles/roof-tile.jpg", alt: "Southwestern home with a terracotta clay tile roof" },
  { key: "metal", title: "Metal roofs", body: "Standing seam and metal panel roofs.", img: "/images/styles/roof-metal.jpg", alt: "Farmhouse with a dark standing seam metal roof" },
  { key: "flat", title: "Flat & low-slope roofs", body: "Membrane roofs on flat sections and additions.", img: "/images/styles/roof-flat.jpg", alt: "Contemporary home with a flat roof" },
] as const;

const SERVICES = [
  { key: "replacement", label: "Full roof replacement" },
  { key: "repair", label: "Leak repair" },
  { key: "storm", label: "Storm & hail damage" },
  { key: "inspection", label: "Free inspection" },
  { key: "shingle", label: "Asphalt shingle roofs" },
  { key: "tile", label: "Tile roofs" },
  { key: "metal", label: "Metal roofs" },
  { key: "flat", label: "Flat & low-slope roofs" },
] as const;

const STEPS = [
  ["Tell us about your roof", "Pick your roof type or project, and answer two quick questions."],
  ["Share how to reach you", "Add your name, phone, and ZIP code. It takes about a minute."],
  ["A local roofer contacts you", "A roofing contractor serving your area reaches out to schedule a free estimate."],
];

export function Style1() {
  return (
    <StyleFlow theme="photo">
      <div className="pt-11 bg-white pb-10 text-[#0A1633]" style={manrope}>
        <section className="relative isolate overflow-hidden bg-[#0A1633]">
          <Image src="/images/styles/roof-shingle-home.jpg" alt="Two-story suburban home with a dark architectural shingle roof" fill priority sizes="100vw" className="-z-20 object-cover object-[62%_35%]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,22,51,0.72)_0%,rgba(10,22,51,0.55)_40%,rgba(10,22,51,0.82)_100%)]" aria-hidden="true" />
          <header className="relative">
            <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
              <Link href="/" aria-label="Roofing Contractor Finder home"><Logo tone="dark" /></Link>
              <Link href="/es" className="rounded-md border border-white/40 px-3 py-1.5 text-[14px] font-semibold text-white hover:bg-white/10">Español</Link>
            </div>
          </header>
          <div className="relative mx-auto max-w-[1200px] px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-32 lg:pt-32">
            <div className="mx-auto max-w-[820px] text-center">
              <h1 className="text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.25rem]">
                Find a trusted roofer near you.
              </h1>
              <p className="mx-auto mt-4 max-w-[34rem] text-[17px] leading-relaxed text-slate-100 sm:text-lg">
                Tell us about your roof and get a free estimate from a local roofing contractor.
              </p>
              <StylePanel
                className="mx-auto mt-8 max-w-[760px] text-left"
                idle={
                  <ZipStart
                    className="flex flex-col gap-2 rounded-xl bg-white p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] sm:flex-row sm:items-center"
                    select={{
                      className: "h-14 w-full rounded-lg border border-slate-200 bg-white px-3 text-[16px] text-[#0A1633] focus:border-[#0A58E6] focus:outline-none sm:flex-1 sm:border-0",
                      placeholder: "What do you need?",
                      options: [...SERVICES],
                    }}
                    inputClassName="h-14 w-full rounded-lg border border-slate-200 bg-white px-4 text-[16px] text-[#0A1633] placeholder:text-slate-500 focus:border-[#0A58E6] focus:outline-none sm:w-40 sm:border-0 sm:border-l sm:border-slate-200 sm:rounded-none"
                    buttonClassName="h-14 w-full rounded-lg bg-[#0A58E6] px-7 text-[17px] font-bold text-white transition hover:bg-[#0847bd] active:scale-[0.99] sm:w-auto"
                    buttonLabel="Find roofers"
                  />
                }
              />
              <p className="mt-4 text-[14px] text-slate-200">Free estimates · No obligation · Nationwide</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-[1.75rem] font-extrabold tracking-[-0.02em] sm:text-[2.125rem]">Browse by roof type</h2>
              <p className="mt-2 text-[16px] text-slate-600">Tap your roof to start. We&apos;ll ask what you need next.</p>
            </div>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CARDS.map((c) => (
              <li key={c.key}>
                <PickButton service={c.key} className="group block w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#0A58E6] hover:shadow-md active:scale-[0.99]">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-slate-100">
                    <Image src={c.img} alt={c.alt} fill sizes="(min-width:1024px) 280px, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </span>
                  <span className="flex items-center justify-between gap-3 p-4">
                    <span>
                      <span className="block text-[17px] font-bold">{c.title}</span>
                      <span className="mt-1 block text-[14px] leading-snug text-slate-600">{c.body}</span>
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0A58E6] text-white" aria-hidden="true">
                      <svg viewBox="0 0 20 20" className="h-4 w-4"><path d="M4 10h11m-4-4.5 4.5 4.5-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                  </span>
                </PickButton>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              { key: "storm", title: "Storm & hail damage", body: "Missing shingles, dents, and leaks after wind, hail, or heavy rain." },
              { key: "repair", title: "Leak repair", body: "Active leaks, damaged flashing, and worn spots that need fixing." },
            ].map((p) => (
              <PickButton key={p.key} service={p.key as "storm" | "repair"} className="group flex w-full items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 text-left transition hover:border-[#0A58E6] hover:bg-blue-50/40 active:scale-[0.99]">
                <span>
                  <span className="block text-[17px] font-bold">{p.title}</span>
                  <span className="mt-1 block text-[14px] text-slate-600">{p.body}</span>
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0A58E6]/30 text-[#0A58E6] group-hover:bg-[#0A58E6] group-hover:text-white" aria-hidden="true">
                  <svg viewBox="0 0 20 20" className="h-4 w-4"><path d="M4 10h11m-4-4.5 4.5 4.5-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </PickButton>
            ))}
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:px-8 lg:py-20">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-200 lg:aspect-auto lg:min-h-[420px]">
              <Image src="/images/styles/roof-worker.jpg" alt="Roofer in a safety harness installing shingles on a sloped roof" fill sizes="(min-width:1024px) 520px, 100vw" className="object-cover" />
            </div>
            <div>
              <h2 className="text-[1.75rem] font-extrabold tracking-[-0.02em] sm:text-[2.125rem]">How matching works</h2>
              <ol className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                {STEPS.map(([t, b], i) => (
                  <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5">
                    <span className="text-[1.5rem] font-extrabold leading-none text-[#0A58E6]">{i + 1}</span>
                    <div>
                      <h3 className="text-[17px] font-bold">{t}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{b}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <footer className="bg-[#0A1633] text-slate-300">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <Logo tone="dark" />
            <p className="text-[13px]">Roofing Contractor Finder connects homeowners with local roofing contractors. <Link href="/privacy" className="underline underline-offset-2">Privacy</Link></p>
          </div>
        </footer>
      </div>
    </StyleFlow>
  );
}
