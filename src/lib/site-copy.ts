import { getLocale, getMessages } from "next-intl/server";
import en from "@/i18n/copy/en.json";

/** The site's per-locale copy tree; English is the reference shape. */
export type SiteCopy = typeof en;

type CopyCarrier = { copy?: SiteCopy };

/** Recursively fill any key missing from `locale` with the English value. */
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

/**
 * Read the localized site copy for a server component.
 *
 * Every locale publishes its own translation under `copy` in
 * `src/messages/<locale>.json`; any missing key falls back to the English
 * reference so a build or request can never break on a sparse translation.
 */
export async function getSiteCopy(): Promise<SiteCopy> {
  const [locale, messages] = await Promise.all([getLocale(), getMessages()]);
  const copy = (messages as unknown as CopyCarrier).copy;
  return copy && locale !== "en" ? withFallback(copy) : en;
}

/**
 * Read localized copy for a specific locale without depending on the request
 * context (used from `generateMetadata`, where the locale comes from `params`).
 */
export async function getCopyForLocale(locale: string): Promise<SiteCopy> {
  try {
    const mod = (await import(`../messages/${locale}.json`)) as {
      default?: CopyCarrier;
    };
    const copy = mod.default?.copy;
    return copy && locale !== "en" ? withFallback(copy) : en;
  } catch {
    return en;
  }
}

export default en;
