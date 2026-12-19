import Link from "next/link";
import { Logo } from "./Logo";
import { LangSwitcher } from "./LangSwitcher";
import { getDict, paths, type Lang } from "@/lib/i18n";

export function Header({ lang, showCta = true }: { lang: Lang; showCta?: boolean }) {
  const t = getDict(lang);
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href={paths(lang).home} aria-label="Roofing Contractor Finder">
          <Logo />
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <LangSwitcher lang={lang} />
          {showCta && (
            <Link
              href={`${paths(lang).home}#quote`}
              className="hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover sm:inline-flex"
            >
              {t.nav.cta}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
