import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { baseMetadata } from "@/lib/i18n-meta";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? (raw as Locale) : null;
  if (!locale) notFound();
  const b = baseMetadata(locale, "/products");
  return { ...b, title: { absolute: "Products | VERDANT AUTOMATION" } };
}

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
