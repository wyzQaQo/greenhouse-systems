"use client";
import { Link } from "@/i18n/navigation";
import { stats } from "@/data/navigation";

export default function AboutPage() {
  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      <section className="min-h-[40vh] flex items-center border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 pt-36 pb-16 w-full">
          <h1 className="max-w-[20ch] text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] mb-5">
            Greenhouse <span className="text-[#F59E0B]">Automation</span> Excellence
          </h1>
          <p className="max-w-[58ch] text-base leading-relaxed text-[#81C784]">
            Based in Changzhou — the global greenhouse components capital. 12+
            years of precision motor manufacturing for commercial greenhouse
            projects worldwide.
          </p>
        </div>
      </section>

      <section className="border-b border-white/5 bg-[#0F2415]/50">
        <div className="max-w-[1400px] mx-auto px-6 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold tabular-nums text-[#E8F5E9] mb-2">
                  {s.value}
                  {s.suffix}
                </div>
                <div className="text-[13px] text-[#7FA88C]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tech" className="py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] mb-6">
                Changzhou <span className="text-[#F59E0B]">Production</span> Base
              </h2>
              <p className="text-base leading-relaxed text-[#81C784]">
                Our 30,000 sqm facility houses complete in-house motor
                production — from copper wire winding to final assembly and load
                testing.
              </p>
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "CNC Machining",
                  "Motor Winding Line",
                  "Gear Hobbing",
                  "Assembly Line",
                  "Load Test Bench",
                  "IP Test Chamber",
                  "Noise Test Room",
                  "Quality Lab",
                ].map((i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 rounded-lg bg-white/5 px-4 py-3 text-sm text-[#81C784]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" aria-hidden />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-panel overflow-hidden">
              <img
                src="/images/products/about-greenhouse-facility.webp"
                alt="Commercial greenhouse production facility under a sun screen"
                loading="lazy"
                decoding="async"
                className="w-full h-[400px] object-cover opacity-80"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="solutions" className="py-20 md:py-28 border-t border-white/5 bg-[#0F2415]/50">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] mb-4 max-w-[22ch]">
            One supplier for every system
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: "Shading Motors & Drives", desc: "24V DC blackout screen motors, 3-phase 200NM gear motors, and rack & pinion assemblies. IP65 rated for greenhouse environments." },
              { title: "Screen Fabrics & Materials", desc: "100% blackout aluminum-laminated PET fabrics. UV-stabilized, flame retardant M2/B1 certified, anti-mold. 10-year warranty." },
              { title: "Climate Controllers & IoT", desc: "Multi-zone automation with MODBUS RS485. PID vent control. Cloud dashboard with temp, humidity, CO2, and PAR light sensing." },
            ].map((link) => (
              <Link
                key={link.title}
                href="/products"
                className="group rounded-2xl border border-white/10 bg-[#0F2415]/50 p-6 transition-colors duration-200 hover:border-[#F59E0B]/40"
              >
                <h3 className="text-lg font-semibold text-[#E8F5E9] mb-2 group-hover:text-[#F59E0B] transition-colors duration-200">
                  {link.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#81C784]">
                  {link.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-[900px] mx-auto px-6">
          <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] mb-12">
            Greenhouse Shading <span className="text-[#F59E0B]">Questions</span>
          </h2>
          <div className="space-y-4">
            {[
              { q: "What is the difference between a blackout screen motor and a standard roll-up motor?", a: "Blackout screen motors require higher torque (60NM+) and precise positioning control because the screen fabric is heavier (200-300g/m2 with aluminum lamination) and must achieve 100% light seal. Our blackout motors feature integrated limit switches, soft-start/stop to prevent fabric tearing, and optional MODBUS feedback for climate controller integration. Standard roll-up motors (60-120NM) are designed for sidewall ventilation and lighter shade screens." },
              { q: "How long do greenhouse gear motors typically last?", a: "VERDANT motors are rated for 50,000+ hours of operation — equivalent to 10+ years in a typical commercial greenhouse. Key longevity factors include: IP65 sealed housing (prevents humidity ingress), helical gear design (lower friction than worm gears), and thermal overload protection with auto-reset. All motors undergo 72-hour continuous load testing before shipment." },
              { q: "Can your systems handle desert greenhouse conditions?", a: "Yes. Our motors are rated for -20°C to +70°C ambient operation. For Middle Eastern desert greenhouse projects, we specify high-temperature grease, enhanced UV-stabilized cable sheathing, and dust-sealed enclosures. Our blackout fabrics include aluminum foil lamination that reflects 95%+ of solar radiation — critical for desert climate control." },
              { q: "Do you provide installation support for overseas greenhouse projects?", a: "We provide complete installation manuals, wiring diagrams, and CAD layout drawings with every order. For large commercial projects (20+ motors), we can arrange on-site commissioning support through our partner network. Remote video support is available for all orders. Our engineering team speaks English and can guide your local installation crew through video call during your business hours." },
              { q: "What makes Changzhou the right manufacturing location for greenhouse components?", a: "Changzhou (Jiangsu province) is the world's largest manufacturing cluster for greenhouse motors, gearboxes, and screen fabrics — supplying over 70% of global greenhouse automation components. Our location gives us direct access to the most advanced motor winding facilities, CNC gear hobbing shops, and fabric coating lines in the world, with significantly shorter supply chains and lower costs than European manufacturers." },
            ].map((faq, i) => (
              <details key={i} className="glass-card cursor-pointer group">
                <summary className="text-base font-semibold py-2 list-none flex justify-between items-center group-hover:text-[#F59E0B] transition-colors duration-200">
                  {faq.q}
                  <span className="text-[#F59E0B] text-lg ml-4 shrink-0">+</span>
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