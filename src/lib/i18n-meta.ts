import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { SITE_URL } from "@/data/seo";
import type { SiteCopy } from "@/lib/site-copy";

const OG_LOCALE_MAP: Record<Locale, string> = {
  en: "en_US",
  de: "de_DE",
  nl: "nl_NL",
  es: "es_ES",
  fr: "fr_FR",
};

/** Bidirectional hreflang alternates (plus x-default -> /en) with absolute HTTPS URLs. */
export function localeAlternates(path = ""): Record<string, string> {
  const normalized = path && !path.startsWith("/") ? `/${path}` : path;
  const out: Record<string, string> = {};
  for (const code of routing.locales) {
    out[code] = `${SITE_URL}/${code}${normalized}`;
  }
  out["x-default"] = `${SITE_URL}/en${normalized}`;
  return out;
}

/** Self-referencing absolute HTTPS canonical URL for every localized route. */
export function localeCanonical(locale: string, path = ""): string {
  const normalized = path && !path.startsWith("/") ? `/${path}` : path;
  return `${SITE_URL}/${locale}${normalized}`;
}

export type PageSeo = {
  title: string;
  description: string;
  keywords: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
};

/** Base metadata shared by every localized route. */
export function baseMetadata(locale: string, path = "", seo?: PageSeo): Metadata {
  const ogImg = seo?.ogImage
    ? seo.ogImage.startsWith("http")
      ? seo.ogImage
      : `${SITE_URL}${seo.ogImage}`
    : `${SITE_URL}/images/og-100shade.jpg`;

  const ogLocale = OG_LOCALE_MAP[locale as Locale] ?? "en_US";

  return {
    metadataBase: new URL(SITE_URL),
    ...(seo ? { title: { absolute: seo.title } } : {}),
    ...(seo?.description ? { description: seo.description } : {}),
    ...(seo?.keywords?.length ? { keywords: seo.keywords } : {}),
    alternates: {
      canonical: localeCanonical(locale, path),
      languages: localeAlternates(path),
    },
    openGraph: {
      locale: ogLocale,
      url: localeCanonical(locale, path),
      type: "website",
      siteName: "VERDANT AUTOMATION",
      title: seo?.ogTitle ?? seo?.title,
      description: seo?.ogDescription ?? seo?.description,
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: seo?.ogTitle ?? seo?.title ?? "VERDANT AUTOMATION Commercial Greenhouse Shading Systems",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.ogTitle ?? seo?.title,
      description: seo?.ogDescription ?? seo?.description,
      images: [ogImg],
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
    ogTitle: key === "home" ? copy.seo.ogTitle : copy.seo.titles[key],
    ogDescription: key === "home" ? copy.seo.ogDescription : copy.seo.descriptions[key],
  };
}

export type { Locale };
