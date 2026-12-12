import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { baseMetadata, pageSeo } from "@/lib/i18n-meta";
import { companyInfo } from "@/data/navigation";
import { getCopyForLocale } from "@/lib/site-copy";
import LegalPageShell, { LegalBlocks } from "@/components/legal/LegalPageShell";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? raw : routing.defaultLocale;
  const copy = await getCopyForLocale(locale);
  const seo = pageSeo(copy, "privacy");
  const b = baseMetadata(locale, "/privacy", seo);
  return { ...b, openGraph: { ...b.openGraph, title: seo.title, description: seo.description } };
}

export default async function PrivacyPage({ params }: Props) {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? raw : routing.defaultLocale;
  const copy = await getCopyForLocale(locale);
  const p = copy.privacyPage;

  return (
    <LegalPageShell
      title={<>{p.titleA} <span className="text-[#F59E0B]">{p.titleB}</span></>}
      intro={p.intro}
      updated={p.updated}
      updatedLabel={p.updatedLabel}
    >
      <LegalBlocks
        blocks={p.blocks}
        vars={{
          address: companyInfo.address,
          email: companyInfo.email,
          phone: companyInfo.phone,
        }}
      />
    </LegalPageShell>
  );
}
