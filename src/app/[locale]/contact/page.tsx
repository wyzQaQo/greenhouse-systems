"use client";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { companyInfo } from "@/data/navigation";
import { useCopy } from "@/lib/use-copy";

export default function ContactPage() {
  const c = useCopy().contactPage;
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", product: "", quantity: "", message: "" });

  if (submitted) return (
    <main className="min-h-[80vh] flex items-center justify-center relative z-10">
      <div className="text-center max-w-[500px] mx-auto px-6">
        <div className="w-20 h-20 rounded-2xl bg-[#4CAF50]/20 border border-[#4CAF50]/30 flex items-center justify-center mx-auto mb-8">
          <span className="text-[#4CAF50] text-3xl" aria-hidden>&#10003;</span>
        </div>
        <h1 className="text-2xl font-bold mb-4">{c.thankH1a} <span className="text-[#F59E0B]">{c.thankH1b}</span></h1>
        <p className="text-[#81C784] mb-4">{c.thankIntro}</p>
        <p className="text-sm text-[#7FA88C]">{c.refPrefix} VG-{Date.now().toString(36).toUpperCase()}</p>
      </div>
    </main>
  );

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
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[13px] font-medium text-[#7FA88C] mb-2">{c.form.nameLabel}</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors" placeholder={c.form.namePlaceholder} />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-[#7FA88C] mb-2">{c.form.emailLabel}</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors" placeholder={c.form.emailPlaceholder} />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[13px] font-medium text-[#7FA88C] mb-2">{c.form.companyLabel}</label>
                    <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors" placeholder={c.form.companyPlaceholder} />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-[#7FA88C] mb-2">{c.form.phoneLabel}</label>
                    <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors" placeholder={c.form.phonePlaceholder} />
                  </div>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#7FA88C] mb-2">{c.form.messageLabel}</label>
                  <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors resize-none" placeholder={c.form.messagePlaceholder} />
                </div>
                <button type="submit" className="btn-glass btn-primary w-full justify-center">{c.form.submit}</button>
              </form>
            </div>
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-card">
                <h3 className="text-base font-semibold mb-4">{c.direct}</h3>
                <div className="space-y-3 text-sm text-[#81C784]">
                  <p>T: {companyInfo.phone}</p><p>E: {companyInfo.email}</p><p>W: {companyInfo.whatsapp}</p>
                </div>
              </div>
              <div className="glass-card">
                <h3 className="text-base font-semibold mb-4">{c.hq}</h3>
                <p className="text-sm text-[#81C784] leading-relaxed">{companyInfo.address}</p>
              </div>
              <a href={`https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener" className="glass-card flex items-center gap-4 hover:border-[#4CAF50]/30 transition-colors block cursor-pointer">
                <div className="w-12 h-12 bg-[#25D366] rounded-xl flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">WA</span></div>
                <div><div className="font-semibold text-sm">{c.whatsappTitle}</div><div className="text-[13px] text-[#7FA88C]">{c.whatsappSub}</div></div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-white/5 bg-[#0F2415]/50">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {c.lines.items.map((link, i) => (
              <Link key={i} href="/products" className="group rounded-2xl border border-white/10 bg-[#0F2415]/50 p-6 transition-colors duration-200 hover:border-[#F59E0B]/40">
                <h3 className="text-lg font-semibold text-[#E8F5E9] mb-2 group-hover:text-[#F59E0B] transition-colors duration-200">{link.title}</h3>
                <p className="text-sm leading-relaxed text-[#81C784]">{link.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-[900px] mx-auto px-6">
          <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] mb-12">
            {c.faq.h2a} <span className="text-[#F59E0B]">{c.faq.h2b}</span>
          </h2>
          <div className="space-y-4">
            {c.faq.items.map((faq, i) => (
              <details key={i} className="glass-card cursor-pointer group">
                <summary className="text-base font-semibold py-2 list-none flex justify-between items-center group-hover:text-[#F59E0B] transition-colors duration-200">
                  {faq.q}
                  <span className="text-[#F59E0B] text-lg ml-4 shrink-0" aria-hidden>+</span>
                </summary>
                <p className="text-sm leading-relaxed text-[#81C784] mt-3 pt-3 border-t border-white/5">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
