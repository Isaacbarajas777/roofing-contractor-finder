import Image from "next/image";
import Link from "next/link";
import { Logo } from "../Logo";
import { PickButton, StyleFlow, StylePanel } from "./StyleFlow";

const serif = { fontFamily: "var(--font-fraunces), Georgia, serif" };

const LIST = [
  { n: "01", key: "replacement", title: "Full roof replacement", body: "For roofs at the end of their life, or when repairs no longer make sense." },
  { n: "02", key: "shingle", title: "Asphalt shingle roofs", body: "Architectural and designer shingles for traditional and modern homes." },
  { n: "03", key: "tile", title: "Tile roofs", body: "Clay and concrete tile, common across the Southwest, Florida, and California." },
  { n: "04", key: "metal", title: "Metal roofs", body: "Standing seam and metal panels with a clean, lasting profile." },
  { n: "05", key: "flat", title: "Flat & low-slope roofs", body: "Membrane and built-up systems on flat sections, additions, and garages." },
  { n: "06", key: "storm", title: "Storm & hail damage", body: "Missing shingles, dents, and leaks after wind, hail, or heavy rain." },
] as const;

export function Style3() {
  return (
    <StyleFlow theme="editorial">
      <div className="pt-11 bg-[#F6F3EC] pb-10 text-[#1C1A17]">
        <header className="border-b border-[#D9D2C3]">
          <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
            <Link href="/" aria-label="Roofing Contractor Finder home"><Logo /></Link>
            <nav className="flex items-center gap-6 text-[14px]">
              <a href="#services" className="hidden text-[#5B564C] hover:text-[#1C1A17] sm:inline">Services</a>
              <Link href="/es" className="text-[#5B564C] hover:text-[#1C1A17]">Español</Link>
            </nav>
          </div>
        </header>

        <section className="mx-auto max-w-[1240px] px-5 pb-14 pt-10 sm:px-8 lg:pb-24 lg:pt-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7 lg:pt-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#0A58E6]">Roof replacement &amp; repair</p>
              <h1 className="mt-5 text-[2.75rem] leading-[0.98] tracking-[-0.025em] sm:text-[4rem] lg:text-[5rem]" style={serif}>
                A better roof,<br />
                <span className="italic text-[#3A3630]">matched to</span> a<br />
                local craftsman.
              </h1>
              <p className="mt-6 max-w-[30rem] text-[17px] leading-[1.65] text-[#4A463E] sm:text-[18px]">
                Tell us about your home and we&apos;ll connect you with a roofing contractor in your area for a free, no-obligation estimate.
              </p>

              <StylePanel
                className="mt-8 max-w-[34rem]"
                idle={
                  <div className="border-y border-[#1C1A17]">
                    <PickButton service="replacement" className="group flex w-full items-center justify-between gap-4 py-5 text-left">
                      <span>
                        <span className="block text-[1.5rem] leading-tight" style={serif}>Start your estimate</span>
                        <span className="mt-1 block text-[14px] text-[#5B564C]">Three short questions, about a minute.</span>
                      </span>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1C1A17] text-[#F6F3EC] transition-colors group-hover:bg-[#0A58E6]" aria-hidden="true">
                        <svg viewBox="0 0 20 20" className="h-5 w-5"><path d="M4 10h11m-4-4.5 4.5 4.5-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </span>
                    </PickButton>
                  </div>
                }
              />
            </div>

            <div className="relative lg:col-span-5">
              <div className="relative ml-8 aspect-[3/4] overflow-hidden bg-[#E3DCCD] sm:ml-16 lg:ml-6">
                <Image src="/images/styles/roof-luxury.jpg" alt="Modern home with a steep dark roof, cedar accents, and tall windows at golden hour" fill priority sizes="(min-width:1024px) 480px, 90vw" className="object-cover" />
              </div>
              <div className="absolute -bottom-6 left-0 hidden aspect-[4/3] w-[46%] overflow-hidden border-[6px] border-[#F6F3EC] bg-[#E3DCCD] sm:block lg:-left-10">
                <Image src="/images/styles/roof-shingle-detail.jpg" alt="Close-up of architectural shingles along a roof ridge" fill sizes="240px" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="border-t border-[#D9D2C3]">
          <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20">
            <div className="lg:col-span-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#0A58E6]">Services</p>
              <h2 className="mt-4 text-[2.25rem] leading-[1.02] tracking-[-0.02em] sm:text-[2.75rem]" style={serif}>What can we help with?</h2>
              <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-[#4A463E]">Choose the closest match. Each one opens the next question.</p>
            </div>
            <ol className="border-t border-[#1C1A17] lg:col-span-8">
              {LIST.map((item) => (
                <li key={item.key} className="border-b border-[#D9D2C3]">
                  <PickButton service={item.key} className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 text-left transition-colors hover:bg-[#EFEBE1] active:bg-[#E9E3D6] sm:grid-cols-[3.5rem_1fr_auto] sm:gap-6 sm:px-3">
                    <span className="text-[15px] tabular-nums text-[#8A8375]" style={serif}>{item.n}</span>
                    <span>
                      <span className="block text-[1.375rem] leading-tight sm:text-[1.625rem]" style={serif}>{item.title}</span>
                      <span className="mt-1 block text-[14.5px] leading-relaxed text-[#5B564C]">{item.body}</span>
                    </span>
                    <span className="text-[22px] text-[#1C1A17] transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                  </PickButton>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-[#1C1A17] text-[#F6F3EC]">
          <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src="/images/styles/roof-worker.jpg" alt="Roofer in a safety harness installing shingles" fill sizes="(min-width:1024px) 460px, 100vw" className="object-cover" />
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
              <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#9DBBFF]">The process</p>
              <h2 className="mt-4 text-[2.25rem] leading-[1.02] tracking-[-0.02em] sm:text-[2.75rem]" style={serif}>From first question to free estimate.</h2>
              <dl className="mt-8 border-t border-white/20">
                {[
                  ["Share your project", "Roof type, the work you need, and your timing."],
                  ["Leave your details", "Name, phone, and ZIP code so the right area is matched."],
                  ["Meet your roofer", "A local roofing contractor reaches out to schedule a free estimate."],
                ].map(([t, b], i) => (
                  <div key={t} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-white/20 py-5">
                    <dt className="text-[1.25rem] italic text-[#9DBBFF]" style={serif}>{["I", "II", "III"][i]}</dt>
                    <dd>
                      <span className="block text-[1.25rem]" style={serif}>{t}</span>
                      <span className="mt-1 block text-[15px] leading-relaxed text-[#CFC8BA]">{b}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <footer className="border-t border-[#D9D2C3]">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <Logo />
            <p className="text-[13px] text-[#5B564C]">Roofing Contractor Finder connects homeowners with local roofing contractors. <Link href="/privacy" className="underline underline-offset-2">Privacy</Link></p>
          </div>
        </footer>
      </div>
    </StyleFlow>
  );
}
