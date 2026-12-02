import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";
import { seo, SITE_URL } from "@/data/seo";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** Every published locale variant of a path, for hreflang alternates. */
function alternatesFor(path = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const code of routing.locales) {
    out[code] = `${SITE_URL}/${code}${path}`;
  }
  out["x-default"] = `${SITE_URL}/en${path}`;
  return out;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? (raw as Locale) : null;
  if (!locale) notFound();

  return {
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: alternatesFor(""),
    },
    title: {
      default: seo.title,
      template: "%s | VERDANT AUTOMATION",
    },
    description: seo.description,
    keywords: [...seo.keywords],
    openGraph: {
      locale: locale === "en" ? "en_US" : locale,
      title: seo.openGraph.title,
      description: seo.openGraph.description,
      siteName: seo.openGraph.siteName,
      url: `${SITE_URL}/${locale}`,
      type: "website",
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: raw } = await params;

  if (!hasLocale(routing.locales, raw)) notFound();

  const locale = raw as Locale;
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Navbar locale={locale} />
      {children}
      <Footer locale={locale} />
    </NextIntlClientProvider>
  );
}
