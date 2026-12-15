"use client";

import { useLocale, useMessages } from "next-intl";
import en from "@/i18n/copy/en.json";
import type { SiteCopy } from "@/lib/site-copy";

type CopyCarrier = { copy?: SiteCopy };

function withFallback(locale: unknown): SiteCopy {
  function merge(base: unknown, over: unknown): unknown {
    if (Array.isArray(base)) {
      // A locale that lacks this array (or has a different length) falls back
      // to the English array wholesale. Never partially merge a missing array
      // key into a plain object, which would break `.map` at render time.
      return Array.isArray(over) && over.length === base.length
        ? base.map((b, i) => merge(b, over[i]))
        : base;
    }
    if (typeof base === "string") return typeof over === "string" ? over : base;
    if (typeof base === "object" && base !== null) {
      const out: Record<string, unknown> = {};
      for (const [k, bv] of Object.entries(base as Record<string, unknown>)) {
        const ov = (over as Record<string, unknown> | undefined)?.[k];
        out[k] = merge(bv, ov);
      }
      return out;
    }
    return base;
  }
  return merge(en, locale) as SiteCopy;
}

/** Client-side equivalent of `getSiteCopy` for `"use client"` page components. */
export function useCopy(): SiteCopy {
  const locale = useLocale();
  const messages = useMessages();
  const copy = (messages as unknown as CopyCarrier).copy;
  return copy && locale !== "en" ? withFallback(copy) : en;
}
