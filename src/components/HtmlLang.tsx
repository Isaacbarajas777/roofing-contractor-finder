"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Sets <html lang> to "es" on Spanish routes. */
export function HtmlLang() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
  }, [pathname]);
  return null;
}
