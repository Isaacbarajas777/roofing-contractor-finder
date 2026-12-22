import Image from "next/image";
import Link from "next/link";
import { Logo, RoofEmblem } from "../Logo";
import { PickButton, StyleFlow, StylePanel } from "./StyleFlow";

const manrope = { fontFamily: "var(--font-manrope), system-ui, sans-serif" };

const TILES = [
  { key: "shingle", label: "Shingle", img: "/images/styles/roof-shingle-detail.jpg", alt: "Gray architectural shingles" },
  { key: "tile", label: "Tile", img: "/images/styles/roof-tile.jpg", alt: "Clay tile roof" },
  { key: "metal", label: "Metal", img: "/images/styles/roof-metal.jpg", alt: "Standing seam metal roof" },
  { key: "flat", label: "Flat", img: "/images/styles/roof-flat.jpg", alt: "Flat roof home" },
] as const;

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true">
      <path d="m4 10.5 4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Style5() {
  return (
    <StyleFlow theme="ad">
      <div className="pt-11 bg-white pb-10 text-[#0A1633]" style={manrope}>
        <header className="border-b border-slate-200">
          <div className="mx-auto flex h-14 max-w-[1040px] items-center justify-between px-4 sm:px-6">
            <Link href="/" aria-label="Roofing Contractor Finder home" className="flex items-center gap-2">
              <RoofEmblem className="h-8 w-8" />
              <span className="text-[12.5px] font-extrabold uppercase tracking-[0.03em]">Roofing Contractor <span className="text-[#0A58E6]">Finder</span></span>
            </Link>
            <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-slate-700"><Check /> Free estimate</span>
          </div>
        </header>

        <main className="mx-auto max-w-[1040px] px-4 pt-5 sm:px-6 sm:pt-10">
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-12">
            <div>
              <h1 className="text-[2rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.75rem] lg:text-[3.25rem]">
                Need a roofer?<br />
                <span className="text-[#0A58E6]">Get matched in 60 seconds.</span>
              </h1>
              <p className="mt-3 text-[16px] leading-relaxed text-slate-600 sm:text-[17px]">
                Answer a few quick questions and a local roofing contractor will contact you with a free estimate.
              </p>
            </div>

            <StylePanel
              className="mt-5 lg:mt-0"
              idle={
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_40px_-20px_rgba(10,22,51,0.4)] sm:p-6">
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="h-1.5 flex-1 rounded-full bg-[#16A34A]" />
                    <span className="h-1.5 flex-1 rounded-full bg-slate-200" />
                    <span className="h-1.5 flex-1 rounded-full bg-slate-200" />
                  </div>
                  <p className="mt-3 text-[13px] font-bold uppercase tracking-[0.08em] text-[#0A58E6]">Step 1 of 3</p>
                  <h2 className="mt-1 text-[1.375rem] font-extrabold tracking-tight">What kind of roof do you have?</h2>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {TILES.map((t) => (
                      <PickButton
                        key={t.key}
                        service={t.key}
                        className="group overflow-hidden rounded-xl border-2 border-slate-200 bg-white text-left transition hover:border-[#0A58E6] active:scale-[0.98]"
                      >
                        <span className="relative block aspect-[16/10] bg-slate-100">
                          <Image src={t.img} alt={t.alt} fill sizes="(min-width:1024px) 240px, 45vw" className="object-cover" />
                        </span>
                        <span className="flex items-center justify-between px-3.5 py-3">
                          <span className="text-[17px] font-extrabold">{t.label}</span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0A58E6] text-white" aria-hidden="true">
                            <svg viewBox="0 0 20 20" className="h-3.5 w-3.5"><path d="M4 10h11m-4-4.5 4.5 4.5-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          </span>
                        </span>
                      </PickButton>
                    ))}
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <PickButton service="repair" className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-[#0A1633] bg-[#0A1633] px-3 text-[15px] font-extrabold text-white transition active:scale-[0.98]">
                      I have a leak
                    </PickButton>
                    <PickButton service="storm" className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-[#0A1633] bg-white px-3 text-[15px] font-extrabold text-[#0A1633] transition active:scale-[0.98]">
                      Storm damage
                    </PickButton>
                  </div>
                  <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[13px] font-semibold text-slate-700">
                    <li className="inline-flex items-center gap-1.5"><Check /> 100% free</li>
                    <li className="inline-flex items-center gap-1.5"><Check /> No obligation</li>
                    <li className="inline-flex items-center gap-1.5"><Check /> Takes about a minute</li>
                  </ul>
                </div>
              }
            />
          </div>

          <section className="mt-12 border-t border-slate-200 pt-10">
            <h2 className="text-[1.5rem] font-extrabold tracking-tight">What happens next</h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                ["1", "Tell us about your roof", "Tap your roof type or problem above."],
                ["2", "Share your contact details", "Name, phone, and ZIP code."],
                ["3", "Get your free estimate", "A local roofing contractor reaches out to schedule it."],
              ].map(([n, t, b]) => (
                <li key={n} className="flex gap-3 rounded-xl bg-slate-50 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0A58E6] text-[14px] font-extrabold text-white">{n}</span>
                  <span>
                    <span className="block text-[16px] font-bold">{t}</span>
                    <span className="block text-[14px] text-slate-600">{b}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </main>

        <footer className="mx-auto mt-12 max-w-[1040px] border-t border-slate-200 px-4 py-8 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Logo />
            <p className="text-[13px] text-slate-600">Roofing Contractor Finder connects homeowners with local roofing contractors. <Link href="/privacy" className="underline underline-offset-2">Privacy</Link> · <Link href="/terms" className="underline underline-offset-2">Terms</Link></p>
          </div>
        </footer>
      </div>
    </StyleFlow>
  );
}
