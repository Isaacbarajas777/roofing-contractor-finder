import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Quiz } from "./Quiz";
import { RoofEmblem } from "./Logo";
import { getDict, paths, type Lang } from "@/lib/i18n";

function ServiceIcon({ i }: { i: number }) {
  const c = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const icons = [
    <><path d="M2.5 12 12 4l9.5 8" {...c} /><path d="M5.5 10v10h13V10" {...c} /><path d="M8 13.5h8M8 16.5h8" {...c} /></>,
    <><path d="M12 3s6 6.4 6 10.5a6 6 0 0 1-12 0C6 9.4 12 3 12 3Z" {...c} /><path d="M14.5 8.5 11 13h3l-2.5 4" {...c} /></>,
    <><path d="M7 15a4 4 0 0 1-.4-8A5.5 5.5 0 0 1 17.3 8 3.5 3.5 0 0 1 17 15" {...c} /><path d="m12.5 12-2.5 4h3.5L11 20.5" {...c} /></>,
    <><path d="M12 3 4.5 6v5.5c0 4.6 3.1 8 7.5 9.5 4.4-1.5 7.5-4.9 7.5-9.5V6L12 3Z" {...c} /><path d="m8.8 12 2.2 2.2 4.2-4.4" {...c} /></>,
  ];
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      {icons[i]}
    </svg>
  );
}

export function LandingPage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const p = paths(lang);
  return (
    <>
      <Header lang={lang} />
      <main className="flex-1">
        {/* Hero + quiz */}
        <section className="brand-navy relative overflow-hidden">
          <div className="relative mx-auto grid max-w-6xl gap-8 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-14 lg:pb-24 lg:pt-16">
            <div className="lg:pt-4">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-200">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6AA0FF]" aria-hidden="true" />
                {t.hero.eyebrow}
              </p>
              <h1 className="mt-4 font-display text-[2.25rem] font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                {t.hero.title} <span className="text-[#6AA0FF]">{t.hero.titleAccent}</span>
              </h1>
              <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-hero-sub sm:text-lg">{t.hero.subtitle}</p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-200">
                {t.hero.bullets.map((b) => (
                  <li key={b} className="inline-flex items-center gap-1.5">
                    <svg viewBox="0 0 20 20" className="h-4 w-4 text-[#6AA0FF]" aria-hidden="true">
                      <path d="m4.5 10.5 3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-12 hidden lg:block" aria-hidden="true">
                <RoofEmblem className="h-44 w-44 drop-shadow-[0_24px_40px_rgba(0,0,0,0.35)]" />
              </div>
            </div>
            <div className="lg:pt-2">
              <Quiz lang={lang} />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.how.title}</h2>
            <ol className="mt-8 grid gap-5 md:grid-cols-3">
              {t.how.steps.map((s, i) => (
                <li key={s.title} className="relative rounded-2xl border border-line bg-alt p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-display text-lg font-bold text-white">{i + 1}</span>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-y border-line bg-alt">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.services.title}</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-muted">{t.services.sub}</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.services.items.map((s, i) => (
              <div key={s.title} className="flex gap-4 rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(10,22,51,0.04)] sm:p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <ServiceIcon i={i} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href={`${p.home}#quote`} className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-accent px-6 text-base font-semibold text-white transition-colors hover:bg-accent-hover">
              {t.services.cta}
            </Link>
          </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-surface">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:py-20">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.faq.title}</h2>
            <div className="divide-y divide-line rounded-2xl border border-line bg-alt">
              {t.faq.items.map((f) => (
                <details key={f.q} className="group px-5 py-4 sm:px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line-strong text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5"><path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                    </span>
                  </summary>
                  <p className="mt-3 pr-10 text-[15px] leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col items-start gap-5 brand-navy relative overflow-hidden rounded-2xl px-6 py-8 text-white sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-10">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{t.finalCta.title}</h2>
              <p className="mt-2 text-[15px] text-hero-sub">{t.finalCta.body}</p>
            </div>
            <Link href={`${p.home}#quote`} className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-accent px-6 text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto">
              {t.finalCta.button}
            </Link>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
