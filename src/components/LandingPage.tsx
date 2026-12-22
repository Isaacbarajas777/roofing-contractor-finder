import Image from "next/image";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SearchMatch } from "./SearchMatch";
import { SearchLauncher } from "./SearchLauncher";
import { getDict, type Lang } from "@/lib/i18n";
import { getSearchCopy } from "@/lib/search-copy";

export function LandingPage({ lang }: { lang: Lang }) {
  getDict(lang);
  const c = getSearchCopy(lang);
  return (
    <>
      <Header lang={lang} />
      <main className="flex-1">
        {/* Hero: headline + search on the left, photograph on the right */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-[1200px] gap-5 px-4 pb-10 pt-4 sm:px-6 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14 lg:px-8 lg:pb-20 lg:pt-16">
            <div className="order-2 lg:order-1">
              <h1 className="max-w-[18ch] font-display text-[2rem] font-medium leading-[1.1] tracking-[-0.015em] text-navy sm:text-5xl lg:text-[3.5rem]">
                {c.hero.title}
              </h1>
              <p className="mt-3 max-w-[34rem] text-[16px] leading-relaxed text-slate-600 sm:mt-4 sm:text-[17px] lg:text-lg">{c.hero.lede}</p>
              <div className="mt-5 sm:mt-7">
                <SearchMatch lang={lang} />
              </div>
            </div>
            <figure className="order-1 lg:order-2">
              <div className="relative h-[150px] overflow-hidden rounded-lg bg-slate-100 sm:h-auto sm:aspect-[16/7] sm:rounded-xl lg:aspect-[5/5.2]">
                <Image
                  src="/images/hero-roof.jpg"
                  alt={c.hero.photoAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-cover object-[60%_40%]"
                />
              </div>
              <figcaption className="mt-2.5 hidden text-[13px] text-slate-500 sm:block">{c.hero.caption}</figcaption>
            </figure>
          </div>
        </section>

        {/* Browse by roof type or project */}
        <section id="roof-types" className="scroll-mt-16 bg-slate-50">
          <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="max-w-2xl">
              <h2 className="font-display text-[1.75rem] font-medium tracking-[-0.01em] text-navy sm:text-[2.125rem]">{c.browse.title}</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-slate-600">{c.browse.lede}</p>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {c.browse.items.map((item) => (
                <li key={item.key} className="flex">
                  <SearchLauncher
                    service={item.key}
                    className="group flex w-full items-center gap-4 rounded-lg border border-slate-300 bg-white p-5 text-left shadow-sm transition hover:border-[#0A58E6] hover:bg-blue-50/40 active:scale-[0.99] active:bg-blue-50"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[17px] font-semibold text-[#0A1633]">{item.title}</span>
                      <span className="mt-1 block text-[15px] leading-snug text-slate-600">{item.body}</span>
                    </span>
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0A58E6]/25 bg-[#0A58E6]/[0.06] text-[#0A58E6] transition-colors group-hover:bg-[#0A58E6] group-hover:text-white group-active:bg-[#0A58E6] group-active:text-white"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]">
                        <path d="M4 10h11m-4-4.5 4.5 4.5-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </SearchLauncher>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How matching works */}
        <section id="how-it-works" className="scroll-mt-16 border-t border-slate-200 bg-white">
          <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:px-8 lg:py-20">
            <div>
              <h2 className="font-display text-[1.75rem] font-medium tracking-[-0.01em] text-navy sm:text-[2.125rem]">{c.how.title}</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-slate-600">{c.how.lede}</p>
            </div>
            <ol className="border-t border-slate-200">
              {c.how.steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-slate-200 py-6 sm:grid-cols-[4rem_1fr]">
                  <span className="font-display text-[1.75rem] leading-none text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[17px] font-semibold text-navy">{s.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Homeowner guide */}
        <section id="guide" className="scroll-mt-16 border-t border-slate-200 bg-slate-50">
          <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:px-8 lg:py-20">
            <div>
              <h2 className="font-display text-[1.75rem] font-medium tracking-[-0.01em] text-navy sm:text-[2.125rem]">{c.guide.title}</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-slate-600">{c.guide.lede}</p>
              <div className="relative mt-6 hidden aspect-[4/3] overflow-hidden rounded-xl bg-slate-200 lg:block">
                <Image src="/images/roof-detail.jpg" alt={c.guide.photoAlt} fill sizes="480px" className="object-cover" />
              </div>
            </div>
            <dl className="border-t border-slate-200">
              {c.guide.items.map((g) => (
                <div key={g.title} className="border-b border-slate-200 py-5">
                  <dt className="text-[17px] font-semibold text-navy">{g.title}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{g.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-16 border-t border-slate-200 bg-white">
          <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:px-8 lg:py-20">
            <h2 className="font-display text-[1.75rem] font-medium tracking-[-0.01em] text-navy sm:text-[2.125rem]">{c.faq.title}</h2>
            <div className="border-t border-slate-200">
              {c.faq.items.map((f) => (
                <details key={f.q} className="group border-b border-slate-200">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-medium text-navy [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-45" aria-hidden="true">
                      <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </summary>
                  <p className="pb-5 pr-8 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
