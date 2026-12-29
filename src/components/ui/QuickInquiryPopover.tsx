"use client";

import { Link } from "@/i18n/navigation";
import { companyInfo } from "@/data/navigation";
import { useCopy } from "@/lib/use-copy";

/**
 * Floating bottom-right engineering inquiry launcher backed by the native HTML Popover API
 * (`popover="auto"`), providing light-dismiss and Escape handling with zero modal state libraries.
 */
export default function QuickInquiryPopover() {
  const copy = useCopy();
  const q = copy.quickInquiry;

  return (
    <>
      <button
        type="button"
        popoverTarget="quick-inquiry-popover"
        aria-label={q.triggerAria}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-[#F59E0B]/50 bg-[#0F2415]/95 px-4 py-3 text-sm font-semibold text-[#E8F5E9] shadow-[0_14px_40px_-10px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#F59E0B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] cursor-pointer"
      >
        <span className="flex h-2.5 w-2.5 rounded-full bg-[#25D366]" aria-hidden="true" />
        <span>{q.triggerLabel}</span>
      </button>

      <div
        id="quick-inquiry-popover"
        popover="auto"
        role="dialog"
        aria-labelledby="quick-inquiry-heading"
        className="quick-inquiry-popover"
      >
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F59E0B]">
                {companyInfo.shortName} · 100shade.com
              </p>
              <h2
                id="quick-inquiry-heading"
                className="mt-1 text-base font-semibold text-[#E8F5E9]"
              >
                {q.title}
              </h2>
            </div>
            <button
              type="button"
              popoverTarget="quick-inquiry-popover"
              popoverTargetAction="hide"
              aria-label={q.closeAria}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-sm text-[#81C784] hover:border-white/25 hover:text-white cursor-pointer"
            >
              &#10005;
            </button>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-[#81C784]">
            {q.subtitle}
          </p>

          <div className="mt-4 space-y-2.5">
            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl border border-[#25D366]/35 bg-[#25D366]/12 px-3.5 py-2.5 text-sm font-semibold text-[#E8F5E9] transition-colors hover:border-[#25D366]/70 hover:bg-[#25D366]/20"
            >
              <span className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#25D366] text-xs font-bold text-[#051B0D]">
                  WA
                </span>
                <span>
                  <span className="block leading-tight">{q.whatsappLabel}</span>
                  <span className="block text-xs font-normal text-[#81C784]">
                    {companyInfo.whatsapp}
                  </span>
                </span>
              </span>
              <span aria-hidden="true">&rarr;</span>
            </a>

            <a
              href={companyInfo.emailHref}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-[#E8F5E9] transition-colors hover:border-[#F59E0B]/50 hover:bg-white/10"
            >
              <span className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#F59E0B]/20 text-xs font-bold text-[#F59E0B]">
                  @
                </span>
                <span>
                  <span className="block leading-tight">{q.emailLabel}</span>
                  <span className="block text-xs font-normal text-[#81C784]">
                    {companyInfo.email}
                  </span>
                </span>
              </span>
              <span aria-hidden="true">&rarr;</span>
            </a>

            <Link
              href="/contact"
              className="btn-glass btn-primary mt-1 w-full justify-center py-2.5 text-sm"
            >
              {q.rfqButton}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
