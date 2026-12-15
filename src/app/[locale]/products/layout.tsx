import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { baseMetadata, pageSeo } from "@/lib/i18n-meta";
import { getCopyForLocale } from "@/lib/site-copy";
import { SITE_URL } from "@/data/seo";
import { productImages } from "@/data/products";
import {
  buildProductSchema,
  buildBreadcrumbSchema,
  renderJSONLD,
} from "@/lib/seo-schema";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? (raw as Locale) : null;
  if (!locale) notFound();
  const copy = await getCopyForLocale(locale);
  const seo = pageSeo(copy, "products");
  const b = baseMetadata(locale, "/products", seo);
  return { ...b, openGraph: { ...b.openGraph, title: seo.title, description: seo.description } };
}

export default async function SectionLayout({ children, params }: Props) {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? (raw as Locale) : null;
  if (!locale) notFound();
  const [copy, messages] = await Promise.all([getCopyForLocale(locale), getMessages()]);
  const products = copy.productsPage.products;

  // ItemList of Product schemas — one entry per catalog card, image paths are
  // the licensed real photos published by PR#4 (absolute URLs).
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: copy.seo.titles.products,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: buildProductSchema({
        name: p.name,
        description: p.desc,
        image: `${SITE_URL}${productImages[i] ?? ""}`,
        category: "Greenhouse Shading & Drive Systems",
        brand: { name: "VERDANT AUTOMATION" },
        manufacturer: { name: "VERDANT AUTOMATION" },
        offers: {
          type: "Offer",
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
        },
      }),
    })),
  };

  // The parent label comes from the localized navigation tree so non-English
  // products pages never carry an English "Home" in their schema.
  const homeLabel =
    (messages as { nav?: { home?: string } }).nav?.home ?? copy.seo.titles.home;

  const breadcrumb = buildBreadcrumbSchema([
    { name: homeLabel, url: `${SITE_URL}/${locale}` },
    { name: copy.seo.titles.products, url: `${SITE_URL}/${locale}/products` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJSONLD(itemList) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJSONLD(breadcrumb) }} />
      {children}
    </>
  );
}
