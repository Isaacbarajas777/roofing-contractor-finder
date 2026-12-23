import Image from "next/image";
import Link from "next/link";
import { Logo } from "./Logo";
import { HomeFlow, HomePanel, ServiceRow, StartEstimate } from "./home/HomeFlow";
import { getDict, paths, type Lang } from "@/lib/i18n";
import { getSearchCopy } from "@/lib/search-copy";
import { getHomeCopy } from "@/lib/home-copy";

const serif = { fontFamily: "var(--font-fraunces), Georgia, serif" };

/** Style 3 homepage (cream editorial), English at / and Spanish at /es. */
export function LandingPage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const s = getSearchCopy(lang);
  const c = getHomeCopy(lang);
  const p = paths(lang);
  const otherHome = lang === "en" ? "/es" : "/";
  const otherLang = lang === "en" ? "es" : "en";
  const year = new Date().getFullYear();

  return (
    <HomeFlow lang={lang}>
      <div className="flex min-h-full flex-1 flex-col bg-[#F6F3EC] text-[#1C1A17]">
        <header className="border-b border-[#D9D2C3]">
          <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
            <Link href={p.home} aria-label="Roofing Contractor Finder" className="shrink-0">
              <Logo />
            </Link>
            <nav className="flex items-center gap-6 text-[15px]" aria-label={lang === "es" ? "Idioma" : "Language"}>
              <Link href={otherHome} hrefLang={otherLang} lang={otherLang} className="text-[#3A3630] underline-offset-4 hover:text-[#1C1A17] hover:underline">
                {c.nav.otherLang}
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">
          {/* Opening screen: headline + Step 1, photo beside on desktop and below on phones */}
          <section className="mx-auto max-w-[1240px] px-5 pb-14 pt-6 sm:px-8 sm:pt-9 lg:pb-24 lg:pt-14">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#0B57E3]">{c.eyebrow}</p>
                <h1 className="mt-3 max-w-[14ch] sm:mt-4 text-[2.75rem] leading-[1.0] tracking-[-0.02em] sm:text-[3.5rem] lg:text-[4rem]" style={serif}>
                  {c.headline[0]} <span className="italic text-[#3A3630]">{c.headline[1]}</span> {c.headline[2]}
                </h1>
                <p className="mt-3 max-w-[32rem] sm:mt-5 text-[17px] leading-[1.6] text-[#4A463E] sm:text-[18px]">{c.lede}</p>
                <HomePanel className="relative mt-5 max-w-[38rem] sm:mt-7" />
              </div>

              <div className="relative lg:col-span-5 lg:pt-2">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E3DCCD] lg:aspect-[3/4]">
                  <Image
                    src="/images/styles/roof-luxury.jpg"
                    alt={c.photoAlt}
                    fill
                    priority
                    sizes="(min-width:1024px) 480px, 90vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Section 1: services */}
          <section id="services" className="scroll-mt-4 border-t border-[#D9D2C3]">
            <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20">
              <div className="lg:col-span-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#0B57E3]">{c.services.eyebrow}</p>
                <h2 className="mt-4 text-[2.25rem] leading-[1.02] tracking-[-0.02em] sm:text-[2.75rem]" style={serif}>{c.services.title}</h2>
                <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-[#4A463E]">{c.services.lede}</p>
              </div>
              <ol className="border-t border-[#1C1A17] lg:col-span-8">
                {c.services.rows.map((item) => (
                  <li key={item.key} className="border-b border-[#D9D2C3]">
                    <ServiceRow
                      service={item.key}
                      className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 text-left transition-colors hover:bg-[#EFEBE1] active:bg-[#E9E3D6] sm:grid-cols-[3.5rem_1fr_auto] sm:gap-6 sm:px-3"
                    >
                      <span className="text-[15px] tabular-nums text-[#8A8375]" style={serif}>{item.n}</span>
                      <span>
                        <span className="block text-[1.375rem] leading-tight sm:text-[1.625rem]" style={serif}>{item.title}</span>
                        <span className="mt-1 block text-[14.5px] leading-relaxed text-[#5B564C]">{item.body}</span>
                      </span>
                      <span className="text-[22px] text-[#1C1A17] transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                    </ServiceRow>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Section 2: process (dark) */}
          <section id="process" className="bg-[#1C1A17] text-[#F6F3EC]">
            <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[6/5]">
                  <Image src="/images/styles/roof-worker.jpg" alt={c.process.photoAlt} fill sizes="(min-width:1024px) 460px, 100vw" className="object-cover" />
                </div>
              </div>
              <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
                <h2 className="text-[2.25rem] leading-[1.05] tracking-[-0.015em] sm:text-[2.75rem]" style={serif}>{c.process.title}</h2>
                <dl className="mt-8 border-t border-white/20">
                  {c.process.steps.map((st) => (
                    <div key={st.n} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-white/15 py-5">
                      <dt className="text-[1.25rem] italic text-[#9DBBFF]" style={serif}>{st.n}</dt>
                      <dd>
                        <span className="block text-[1.25rem]" style={serif}>{st.title}</span>
                        <span className="mt-1 block text-[15px] leading-relaxed text-[#CFC8BA]">{st.body}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <StartEstimate className="mt-8 inline-flex h-[50px] items-center rounded-none bg-[#F6F3EC] px-6 text-[15px] font-semibold text-[#1C1A17] transition-colors hover:bg-white">
                  {c.process.cta}
                </StartEstimate>
              </div>
            </div>
          </section>

          {/* Section 3: FAQ */}
          <section id="faq" className="scroll-mt-4 border-t border-[#D9D2C3]">
            <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20">
              <h2 className="text-[2.25rem] leading-[1.02] tracking-[-0.02em] sm:text-[2.75rem] lg:col-span-4" style={serif}>{s.faq.title}</h2>
              <div className="border-t border-[#1C1A17] lg:col-span-8">
                {s.faq.items.map((f) => (
                  <details key={f.q} className="group border-b border-[#D9D2C3]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[1.25rem] leading-snug text-[#1C1A17] [&::-webkit-details-marker]:hidden" style={serif}>
                      {f.q}
                      <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-[#5B564C] transition-transform group-open:rotate-45" aria-hidden="true">
                        <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </summary>
                    <p className="pb-5 pr-8 text-[15.5px] leading-relaxed text-[#4A463E]">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* Section 4: footer */}
        <footer className="border-t border-[#1C1A17]">
          <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8">
            <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
              <div className="max-w-sm">
                <Logo />
                <p className="mt-4 text-[15px] leading-relaxed text-[#4A463E]">{t.footer.tagline}</p>
              </div>
              <nav aria-label="Legal" className="flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
                <Link href={p.privacy} className="text-[#3A3630] underline-offset-4 hover:text-[#1C1A17] hover:underline">{t.footer.privacy}</Link>
                <Link href={p.terms} className="text-[#3A3630] underline-offset-4 hover:text-[#1C1A17] hover:underline">{t.footer.terms}</Link>
                <Link href={otherHome} hrefLang={otherLang} lang={otherLang} className="text-[#3A3630] underline-offset-4 hover:text-[#1C1A17] hover:underline">
                  {s.footer.languages}
                </Link>
              </nav>
            </div>
            <div className="mt-10 border-t border-[#D9D2C3] pt-6">
              <p className="max-w-4xl text-[13px] leading-relaxed text-[#5B564C]">{t.footer.disclosure}</p>
              <p className="mt-3 text-[13px] text-[#5B564C]">© {year} Roofing Contractor Finder. {t.footer.rights}</p>
            </div>
          </div>
        </footer>
      </div>
    </HomeFlow>
  );
}
