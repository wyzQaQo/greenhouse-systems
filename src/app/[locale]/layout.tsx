import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing, localeDir, type Locale } from "@/i18n/routing";
import { seo } from "@/data/seo";
import { companyInfo } from "@/data/navigation";
import { baseMetadata } from "@/lib/i18n-meta";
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

  const b = baseMetadata(locale, "");
  return { ...b, title: { absolute: seo.title }, verification: { google: GOOGLE_SITE_VERIFICATION } };
}

// Site-wide structured data, emitted once per localized page.
const orgSchema = buildOrganizationSchema({
  name: "VERDANT AUTOMATION",
  url: "https://100shade.com",
  description:
    "Manufacturer of commercial greenhouse shading systems, blackout screen motors, gear motors, and climate automation solutions. Based in Changzhou — the global greenhouse components manufacturing hub.",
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

const generalFAQSchema = buildFAQSchema([
  {
    question: "What type of motor do I need for a commercial greenhouse blackout screen?",
    answer: "For commercial greenhouse blackout (light deprivation) systems, we recommend our 24V DC internal tubular motors with 60NM torque. These motors feature IP65 waterproof rating, anti-condensation heating elements, and MODBUS RS485 communication for integration with climate controllers. For larger installations (over 50 meters), our 3-phase 200NM rack & pinion gear motors provide the necessary power with continuous S1 duty rating.",
  },
  {
    question: "How do I calculate the torque requirement for my greenhouse shading motor?",
    answer: "Torque requirement depends on screen width, weight per square meter, and the drive mechanism. As a general guideline: blackout screens (200-300g/m2) in a 50m greenhouse typically require 50-80NM for roll-up systems and 150-200NM for rack & pinion drives. Our engineering team performs detailed calculations based on your specific greenhouse dimensions — contact us with your project specifications for a free consultation.",
  },
  {
    question: "Are your greenhouse motors certified for North American and European markets?",
    answer: "Yes. All VERDANT motors carry CE certification for the European market and UL listing for North America. Our products comply with RoHS directives and are tested by TUV Rheinland. We provide full documentation packages including Declaration of Conformity, test reports, and material certifications with every shipment.",
  },
  {
    question: "What is the typical lead time for greenhouse shading systems?",
    answer: "Standard motors and screen systems ship within 15-25 days. Custom torque/speed configurations require 48-hour engineering review. Large project orders for commercial greenhouse facilities ship FCL from Shanghai/Ningbo with average 25-day door-to-door to US West Coast. We offer DDP terms for full container loads.",
  },
  {
    question: "Can VERDANT motors integrate with my existing greenhouse climate controller?",
    answer: "Yes. Our motors support MODBUS RS485 protocol, 0-10V analog control, and dry contact relay inputs — compatible with major climate controllers including Priva, Hoogendoorn, Ridder, and Argus. For custom integrations, our engineering team can provide protocol documentation and wiring diagrams.",
  },
]);

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: raw } = await params;
  if (!hasLocale(routing.locales, raw)) notFound();

  const locale = raw as Locale;
  const dir = localeDir[locale];
  const messages = await getMessages();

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
