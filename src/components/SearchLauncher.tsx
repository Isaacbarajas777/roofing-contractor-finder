"use client";

import type { ReactNode } from "react";
import { requestSearch } from "@/lib/search-bus";
import type { ServiceKey } from "@/lib/search-copy";

/** A link-styled button that sends the visitor to the hero search with a service preselected. */
export function SearchLauncher({ service, className, children }: { service?: ServiceKey; className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        requestSearch({ service, focus: true });
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("search")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }}
    >
      {children}
    </button>
  );
}
