import Link from "next/link";
import { Logo } from "./Logo";
import { getDict, paths, type Lang } from "@/lib/i18n";
import { getSearchCopy } from "@/lib/search-copy";

export function Footer({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const c = getSearchCopy(lang);
  const p = paths(lang);
  const year = new Date().getFullYear();
  const link = "text-[15px] text-slate-300 transition-colors hover:text-white";
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo tone="dark" />
            <p className="mt-4 text-[15px] leading-relaxed text-slate-300">{t.footer.tagline}</p>
          </div>
          <nav aria-label={c.footer.explore}>
            <p className="text-sm font-semibold text-white">{c.footer.explore}</p>
            <ul className="mt-3 space-y-2">
              <li><Link href={`${p.home}#roof-types`} className={link}>{c.nav.roofTypes}</Link></li>
              <li><Link href={`${p.home}#how-it-works`} className={link}>{c.nav.how}</Link></li>
              <li><Link href={`${p.home}#faq`} className={link}>{c.nav.faq}</Link></li>
            </ul>
          </nav>
          <nav aria-label="Legal">
            <p className="text-sm font-semibold text-white">{lang === "es" ? "Legal" : "Legal"}</p>
            <ul className="mt-3 space-y-2">
              <li><Link href={p.privacy} className={link}>{t.footer.privacy}</Link></li>
              <li><Link href={p.terms} className={link}>{t.footer.terms}</Link></li>
              <li>
                <Link href={lang === "en" ? "/es" : "/"} className={link} hrefLang={lang === "en" ? "es" : "en"} lang={lang === "en" ? "es" : "en"}>
                  {c.footer.languages}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="max-w-4xl text-[13px] leading-relaxed text-slate-400">{t.footer.disclosure}</p>
          <p className="mt-3 text-[13px] text-slate-400">© {year} Roofing Contractor Finder. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
