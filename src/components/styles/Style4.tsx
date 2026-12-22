import Image from "next/image";
import Link from "next/link";
import { Logo } from "../Logo";
import { PickButton, StyleFlow, StylePanel } from "./StyleFlow";

const manrope = { fontFamily: "var(--font-manrope), system-ui, sans-serif" };

const TILES = [
  { key: "replacement", label: "New roof", sub: "Full replacement" },
  { key: "repair", label: "Leak repair", sub: "Leaks & flashing" },
  { key: "storm", label: "Storm damage", sub: "Wind or hail" },
  { key: "inspection", label: "Inspection", sub: "Free check-up" },
] as const;

export function Style4() {
  return (
    <StyleFlow theme="split">
      <div className="pt-11 bg-white pb-10 text-[#0A1633]" style={manrope}>
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-10">
            <Link href="/" aria-label="Roofing Contractor Finder home"><Logo /></Link>
            <div className="flex items-center gap-3">
              <Link href="/es" className="text-[14px] font-semibold text-slate-600 hover:text-[#0A1633]">ES</Link>
              <PickButton className="hidden h-10 items-center rounded-full bg-[#0A1633] px-5 text-[14px] font-bold text-white transition hover:bg-[#14244d] sm:inline-flex">
                Get matched
              </PickButton>
            </div>
          </div>
        </header>

        <section className="lg:grid lg:min-h-[calc(100vh-64px)] lg:grid-cols-2">
          <div className="flex items-center bg-white px-4 pb-10 pt-8 sm:px-8 lg:px-14 lg:py-16 xl:px-20">
            <div className="w-full max-w-[560px]">
              <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[13px] font-semibold text-slate-700">
                <span className="h-2 w-2 rounded-full bg-[#0A58E6]" aria-hidden="true" />
                Free estimates from local roofers
              </p>
              <h1 className="mt-5 text-[2.75rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[3.75rem] lg:text-[4.25rem]">
                Your roof,<br />handled in<br />
                <span className="text-[#0A58E6]">three taps.</span>
              </h1>
              <p className="mt-5 max-w-[28rem] text-[17px] leading-relaxed text-slate-600">
                Pick what you need below. Answer two quick questions, and a roofing contractor near you follows up with a free estimate.
              </p>

              <StylePanel
                className="mt-7"
                idle={
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_24px_60px_-30px_rgba(10,22,51,0.35)] sm:p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-[15px] font-bold">What do you need help with?</p>
                      <p className="text-[13px] font-semibold text-slate-500">Step 1 of 3</p>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      {TILES.map((t) => (
                        <PickButton
                          key={t.key}
                          service={t.key}
                          className="group flex min-h-[84px] flex-col items-start justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left transition hover:border-[#0A58E6] hover:bg-white active:scale-[0.98]"
                        >
                          <span className="text-[16px] font-bold">{t.label}</span>
                          <span className="text-[13px] text-slate-600">{t.sub}</span>
                        </PickButton>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 text-[13px]">
                      <span className="font-semibold text-slate-500">Or by roof type:</span>
                      {([["shingle", "Shingle"], ["tile", "Tile"], ["metal", "Metal"], ["flat", "Flat"]] as const).map(([k, l]) => (
                        <PickButton key={k} service={k} className="rounded-full border border-slate-200 px-3 py-1.5 font-semibold text-[#0A1633] transition hover:border-[#0A58E6] hover:text-[#0A58E6] active:scale-[0.97]">
                          {l}
                        </PickButton>
                      ))}
                    </div>
                  </div>
                }
              />

              <div className="mt-6 grid grid-cols-[1.6fr_1fr] gap-2.5 lg:hidden">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
                  <Image src="/images/styles/roof-metal.jpg" alt="Modern farmhouse with a dark standing seam metal roof" fill sizes="60vw" className="object-cover" />
                </div>
                <div className="grid grid-rows-2 gap-2.5">
                  <div className="relative overflow-hidden rounded-2xl bg-slate-100">
                    <Image src="/images/styles/roof-tile.jpg" alt="Clay tile roof" fill sizes="30vw" className="object-cover" />
                  </div>
                  <div className="relative overflow-hidden rounded-2xl bg-slate-100">
                    <Image src="/images/styles/roof-shingle-detail.jpg" alt="Architectural shingles" fill sizes="30vw" className="object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative isolate hidden overflow-hidden bg-[#0A1633] px-4 py-10 sm:px-8 lg:block lg:px-14 lg:py-16">
            <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#0A58E6]/40 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-[#0A58E6]/25 blur-3xl" aria-hidden="true" />
            <div className="relative mx-auto max-w-[560px]">
              <div className="rounded-[20px] border border-white/10 bg-white/5 p-2.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] lg:aspect-[5/4]">
                  <Image src="/images/styles/roof-metal.jpg" alt="Modern farmhouse with a dark standing seam metal roof" fill priority sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  ["/images/styles/roof-tile.jpg", "Clay tile roof"],
                  ["/images/styles/roof-shingle-detail.jpg", "Architectural shingles"],
                  ["/images/styles/roof-flat.jpg", "Flat roof home"],
                ].map(([src, alt]) => (
                  <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10">
                    <Image src={src} alt={alt} fill sizes="180px" className="object-cover" />
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-slate-300">
                Shingle, tile, metal, and flat roofs. Replacement, repair, storm damage, and inspections.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-8 lg:px-14 lg:py-20">
            <h2 className="text-[2rem] font-extrabold tracking-[-0.035em] sm:text-[2.5rem]">Simple from start to finish.</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                ["01", "Tap what you need", "Choose a project or roof type to begin."],
                ["02", "Add a few details", "Roof type and timing, then your contact info and ZIP."],
                ["03", "Hear from a roofer", "A local roofing contractor reaches out to schedule your free estimate."],
              ].map(([n, t, b]) => (
                <div key={n} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <span className="text-[14px] font-extrabold tracking-wider text-[#0A58E6]">{n}</span>
                  <h3 className="mt-3 text-[19px] font-bold tracking-[-0.01em]">{t}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-14">
            <Logo />
            <p className="text-[13px] text-slate-600">Roofing Contractor Finder connects homeowners with local roofing contractors. <Link href="/privacy" className="underline underline-offset-2">Privacy</Link></p>
          </div>
        </footer>
      </div>
    </StyleFlow>
  );
}
