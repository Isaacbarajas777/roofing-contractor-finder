"use client";

import type { ReactNode } from "react";
import { requestSearch } from "@/lib/search-bus";
import type { ServiceKey } from "@/lib/search-copy";

/** A full-surface button that opens the hero match flow at the next question for this service. */
export function SearchLauncher({ service, className, children }: { service?: ServiceKey; className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        requestSearch({ service });
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.setTimeout(() => {
          const el = document.getElementById("search");
          if (!el) return;
          const top = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
        }, 30);
      }}
    >
      {children}
    </button>
  );
}
