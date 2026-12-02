"use client";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { companyInfo, stats } from "@/data/navigation";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <main className="relative z-10 w-full overflow-x-hidden">
      <HeroSection />
      <StatsBar />
      <ProductShowcase />
      <TechnologySection />
      <WhyChooseUs />
      <IndustriesSection />
      <CTASection />
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* Hero — full-width, benefit-led, no 50/50 split, no KPI strip        */
/* ------------------------------------------------------------------ */
function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A1A0F]">
      {/* ambient texture (static) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#4CAF50]/10 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[420px] w-[420px] rounded-full bg-[#F59E0B]/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[1400px] flex-col justify-center px-6 pb-16 pt-28 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-14 lg:pb-24">
        <div>
          <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#E8F5E9]">
            Intelligent{" "}
            <span className="text-[#F59E0B]">shading &amp; drive</span>{" "}
            systems
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-[#81C784]">
            Precision gear motors, blackout screen systems and climate control
            automation for commercial greenhouses.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/contact" className="btn-glass btn-primary">
              Get a quote
            </Link>
            <Link
              href="/products"
              className="inline-flex min-h-11 items-center gap-2 py-3 text-[15px] font-semibold text-[#81C784] transition-colors duration-200 hover:text-[#F59E0B]"
            >
              Explore products <span aria-hidden>&rarr;</span>
            </Link>
          </div>
        </div>

        <div className="mt-14 lg:mt-0">
          <ShadeScreenVisual />
        </div>
      </div>
    </section>
  );
}

/* Shade-screen visual — one-time "screen closes" gesture, honors reduced motion */
function ShadeScreenVisual() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.6)]">
      <div className="relative h-[260px] sm:h-[340px] lg:h-[480px]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#122B1B] via-[#0F2415] to-[#0A1A0F]" />
        <div className="shade-slats absolute inset-0" aria-hidden />
        <div className="shade-sweep absolute inset-0" aria-hidden />

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
          <div className="rounded-xl border border-white/10 bg-[#0A1A0F]/70 px-4 py-3 backdrop-blur">
            <p className="text-sm font-semibold text-[#E8F5E9]">
              Blackout screen system
            </p>
            <p className="mt-0.5 text-sm text-[#7FA88C]">
              Rack &amp; pinion drive &middot; IP65 &middot; S1 duty
            </p>
          </div>
          <GearIcon className="h-10 w-10 shrink-0 text-[#F59E0B]" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stats — separate band below the hero                                */
