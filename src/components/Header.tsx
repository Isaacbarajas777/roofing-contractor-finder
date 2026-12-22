import Link from "next/link";
import { Logo } from "./Logo";
import { LangSwitcher } from "./LangSwitcher";
import { paths, type Lang } from "@/lib/i18n";
import { getSearchCopy } from "@/lib/search-copy";

export function Header({ lang, showCta = true }: { lang: Lang; showCta?: boolean }) {
  const c = getSearchCopy(lang);
  const home = paths(lang).home;
  const link = "text-[15px] text-slate-600 transition-colors hover:text-navy";
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href={home} aria-label="Roofing Contractor Finder" className="shrink-0">
          <Logo />
        </Link>
        <div className="flex items-center gap-6">
          {showCta && (
            <nav className="hidden items-center gap-6 md:flex" aria-label={lang === "es" ? "Secciones" : "Sections"}>
              <Link href={`${home}#roof-types`} className={link}>{c.nav.roofTypes}</Link>
              <Link href={`${home}#how-it-works`} className={link}>{c.nav.how}</Link>
              <Link href={`${home}#faq`} className={link}>{c.nav.faq}</Link>
            </nav>
          )}
          <LangSwitcher lang={lang} />
        </div>
      </div>
    </header>
  );
}
