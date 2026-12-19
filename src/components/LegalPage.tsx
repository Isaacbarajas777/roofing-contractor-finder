import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { getDict, paths, type Lang } from "@/lib/i18n";
import type { LegalDoc } from "@/lib/legal";

export function LegalPage({ lang, doc }: { lang: Lang; doc: LegalDoc }) {
  const t = getDict(lang);
  return (
    <>
      <Header lang={lang} showCta={false} />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
          <Link href={paths(lang).home} className="text-sm font-medium text-muted hover:text-ink">
            {t.legal.back}
          </Link>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{doc.title}</h1>
          <p className="mt-2 text-sm text-muted">{t.legal.updated}</p>
          <p className="mt-6 text-[16px] leading-relaxed text-slate">{doc.intro}</p>
          {doc.sections.map((s) => (
            <section key={s.h} className="mt-8">
              <h2 className="text-xl font-semibold text-ink">{s.h}</h2>
              {s.p.map((para, i) => (
                <p key={i} className="mt-3 text-[16px] leading-relaxed text-slate">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <Footer lang={lang} />
    </>
  );
}
