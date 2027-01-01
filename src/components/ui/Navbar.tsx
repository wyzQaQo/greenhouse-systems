"use client";
import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { localesMeta } from "@/i18n/locales";
import { companyInfo } from "@/data/navigation";
import { useCopy } from "@/lib/use-copy";

const NAV_ITEMS: { key: string; href: string }[] = [
  { key: "products", href: "/products" },
  { key: "solutions", href: "/about#solutions" },
  { key: "technology", href: "/about#tech" },
  { key: "projects", href: "/about#projects" },
  { key: "contact", href: "/contact" },
];

export default function Navbar({ locale: initialLocale }: { locale?: string }) {
  const t = useTranslations("nav");
  const copy = useCopy();
  const locale = useLocale() || initialLocale || "en";
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const switchLocale = (next: string) => {
    if (next !== locale) {
      setMobileOpen(false);
      router.replace(pathname, { locale: next as never });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? "bg-[#0A1A0F]/85 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
      style={{ height: "72px" }}
    >
      <nav className="max-w-[1400px] mx-auto h-full flex items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/logo.svg"
            alt={`${companyInfo.name} logo`}
            width={40}
            height={40}
            className="w-10 h-10 rounded-xl shrink-0"
          />
          <div className="hidden sm:block">
            <div className="text-white font-bold text-base tracking-tight">
              {companyInfo.shortName}
            </div>
            <div className="text-[#7FA88C] text-xs">{copy.brand.tagline}</div>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[#81C784] hover:text-[#F59E0B] transition-colors duration-200 relative group"
            >
              {t(item.key)}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#F59E0B] transition-[width] duration-200 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <select
            aria-label={copy.a11y.language}
            value={locale}
            onChange={(e) => switchLocale(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-[#E8F5E9] focus:border-[#F59E0B] focus:outline-none cursor-pointer"
          >
            {routing.locales.map((code) => (
              <option key={code} value={code} className="bg-[#0A1A0F] text-white">
                {localesMeta[code]}
              </option>
            ))}
          </select>
          <Link
            href="/contact"
            className="btn-glass btn-primary text-sm px-5 py-2.5"
          >
            {t("requestQuote")}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 min-h-11 min-w-11 flex flex-col items-center justify-center"
          aria-label={mobileOpen ? copy.a11y.closeMenu : copy.a11y.openMenu}
          aria-expanded={mobileOpen}
        >
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-transform duration-200 ${mobileOpen ? "rotate-45 translate-y-1" : ""}`} />
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-opacity duration-200 ${mobileOpen ? "opacity-0" : ""}`} />
          <div className={`w-6 h-0.5 bg-white transition-transform duration-200 ${mobileOpen ? "-rotate-45 -translate-y-3" : ""}`} />
        </button>
      </nav>

      <div
        className={`lg:hidden fixed top-[72px] left-0 right-0 bg-[#0A1A0F]/95 backdrop-blur-xl border-b border-white/10 transition-[max-height] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen ? "max-h-[460px]" : "max-h-0"
        } overflow-hidden`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-[#81C784] hover:text-[#F59E0B] transition-colors duration-200"
            >
              {t(item.key)}
            </Link>
          ))}
          <div className="pt-2 border-t border-white/10">
            <label className="block text-xs text-[#7FA88C] mb-1.5">
              {copy.a11y.language}
            </label>
            <select
              aria-label={copy.a11y.language}
              value={locale}
              onChange={(e) => switchLocale(e.target.value)}
              className="w-full bg-white/5 border border-white/15 rounded-lg px-3 py-2.5 text-sm text-[#E8F5E9] focus:border-[#F59E0B] focus:outline-none"
            >
              {routing.locales.map((code) => (
                <option key={code} value={code} className="bg-[#0A1A0F] text-white">
                  {localesMeta[code]}
                </option>
              ))}
            </select>
          </div>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="btn-glass btn-primary text-center text-sm py-3"
          >
            {t("requestQuote")}
          </Link>
        </div>
      </div>
    </header>
  );
}
