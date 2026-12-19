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
  const base = "min-w-9 rounded-full px-2.5 py-1 text-center text-xs font-semibold transition-colors";
  const active = "bg-white text-navy";
  const idle = "text-slate-300 hover:text-white";
  return (
    <div className="inline-flex items-center gap-0.5 rounded-full border border-white/20 bg-white/5 p-0.5" role="group" aria-label="Language / Idioma">
      <Link href={counterpart(pathname, "en")} hrefLang="en" lang="en" aria-current={lang === "en" ? "true" : undefined} className={`${base} ${lang === "en" ? active : idle}`}>
        EN
      </Link>
      <Link href={counterpart(pathname, "es")} hrefLang="es" lang="es" aria-current={lang === "es" ? "true" : undefined} className={`${base} ${lang === "es" ? active : idle}`}>
        ES
      </Link>
    </div>
  );
}
