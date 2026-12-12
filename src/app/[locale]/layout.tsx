import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing, localeDir, type Locale } from "@/i18n/routing";
import { companyInfo } from "@/data/navigation";
import { baseMetadata, pageSeo } from "@/lib/i18n-meta";
import { getCopyForLocale } from "@/lib/site-copy";
import { GOOGLE_SITE_VERIFICATION } from "@/data/verify";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildFAQSchema,
  renderJSONLD,
} from "@/lib/seo-schema";
import GoogleAnalytics from "@/app/components/GoogleAnalytics";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import "../globals.css";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? (raw as Locale) : null;
  if (!locale) notFound();
  const copy = await getCopyForLocale(locale);
  const seo = pageSeo(copy, "home");
  const b = baseMetadata(locale, "", seo);
  return { ...b, verification: { google: GOOGLE_SITE_VERIFICATION } };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: raw } = await params;
  if (!hasLocale(routing.locales, raw)) notFound();

  const locale = raw as Locale;
  const dir = localeDir[locale];
  const messages = await getMessages();
  const copy = await getCopyForLocale(locale);

  // Per-locale structured data: organization + website stay neutral, FAQ is
  // the localized translation from the copy tree.
  const orgSchema = buildOrganizationSchema({
    name: "VERDANT AUTOMATION",
    url: "https://100shade.com",
    description: copy.schema.orgDescription,
    telephone: "+86-519-8888-0000",
    email: companyInfo.email,
    address: {
      streetAddress: "No. 168, Taihu East Road",
      addressLocality: "Changzhou",
      addressRegion: "Jiangsu",
      postalCode: "213000",
      addressCountry: "CN",
    },
  });

  const websiteSchema = buildWebSiteSchema(
    "https://100shade.com",
    "VERDANT AUTOMATION",
    "https://100shade.com/en/search?q={search_term_string}"
  );

  const generalFAQSchema = buildFAQSchema(
    copy.schema.faq.map((f) => ({ question: f.question, answer: f.answer }))
  );

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning className="dark">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJSONLD(orgSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJSONLD(websiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJSONLD(generalFAQSchema) }} />
      </head>
      <body className="bg-[#0A1A0F] text-[#E8F5E9] antialiased">
        <GoogleAnalytics />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar locale={locale} />
          {children}
          <Footer locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
