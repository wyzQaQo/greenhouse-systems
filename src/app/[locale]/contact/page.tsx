"use client";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { companyInfo } from "@/data/navigation";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", product: "", quantity: "", message: "" });

  if (submitted) return (
    <main className="min-h-[80vh] flex items-center justify-center relative z-10">
      <div className="text-center max-w-[500px] mx-auto px-6">
        <div className="w-20 h-20 rounded-2xl bg-[#4CAF50]/20 border border-[#4CAF50]/30 flex items-center justify-center mx-auto mb-8">
          <span className="text-[#4CAF50] text-3xl" aria-hidden>&#10003;</span>
        </div>
        <h1 className="text-2xl font-bold mb-4">Thank <span className="text-[#F59E0B]">you!</span></h1>
        <p className="text-[#81C784] mb-4">Our engineering team will respond within 24 hours.</p>
        <p className="text-sm text-[#7FA88C]">REF: VG-{Date.now().toString(36).toUpperCase()}</p>
      </div>
    </main>
  );

  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      <section className="min-h-[40vh] flex items-center border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 pt-36 pb-16 w-full">
          <h1 className="max-w-[20ch] text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] mb-5">
            Request a <span className="text-[#F59E0B]">quote</span>
          </h1>
          <p className="max-w-[58ch] text-base leading-relaxed text-[#81C784]">
            Tell us about your greenhouse project. Our engineers will provide
            specifications, pricing, and lead time within 24-48 hours.
          </p>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[{ l: "Name *", p: "Full name", k: "name" as const, t: "text" }, { l: "Email *", p: "email@company.com", k: "email" as const, t: "email" }].map((f) => (
                    <div key={f.k}><label className="block text-[13px] font-medium text-[#7FA88C] mb-2">{f.l}</label><input type={f.t} required value={form[f.k]} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors" placeholder={f.p} /></div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div><label className="block text-[13px] font-medium text-[#7FA88C] mb-2">Company</label><input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors" placeholder="Company name" /></div>
                  <div><label className="block text-[13px] font-medium text-[#7FA88C] mb-2">Phone</label><input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors" placeholder="+1 (555) 000-0000" /></div>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#7FA88C] mb-2">Project details *</label>
                  <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-[#F59E0B] focus:outline-none transition-colors resize-none" placeholder="Greenhouse dimensions, crop type, climate zone, required automation scope..." />
                </div>
                <button type="submit" className="btn-glass btn-primary w-full justify-center">Submit inquiry</button>
              </form>
            </div>
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-card">
                <h3 className="text-base font-semibold mb-4">Direct contact</h3>
                <div className="space-y-3 text-sm text-[#81C784]">
                  <p>T: {companyInfo.phone}</p><p>E: {companyInfo.email}</p><p>W: {companyInfo.whatsapp}</p>
                </div>
              </div>
              <div className="glass-card">
                <h3 className="text-base font-semibold mb-4">Changzhou HQ</h3>
                <p className="text-sm text-[#81C784] leading-relaxed">{companyInfo.address}</p>
              </div>
              <a href={`https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener" className="glass-card flex items-center gap-4 hover:border-[#4CAF50]/30 transition-colors block cursor-pointer">
                <div className="w-12 h-12 bg-[#25D366] rounded-xl flex items-center justify-center shrink-0"><span className="text-white font-bold text-sm">WA</span></div>
                <div><div className="font-semibold text-sm">WhatsApp chat</div><div className="text-[13px] text-[#7FA88C]">Instant response during business hours</div></div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Product lines */}
      <section className="py-16 border-t border-white/5 bg-[#0F2415]/50">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: "Shading motors", desc: "24V DC to 380V 3-phase. 60NM to 200NM. IP65 sealed for high-humidity greenhouse environments." },
              { title: "Drive components", desc: "Rack & pinion assemblies, limit switches, cable systems. Galvanized steel, modular design." },
              { title: "Climate control", desc: "Multi-zone IoT controllers. MODBUS RS485. Cloud dashboard. PID vent positioning." },
            ].map((link) => (
              <Link key={link.title} href="/products" className="group rounded-2xl border border-white/10 bg-[#0F2415]/50 p-6 transition-colors duration-200 hover:border-[#F59E0B]/40">
                <h3 className="text-lg font-semibold text-[#E8F5E9] mb-2 group-hover:text-[#F59E0B] transition-colors duration-200">{link.title}</h3>
                <p className="text-sm leading-relaxed text-[#81C784]">{link.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="max-w-[900px] mx-auto px-6">
          <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] mb-12">
            Ordering &amp; <span className="text-[#F59E0B]">shipping</span>
          </h2>
          <div className="space-y-4">
            {[
              { q: "What information do I need to provide for a greenhouse motor quote?", a: "For an accurate quotation, please provide: greenhouse dimensions (length x width x gutter height), number of spans, crop type, climate zone, and the specific function (shading / ventilation / blackout). If you have a greenhouse layout drawing, attaching it will help our engineers recommend the optimal motor configuration and quantity." },
              { q: "How quickly can I receive a shipment for my greenhouse project?", a: "Standard motors and fabrics ship within 15-25 days. Custom torque/speed configurations add 3-5 days for engineering review. Full-container greenhouse projects ship from Shanghai/Ningbo with 25-day average transit to US West Coast. We coordinate with your construction timeline to ensure components arrive before installation begins." },
              { q: "What warranty do VERDANT motors include?", a: "All VERDANT motors carry a 3-year warranty against manufacturing defects. Gearboxes are rated for 50,000+ hours. Screen fabrics carry a 10-year UV degradation warranty. We maintain spare parts inventory for all current models and provide technical support throughout the warranty period via email, WhatsApp, and video call." },
            ].map((faq, i) => (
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