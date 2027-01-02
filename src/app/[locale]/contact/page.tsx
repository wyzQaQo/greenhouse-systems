"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { companyInfo } from "@/data/navigation";
import { resolveLocalizedProducts } from "@/data/products";
import { useCopy } from "@/lib/use-copy";
import { renderBodyText } from "@/lib/body-text";

function ContactPageInner() {
  const copy = useCopy();
  const c = copy.contactPage;
  const searchParams = useSearchParams();
  const preselectedSlug = searchParams.get("product") ?? "";
  const allProducts = resolveLocalizedProducts(copy);

  const [submitted, setSubmitted] = useState(false);
  const [refCode] = useState(() => `VG-${Date.now().toString(36).toUpperCase()}`);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    product: preselectedSlug,
    message: "",
  });

  if (submitted) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center relative z-10">
        <div className="text-center max-w-[520px] mx-auto px-6">
          <div className="w-20 h-20 rounded-2xl bg-[#4CAF50]/20 border border-[#4CAF50]/30 flex items-center justify-center mx-auto mb-8">
            <span className="text-[#4CAF50] text-3xl" aria-hidden="true">&#10003;</span>
          </div>
          <h1 className="text-2xl font-bold mb-4">
            {c.thankH1a} <span className="text-[#F59E0B]">{c.thankH1b}</span>
          </h1>
          <p className="text-[#81C784] mb-4">{c.thankIntro}</p>
          <p className="text-sm text-[#7FA88C] mb-6">
            {c.refPrefix} {refCode}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass btn-primary text-sm"
            >
              WhatsApp {companyInfo.whatsapp}
            </a>
            <a href={companyInfo.emailHref} className="btn-glass text-sm">
              {companyInfo.email}
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      <section className="min-h-[40vh] flex items-center border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 pt-36 pb-16 w-full">
          <h1 className="max-w-[20ch] text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] mb-5">
            {c.h1a} <span className="text-[#F59E0B]">{c.h1b}</span>
          </h1>
          <p className="max-w-[58ch] text-base leading-relaxed text-[#81C784]">
            {c.intro}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="rfq-form space-y-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="rfq-name" className="block text-[13px] font-medium text-[#7FA88C] mb-2">
                      {c.form.nameLabel}
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      required
                      minLength={2}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors"
                      placeholder={c.form.namePlaceholder}
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-email" className="block text-[13px] font-medium text-[#7FA88C] mb-2">
                      {c.form.emailLabel}
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors"
                      placeholder={c.form.emailPlaceholder}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="rfq-company" className="block text-[13px] font-medium text-[#7FA88C] mb-2">
                      {c.form.companyLabel}
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors"
                      placeholder={c.form.companyPlaceholder}
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-phone" className="block text-[13px] font-medium text-[#7FA88C] mb-2">
                      {c.form.phoneLabel}
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors"
                      placeholder={c.form.phonePlaceholder}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="rfq-product" className="block text-[13px] font-medium text-[#7FA88C] mb-2">
                    {c.form.productLabel}
                  </label>
                  <select
                    id="rfq-product"
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors"
                  >
                    <option value="" className="bg-[#0A1A0F] text-white">
                      {c.form.productPlaceholder}
                    </option>
                    {allProducts.map((p) => (
                      <option key={p.slug} value={p.slug} className="bg-[#0A1A0F] text-white">
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="rfq-message" className="block text-[13px] font-medium text-[#7FA88C] mb-2">
                    {c.form.messageLabel}
                  </label>
                  <textarea
                    id="rfq-message"
                    required
                    minLength={10}
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors"
                    placeholder={c.form.messagePlaceholder}
                  />
                </div>

                <p className="rfq-invalid-hint text-xs text-red-400" role="alert">
                  {c.form.validationHint}
                </p>

                <button type="submit" className="btn-glass btn-primary w-full justify-center">
                  {c.form.submit}
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="glass-card">
                <h2 className="text-base font-semibold mb-4">{c.direct}</h2>
                <div className="space-y-3 text-sm text-[#81C784]">
                  <p>
                    <span className="text-[#7FA88C]">Email: </span>
                    <a href={companyInfo.emailHref} className="hover:text-[#F59E0B] transition-colors">
                      {companyInfo.email}
                    </a>
                  </p>
                  <p>
                    <span className="text-[#7FA88C]">WhatsApp: </span>
                    <a
                      href={companyInfo.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#F59E0B] transition-colors"
                    >
                      {companyInfo.whatsapp}
                    </a>
                  </p>
                  <p>
                    <span className="text-[#7FA88C]">Tel: </span>
                    <a href={companyInfo.phoneHref} className="hover:text-[#F59E0B] transition-colors">
                      {companyInfo.phone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="glass-card">
                <h2 className="text-base font-semibold mb-4">{c.hq}</h2>
                <p className="text-sm text-[#81C784] leading-relaxed">{copy.brand.address}</p>
              </div>

              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card flex items-center gap-4 hover:border-[#4CAF50]/40 transition-colors block cursor-pointer"
              >
                <div className="w-12 h-12 bg-[#25D366] rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-[#051B0D] font-bold text-sm">WA</span>
                </div>
                <div>
                  <div className="font-semibold text-sm text-[#E8F5E9]">{c.whatsappTitle}</div>
                  <div className="text-[13px] text-[#7FA88C]">
                    {c.whatsappSub} · {companyInfo.whatsapp}
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="defer-section py-16 border-t border-white/5 bg-[#0F2415]/50">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {c.lines.items.map((link, i) => (
              <Link
                key={i}
                href="/products"
                className="cq-card group rounded-2xl border border-white/10 bg-[#0F2415]/50 p-6 transition-colors duration-200 hover:border-[#F59E0B]/40"
              >
                <h3 className="text-lg font-semibold text-[#E8F5E9] mb-2 group-hover:text-[#F59E0B] transition-colors duration-200">
                  {link.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#81C784]">{link.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="defer-section py-20 md:py-28">
        <div className="max-w-[900px] mx-auto px-6">
          <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] mb-12">
            {c.faq.h2a} <span className="text-[#F59E0B]">{c.faq.h2b}</span>
          </h2>
          <div className="space-y-4">
            {c.faq.items.map((faq, i) => (
              <details key={i} className="glass-card cursor-pointer group">
                <summary className="text-base font-semibold py-2 list-none flex justify-between items-center group-hover:text-[#F59E0B] transition-colors duration-200">
                  <span>{faq.q}</span>
                  <span className="details-chevron text-[#F59E0B] text-lg ml-4 shrink-0 transition-transform duration-200" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="text-sm leading-relaxed text-[#81C784] mt-3 pt-3 border-t border-white/5">
                  {renderBodyText(faq.a)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#0A1A0F]" />}>
      <ContactPageInner />
    </Suspense>
  );
}
