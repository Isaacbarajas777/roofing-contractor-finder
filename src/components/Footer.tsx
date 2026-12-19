import Link from "next/link";
import { Logo } from "./Logo";
import { getDict, paths, type Lang } from "@/lib/i18n";

export function Footer({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const p = paths(lang);
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-alt">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-3 text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium" aria-label="Legal">
            <Link href={p.privacy} className="text-ink underline-offset-4 hover:text-accent hover:underline">
              {t.footer.privacy}
            </Link>
            <Link href={p.terms} className="text-ink underline-offset-4 hover:text-accent hover:underline">
              {t.footer.terms}
            </Link>
            <Link href={lang === "en" ? "/es" : "/"} className="text-muted underline-offset-4 hover:text-accent hover:underline" hrefLang={lang === "en" ? "es" : "en"}>
              {lang === "en" ? "Español" : "English"}
            </Link>
          </nav>
        </div>
        <p className="mt-8 border-t border-line pt-6 text-xs leading-relaxed text-muted">{t.footer.disclosure}</p>
        <p className="mt-3 text-xs text-muted">
          © {year} Roofing Contractor Finder. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
