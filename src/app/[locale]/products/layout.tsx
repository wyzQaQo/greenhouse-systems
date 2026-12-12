import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { baseMetadata, pageSeo } from "@/lib/i18n-meta";
import { getCopyForLocale } from "@/lib/site-copy";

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

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
