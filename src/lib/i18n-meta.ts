import { routing, type Locale } from "@/i18n/routing";
import { SITE_URL } from "@/data/seo";
import type { SiteCopy } from "@/lib/site-copy";

/** hreflang alternates for one path across every published locale. */
export function localeAlternates(path = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const code of routing.locales) out[code] = `${SITE_URL}/${code}${path}`;
  out["x-default"] = `${SITE_URL}/en${path}`;
  return out;
}

export function localeCanonical(locale: string, path = ""): string {
  // Each locale now publishes a real translation, so every page canonicalizes to
  // itself and hreflang legitimately points at the sibling language versions.
  return `${SITE_URL}/${locale}${path}`;
}

export type PageSeo = {
  title: string;
  description: string;
  keywords: string[];
  ogTitle?: string;
  ogDescription?: string;
};

/** Base metadata shared by every localized route. */
export function baseMetadata(locale: string, path = "", seo?: PageSeo) {
  return {
    ...(seo ? { title: { absolute: seo.title } } : {}),
    ...(seo?.description ? { description: seo.description } : {}),
    ...(seo?.keywords?.length ? { keywords: seo.keywords } : {}),
    alternates: {
      canonical: localeCanonical(locale, path),
      languages: localeAlternates(path),
    },
    openGraph: {
      locale: locale === "en" ? "en_US" : locale,
      url: localeCanonical(locale, path),
      type: "website" as const,
      siteName: "VERDANT AUTOMATION",
      title: seo?.ogTitle ?? seo?.title,
      description: seo?.ogDescription ?? seo?.description,
    },
  };
}

export type PageKey = "home" | "products" | "about" | "contact" | "privacy" | "terms";

/** Pick this page's localized title/description/keywords from the copy tree. */
export function pageSeo(copy: SiteCopy, key: PageKey): PageSeo {
  return {
    title: copy.seo.titles[key],
    description: key === "home" ? copy.seo.description : copy.seo.descriptions[key],
    keywords: copy.seo.keywords,
    ogTitle: copy.seo.ogTitle,
    ogDescription: key === "home" ? copy.seo.ogDescription : copy.seo.description,
  };
}

export type { Locale };
