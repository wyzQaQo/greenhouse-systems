import { routing, type Locale } from "@/i18n/routing";
import { seo, SITE_URL } from "@/data/seo";

/** hreflang alternates for one path across every published locale. */
export function localeAlternates(path = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const code of routing.locales) out[code] = `${SITE_URL}/${code}${path}`;
  out["x-default"] = `${SITE_URL}/en${path}`;
  return out;
}

export function localeCanonical(locale: string, path = ""): string {
  // 2026-12-12 GSC audit: non-en bodies are untranslated English, so every
  // locale canonicalizes to /en until real translations land. Self-canonicals
  // on untranslated pages made Google pick its own canonical (32 pages).
  return `${SITE_URL}/en${path}`;
}

/** Base metadata shared by every localized route. */
export function baseMetadata(locale: string, path = "") {
  return {
    alternates: {
      canonical: localeCanonical(locale, path),
    },
    description: seo.description,
    keywords: [...seo.keywords],
    openGraph: {
      locale: locale === "en" ? "en_US" : locale,
      title: seo.openGraph.title,
      description: seo.openGraph.description,
      siteName: seo.openGraph.siteName,
      url: localeCanonical(locale, path),
      type: "website" as const,
    },
  };
}

export type { Locale };