/* ------------------------------------------------------------------ */
function StatsBar() {
  return (
    <section className="border-y border-white/5 bg-[#0F2415]/40">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-12">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 70} className="text-center">
              <div className="text-3xl font-semibold tabular-nums text-[#E8F5E9]">
                <CountUp end={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm text-[#7FA88C]">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Products — curated catalog cards with bespoke motifs                */
/* ------------------------------------------------------------------ */
function ProductShowcase() {
  const featured = [products[0], products[1], products[2], products[4]];
  const kind: Record<string, "motor" | "rack" | "rollup" | "controller"> = {
    [products[0].name]: "motor",
    [products[1].name]: "rack",
    [products[2].name]: "rollup",
    [products[4].name]: "controller",
  };

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-6">
        <Reveal>
          <h2 className="max-w-[22ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] text-[#E8F5E9]">
            Automation components built for greenhouse conditions
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#81C784]">
            From blackout screen motors to full climate control &mdash; every
            component is load-tested for high-humidity, high-temperature
            greenhouse duty.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal key={p.name} delay={i * 80} className="h-full">
              <Link
                href="/products"
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#0F2415]/50 p-6 transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#F59E0B]/40"
              >
                <ProductMotif kind={kind[p.name]} />
                <h3 className="mt-5 text-lg font-semibold text-[#E8F5E9] transition-colors duration-200 group-hover:text-[#F59E0B]">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#81C784]">
                  {p.desc}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#F59E0B]">
                  View product <span aria-hidden>&rarr;</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center gap-2 py-3 text-[15px] font-semibold text-[#81C784] transition-colors duration-200 hover:text-[#F59E0B]"
          >
            View the full catalog <span aria-hidden>&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProductMotif({ kind }: { kind: "motor" | "rack" | "rollup" | "controller" }) {
  return (
    <div className="flex h-20 w-full items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#122B1B] to-[#0A1A0F]">
      {kind === "motor" && <MotorIcon className="h-10 w-10 text-[#81C784]" />}
      {kind === "rack" && <RackIcon className="h-10 w-10 text-[#81C784]" />}
      {kind === "rollup" && <RollupIcon className="h-10 w-10 text-[#81C784]" />}
      {kind === "controller" && <ControllerIcon className="h-10 w-10 text-[#81C784]" />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Technology — benefit-led, no eyebrow, no emoji                      */
/* ------------------------------------------------------------------ */
function TechnologySection() {
  const features = [
    { icon: "gear", title: "Helical gearboxes", desc: "Quiet helical gears, 50,000-hour service life and IP65 sealed housings built for high-humidity greenhouse environments." },
    { icon: "motor", title: "Smart motor control", desc: "RS485/MODBUS position feedback, soft start/stop and overload protection with auto-reset." },
    { icon: "fabric", title: "Anti-mold certified fabrics", desc: "UV-stabilized polyester with aluminum lamination for 100% blackout; flame retardant M2/B1." },
    { icon: "climate", title: "Multi-zone climate logic", desc: "Integrated temperature, humidity and PAR sensing with PID-controlled vent positioning." },
  ];
  return (
    <section className="border-y border-white/5 bg-[#0F2415]/30 py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-6">
        <Reveal>
          <h2 className="max-w-[24ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] text-[#E8F5E9]">
            Engineered to run for years in heat and humidity
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#81C784]">
            Every system is built and load-tested in our Changzhou facility
            before it ships.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 70} className="h-full">
              <div className="flex h-full gap-5 rounded-2xl border border-white/10 bg-[#0F2415]/50 p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/10 text-[#F59E0B]">
                  <TechIcon kind={f.icon} className="h-6 w-6" />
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
/* Why choose us — no decorative 01/02 numbering                       */
/* ------------------------------------------------------------------ */
function WhyChooseUs() {
  const reasons = [
    { title: "Changzhou manufacturing hub", desc: "Located in the global greenhouse components capital, with direct access to the world's largest supply chain for greenhouse motors and accessories." },
    { title: "500+ projects delivered", desc: "From North American cannabis facilities to Middle Eastern desert agriculture — our motors run in 30+ countries." },
    { title: "7-day sample turnaround", desc: "In-house CNC machining and motor winding. Custom torque and speed configurations within 48-hour engineering review." },
    { title: "Complete system supply", desc: "Motors, rack & pinion, cables, controllers and fabrics — one supplier, one warranty, one point of contact." },
  ];
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-10 px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="max-w-[20ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] text-[#E8F5E9]">
            One supplier for motors, drives and controls
          </h2>
          <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#81C784]">
            We don&apos;t just sell motors &mdash; we engineer complete shading
            and drive solutions that integrate with any greenhouse management
            system.
          </p>
          <Link href="/contact" className="btn-glass btn-primary mt-8">
            Talk to an engineer
          </Link>
        </Reveal>

        <ul className="space-y-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 70}>
              <li className="flex gap-4 rounded-2xl border border-white/10 bg-[#0F2415]/40 p-5">
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#F59E0B]" aria-hidden />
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
/* Industries — sentence case, no capsule chips                        */
/* ------------------------------------------------------------------ */
function IndustriesSection() {
  const industries = [
    "Cannabis cultivation",
    "Desert agriculture",
    "Hydroponic farms",
    "Research greenhouses",
    "Vegetable production",
    "Floriculture",
    "Vertical farming",
    "University research",
  ];
  return (
    <section className="border-t border-white/5 py-20 md:py-24">
      <div className="mx-auto w-full max-w-[1400px] px-6">
        <Reveal>
          <h2 className="max-w-[26ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] text-[#E8F5E9]">
            Trusted across commercial greenhouse sectors
          </h2>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map((c, i) => (
            <Reveal key={c} delay={i * 40}>
              <li className="flex items-center gap-3 border-t border-white/10 pt-4 text-[15px] text-[#E8F5E9]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" aria-hidden />
                {c}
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
  return (
    <section className="border-t border-white/5 py-20 md:py-28">
      <div className="mx-auto w-full max-w-[820px] px-6 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[20ch] text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold tracking-[-0.02em] text-[#E8F5E9]">
            Ready to automate your greenhouse?
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-base leading-relaxed text-[#81C784]">
            Tell us your greenhouse dimensions and crop type. We&apos;ll deliver
            a complete shading and drive proposal within 48 hours.
          </p>
          <div className="mt-9 flex justify-center">
            <Link href="/contact" className="btn-glass btn-primary">
              Request engineering review
            </Link>
          </div>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 text-[15px] text-[#81C784] sm:flex-row sm:gap-8">
            <span>Tel {companyInfo.phone}</span>
            <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden />
            <span>WhatsApp {companyInfo.whatsapp}</span>
            <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden />
            <span>GMT+8 (Beijing)</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Motion — in-house equivalents of react-bits FadeContent / CountUp.  */
/* No gsap/ScrollTrigger (keeps the Cloudflare Worker bundle lean and  */
/* guarantees prefers-reduced-motion compliance).                      */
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
  const [visible, setVisible] = useState(false);
  const [motion, setMotion] = useState(false);

  useLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setVisible(true);
      return;
    }
    setMotion(true);
    const el = ref.current;
    if (!el) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: motion && !visible ? 0 : 1,
        transform: motion && !visible ? "translateY(16px)" : "none",
        filter: motion && !visible ? "blur(6px)" : "none",
        transition: motion
          ? `opacity 600ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 600ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, filter 600ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`
          : "none",
      }}
    >
      {children}
    </div>
  );
}

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setValue(end);
      done.current = true;
      return;
    }
    const decimals = end % 1 !== 0 ? 1 : 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done.current) {
          done.current = true;
          const steps = 40;
          const dur = 1400;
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
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {Number(value.toFixed(end % 1 !== 0 ? 1 : 0)).toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Icons — minimal line marks (no emoji, no fabricated imagery)        */
/* ------------------------------------------------------------------ */
function GearIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8" />
    </svg>
  );
}

function MotorIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="8" width="13" height="8" rx="2" />
      <path d="M16 10.5h2M16 13.5h2M18 12h3" />
      <circle cx="6.5" cy="12" r="1" />
    </svg>
  );
}

function RackIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="9" cy="9" r="3.4" />
      <path d="M9 3v2M9 13v2M3 9h2M13 9h2M4.8 4.8l1.4 1.4M11.8 11.8l1.4 1.4M13.2 4.8l-1.4 1.4M6.2 11.8l-1.4 1.4" />
      <path d="M5 16.5h14M5 19h14M5 21.5h14" />
    </svg>
  );
}

function RollupIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="12" cy="6.5" r="2.5" />
      <path d="M5 12h14" />
      <path d="M6 12v5M18 12v5" />
      <path d="M4 17h16" />
    </svg>
  );
}

function ControllerIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="4" y="4" width="16" height="12" rx="2" />
      <path d="M7 9h6M7 12h4" />
      <circle cx="15.5" cy="10.5" r="1.5" />
      <path d="M8 16v3M16 16v3" />
    </svg>
  );
}

function FabricIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="4" width="18" height="5" rx="1" />
      <path d="M5 9v6M19 9v6" />
      <path d="M5 15h14" />
      <path d="M8 11.5h8M8 13.5h8" />
    </svg>
  );
}

function ClimateIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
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
