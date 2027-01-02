"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { companyInfo, stats } from "@/data/navigation";
import { resolveLocalizedProducts } from "@/data/products";
import { useCopy } from "@/lib/use-copy";
import { renderBodyText, stripBodyLinks } from "@/lib/body-text";

export default function HomePage() {
  return (
    <main className="relative z-10 w-full overflow-x-hidden">
      <HeroSection />
      <ProductShowcase />
      <StatsBar />
      <TechnologySection />
      <WhyChooseUs />
      <IndustriesSection />
      <CTASection />
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* Hero — full-width commercial greenhouse shading & drive systems     */
/* ------------------------------------------------------------------ */
function HeroSection() {
  const c = useCopy();
  return (
    <section className="relative overflow-hidden bg-[#0A1A0F]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-[560px] w-[880px] -translate-x-1/2 rounded-full bg-[#4CAF50]/10 blur-[160px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[420px] w-[420px] rounded-full bg-[#F59E0B]/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-col items-center px-6 pb-10 pt-36 text-center lg:pt-40">
        <span className="section-tag mb-6">{c.home.hero.eyebrow}</span>
        <h1 className="max-w-[20ch] text-[clamp(2.5rem,6vw,5.25rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#E8F5E9]">
          {c.home.hero.h1a}{" "}
          <span className="text-[#F59E0B]">{c.home.hero.h1b}</span>{" "}
          {c.home.hero.h1c}
        </h1>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-[#81C784]">
          {renderBodyText(c.home.hero.sub)}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link href="/contact" className="btn-glass btn-primary">
            {c.home.hero.ctaQuote}
          </Link>
          <Link href="/products" className="btn-glass">
            {c.home.hero.ctaProducts}
          </Link>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-20 lg:pb-24">
        <ShadeScreenVisual />
      </div>
    </section>
  );
}

/* Shade-screen hero stage with real commercial greenhouse shade screen photo */
function ShadeScreenVisual() {
  const c = useCopy();
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.65)]">
      <div className="relative h-[300px] w-full sm:h-[380px] lg:h-[460px]">
        <img
          src="/images/products/hero-greenhouse-shade-system.webp"
          alt={c.home.visual.imageAlt}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A1A0F] via-[#0A1A0F]/45 to-[#0A1A0F]/20"
          aria-hidden="true"
        />
        <div className="shade-slats absolute inset-0" aria-hidden="true" />
        <div className="shade-sweep absolute inset-0" aria-hidden="true" />

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 sm:bottom-6 sm:left-6 sm:right-6">
          <div className="rounded-xl border border-white/15 bg-[#0A1A0F]/80 px-4 py-3 backdrop-blur-md">
            <p className="text-sm font-semibold text-[#E8F5E9]">
              {c.home.visual.title}
            </p>
            <p className="mt-0.5 text-sm text-[#81C784]">
              {c.home.visual.sub}
            </p>
          </div>
          <GearIcon className="h-10 w-10 shrink-0 text-[#F59E0B]" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stats — engineering performance specifications                     */
/* ------------------------------------------------------------------ */
function StatsBar() {
  const c = useCopy();
  return (
    <section className="defer-section border-y border-white/5 bg-[#0F2415]/40">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-12">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 70} className="text-center">
              <div className="text-3xl font-semibold tabular-nums text-[#E8F5E9]">
                <CountUp prefix={s.prefix} end={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm text-[#7FA88C]">{c.stats[i]?.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Products — blue-ocean Venlo & photoperiod systems showcase         */
/* ------------------------------------------------------------------ */
function ProductShowcase() {
  const c = useCopy();
  const allProducts = resolveLocalizedProducts(c);
  // Highlight the 3 high-intent blue-ocean SKUs + Multi-Zone Climate Controller
  const featured = [allProducts[0], allProducts[1], allProducts[2], allProducts[7]];

  return (
    <section className="defer-section py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-6">
        <Reveal>
          <h2 className="max-w-[24ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] text-[#E8F5E9]">
            {c.home.products.h2}
          </h2>
          <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-[#81C784]">
            {c.home.products.intro}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70} className="h-full">
              <Link
                href={`/products/${p.slug}`}
                className="cq-card group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0F2415]/55 transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#F59E0B]/45"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0F2415] via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  {p.isBlueOcean && (
                    <span className="absolute left-3 top-3 rounded-full bg-[#F59E0B] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0A1A0F]">
                      {c.productsPage.featuredBadge}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-medium text-[#F59E0B]">{p.tag}</span>
                  <h3 className="mt-1.5 text-lg font-semibold text-[#E8F5E9] transition-colors duration-200 group-hover:text-[#F59E0B]">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#81C784]">
                    {stripBodyLinks(p.desc)}
                  </p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#F59E0B]">
                    {c.home.products.viewProduct} <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center gap-2 py-3 text-[15px] font-semibold text-[#81C784] transition-colors duration-200 hover:text-[#F59E0B]"
          >
            {c.home.products.viewAll} <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Technology                                                          */
/* ------------------------------------------------------------------ */
function TechnologySection() {
  const c = useCopy();
  const icons = ["gear", "motor", "fabric", "climate"];
  return (
    <section className="defer-section border-y border-white/5 bg-[#0F2415]/30 py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-6">
        <Reveal>
          <h2 className="max-w-[24ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] text-[#E8F5E9]">
            {c.home.technology.h2}
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#81C784]">
            {c.home.technology.intro}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {c.home.technology.features.map((f, i) => (
            <Reveal key={i} delay={i * 70} className="h-full">
              <div className="cq-card flex h-full gap-5 rounded-2xl border border-white/10 bg-[#0F2415]/50 p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/10 text-[#F59E0B]">
                  <TechIcon kind={icons[i] ?? "climate"} className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#E8F5E9]">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#81C784]">{f.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Why choose us                                                       */
/* ------------------------------------------------------------------ */
function WhyChooseUs() {
  const c = useCopy();
  return (
    <section className="defer-section py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-10 px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="max-w-[20ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] text-[#E8F5E9]">
            {c.home.why.h2}
          </h2>
          <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#81C784]">
            {c.home.why.intro}
          </p>
          <Link href="/contact" className="btn-glass btn-primary mt-8">
            {c.home.why.cta}
          </Link>
        </Reveal>

        <ul className="space-y-4">
          {c.home.why.reasons.map((r, i) => (
            <Reveal key={i} delay={i * 70}>
              <li className="flex gap-4 rounded-2xl border border-white/10 bg-[#0F2415]/40 p-5">
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-semibold text-[#E8F5E9]">{r.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#81C784]">{r.desc}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Industries                                                          */
/* ------------------------------------------------------------------ */
function IndustriesSection() {
  const c = useCopy();
  return (
    <section className="defer-section border-t border-white/5 py-20 md:py-24">
      <div className="mx-auto w-full max-w-[1400px] px-6">
        <Reveal>
          <h2 className="max-w-[26ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] text-[#E8F5E9]">
            {c.home.industries.h2}
          </h2>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
          {c.home.industries.items.map((item, i) => (
            <Reveal key={i} delay={i * 40}>
              <li className="flex items-center gap-3 border-t border-white/10 pt-4 text-[15px] text-[#E8F5E9]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                {item}
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* CTA                                                                 */
/* ------------------------------------------------------------------ */
function CTASection() {
  const c = useCopy();
  return (
    <section className="defer-section border-t border-white/5 py-20 md:py-28">
      <div className="mx-auto w-full max-w-[820px] px-6 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[20ch] text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold tracking-[-0.02em] text-[#E8F5E9]">
            {c.home.cta.h2}
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-base leading-relaxed text-[#81C784]">
            {c.home.cta.intro}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-glass btn-primary">
              {c.home.cta.button}
            </Link>
            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass"
            >
              WhatsApp {companyInfo.whatsapp}
            </a>
          </div>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 text-[15px] text-[#81C784] sm:flex-row sm:gap-8">
            <a href={companyInfo.emailHref} className="hover:text-[#F59E0B] transition-colors">
              {companyInfo.email}
            </a>
            <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F59E0B] transition-colors"
            >
              {c.home.cta.whatsapp} {companyInfo.whatsapp}
            </a>
            <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
            <span>{c.home.cta.timezone}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Lightweight intersection-based reveal & count-up                    */
/* ------------------------------------------------------------------ */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(14px)",
        transition: `opacity 500ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 500ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function CountUp({
  prefix = "",
  end,
  suffix = "",
}: {
  prefix?: string;
  end: number;
  suffix?: string;
}) {
  const [value, setValue] = useState(end);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done.current = true;
      return;
    }
    const decimals = end % 1 !== 0 ? 1 : 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !done.current) {
          done.current = true;
          const steps = 28;
          const dur = 900;
          const inc = end / steps;
          let i = 0;
          const timer = setInterval(() => {
            i += 1;
            if (i >= steps) {
              setValue(end);
              clearInterval(timer);
            } else {
              setValue(Number((i * inc).toFixed(decimals)));
            }
          }, dur / steps);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {prefix}
      {Number(value.toFixed(end % 1 !== 0 ? 1 : 0)).toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

function GearIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8" />
    </svg>
  );
}

function MotorIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="8" width="13" height="8" rx="2" />
      <path d="M16 10.5h2M16 13.5h2M18 12h3" />
      <circle cx="6.5" cy="12" r="1" />
    </svg>
  );
}

function FabricIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="4" width="18" height="5" rx="1" />
      <path d="M5 9v6M19 9v6" />
      <path d="M5 15h14" />
      <path d="M8 11.5h8M8 13.5h8" />
    </svg>
  );
}

function ClimateIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="8" cy="9" r="2.5" />
      <path d="M14 6.5h6M14 9h4M14 11.5h6" />
      <path d="M5 16h6M5 18.5h9" />
    </svg>
  );
}

function TechIcon({ kind, className = "" }: { kind: string; className?: string }) {
  if (kind === "gear") return <GearIcon className={className} />;
  if (kind === "motor") return <MotorIcon className={className} />;
  if (kind === "fabric") return <FabricIcon className={className} />;
  return <ClimateIcon className={className} />;
}
