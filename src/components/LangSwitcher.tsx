"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/i18n";

function counterpart(pathname: string, target: Lang) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const bare = clean === "/es" ? "/" : clean.startsWith("/es/") ? clean.slice(3) : clean;
  if (target === "en") return bare;
  return bare === "/" ? "/es" : `/es${bare}`;
}

export function LangSwitcher({ lang }: { lang: Lang }) {
  const pathname = usePathname() || "/";
  const base = "rounded px-1.5 py-1 text-sm transition-colors";
  const active = "font-semibold text-navy";
  const idle = "text-slate-500 hover:text-navy";
  return (
    <div className="inline-flex items-center text-sm" role="group" aria-label="Language / Idioma">
      <Link href={counterpart(pathname, "en")} hrefLang="en" lang="en" aria-current={lang === "en" ? "true" : undefined} className={`${base} ${lang === "en" ? active : idle}`}>
        EN
      </Link>
      <span className="text-slate-300" aria-hidden="true">|</span>
      <Link href={counterpart(pathname, "es")} hrefLang="es" lang="es" aria-current={lang === "es" ? "true" : undefined} className={`${base} ${lang === "es" ? active : idle}`}>
        ES
      </Link>
    </div>
  );
}
