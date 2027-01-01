"use client";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { companyInfo, navLinks } from "@/data/navigation";
import { useCopy } from "@/lib/use-copy";

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const copy = useCopy();

  const items = navLinks.map((l) => ({
    href: l.href,
    label: nav.raw(l.key) || l.key,
  }));

  return (
    <footer className="border-t border-white/5 bg-[#0A1A0F] relative z-10 defer-section">
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.svg"
                alt={`${companyInfo.name} logo`}
                width={40}
                height={40}
                className="w-10 h-10 rounded-xl shrink-0"
              />
              <div>
                <div className="text-white font-bold text-base">{companyInfo.shortName}</div>
                <div className="text-[#7FA88C] text-sm">{copy.brand.footerBrandSub}</div>
              </div>
            </div>
            <p className="text-sm text-[#81C784] leading-relaxed mb-4">
              {copy.brand.tagline}. {copy.brand.footerCertLine}
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#E8F5E9] mb-4">{t("navigation")}</h4>
            <div className="space-y-2">
              {items.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block text-sm text-[#81C784] hover:text-[#F59E0B] transition-colors duration-200"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#E8F5E9] mb-4">{t("contact")}</h4>
            <div className="space-y-2 text-sm text-[#81C784]">
              <p>
                <a
                  href={companyInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  WhatsApp: {companyInfo.whatsapp}
                </a>
              </p>
              <p>
                <a
                  href={companyInfo.emailHref}
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  Email: {companyInfo.email}
                </a>
              </p>
              <p className="mt-2 text-[#7FA88C]">{copy.brand.address}</p>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#E8F5E9] mb-4">{t("certifications")}</h4>
            <div className="space-y-1.5 text-sm text-[#81C784]">
              {copy.brand.certifications.map((spec) => (
                <p key={spec}>{spec}</p>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#7FA88C]">
            &copy; {new Date().getFullYear()} {companyInfo.name} ({companyInfo.domain}). {t("rights")}.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-sm text-[#7FA88C] hover:text-[#81C784] transition-colors duration-200"
            >
              {t("privacy")}
            </Link>
            <Link
              href="/terms"
              className="text-sm text-[#7FA88C] hover:text-[#81C784] transition-colors duration-200"
            >
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
