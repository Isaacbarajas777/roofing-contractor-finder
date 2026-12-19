"use client";

import { useEffect } from "react";

type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: unknown;
  }
}

/**
 * Meta Pixel. Rendered from the root layout ONLY when NEXT_PUBLIC_META_PIXEL_ID is set.
 * Fires PageView on load; the quiz fires a "Lead" event with no personal data.
 */
export function MetaPixel({ pixelId }: { pixelId: string }) {
  useEffect(() => {
    if (!pixelId || window.fbq) return;
    /* eslint-disable @typescript-eslint/no-explicit-any */
    (function (f: any, b: Document, e: string, v: string) {
      if (f.fbq) return;
      const n: any = function (...args: unknown[]) {
        if (n.callMethod) n.callMethod(...args);
        else n.queue.push(args);
      };
      f.fbq = n;
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      const t = b.createElement(e) as HTMLScriptElement;
      t.async = true;
      t.src = v;
      const s = b.getElementsByTagName(e)[0];
      s.parentNode!.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable @typescript-eslint/no-explicit-any */
    const fbq = window.fbq as Fbq | undefined;
    fbq?.("init", pixelId);
    fbq?.("track", "PageView");
  }, [pixelId]);
  return null;
}

export function trackLead(language: string) {
  try {
    const fbq = window.fbq as Fbq | undefined;
    fbq?.("track", "Lead", { content_name: "roofing_quiz", language });
  } catch {
    /* pixel blocked or not loaded */
  }
}
