"use client";
import { Link } from "@/i18n/navigation";
import { stats } from "@/data/navigation";
import { useCopy } from "@/lib/use-copy";
import { renderBodyText } from "@/lib/body-text";

export default function AboutPage() {
  const c = useCopy();
  const a = c.aboutPage;

  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      <section className="min-h-[40vh] flex items-center border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 pt-36 pb-16 w-full">
          <h1 className="max-w-[20ch] text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] mb-5">
            {a.h1a}{" "}
            <span className="text-[#F59E0B]">{a.h1b}</span> {a.h1c}
          </h1>
          <p className="max-w-[60ch] text-base leading-relaxed text-[#81C784]">
            {renderBodyText(a.intro)}
          </p>
        </div>
      </section>

      <section className="defer-section border-b border-white/5 bg-[#0F2415]/50">
        <div className="max-w-[1400px] mx-auto px-6 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold tabular-nums text-[#E8F5E9] mb-2">
                  {s.prefix}
                  {s.value}
                  {s.suffix}
                </div>
                <div className="text-[13px] text-[#7FA88C]">{c.stats[i]?.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tech" className="defer-section py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] mb-6">
                {a.tech.h2a}{" "}
                <span className="text-[#F59E0B]">{a.tech.h2b}</span>{" "}
                {a.tech.h2c}
              </h2>
              <p className="text-base leading-relaxed text-[#81C784]">{a.tech.intro}</p>
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {a.tech.capabilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-lg bg-white/5 px-4 py-3 text-sm text-[#81C784]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-panel overflow-hidden">
              <img
                src="/images/products/about-venlo-greenhouse-interior.webp"
                alt={a.tech.factoryAlt}
                loading="lazy"
                decoding="async"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="solutions" className="defer-section py-20 md:py-28 border-t border-white/5 bg-[#0F2415]/50">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] mb-4 max-w-[24ch]">
            {a.solutions.h2}
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {a.solutions.items.map((item, i) => (
              <Link
                key={i}
                href="/products"
                className="cq-card group rounded-2xl border border-white/10 bg-[#0F2415]/50 p-6 transition-colors duration-200 hover:border-[#F59E0B]/40"
              >
                <h3 className="text-lg font-semibold text-[#E8F5E9] mb-2 group-hover:text-[#F59E0B] transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#81C784]">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="defer-section py-20 md:py-28">
        <div className="max-w-[900px] mx-auto px-6">
          <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] mb-12">
            {a.faq.h2a}{" "}
            <span className="text-[#F59E0B]">{a.faq.h2b}</span>
          </h2>
          <div className="space-y-4">
            {a.faq.items.map((faq, i) => (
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
