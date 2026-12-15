"use client";
import { Link } from "@/i18n/navigation";
import { productImages, productImageAlts } from "@/data/products";
import { useCopy } from "@/lib/use-copy";

export default function ProductsPage() {
  const copy = useCopy();
  const products = copy.productsPage.products;

  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      <section className="min-h-[40vh] flex items-center border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 pt-36 pb-16 w-full">
          <h1 className="max-w-[20ch] text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] mb-5">
            {copy.productsPage.h1a}{" "}
            <span className="text-[#F59E0B]">{copy.productsPage.h1b}</span>{" "}
            {copy.productsPage.h1c}
          </h1>
          <p className="max-w-[58ch] text-base leading-relaxed text-[#81C784]">
            {copy.productsPage.intro}
          </p>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((p, idx) => (
              <article
                key={idx}
                className="glass-card group !p-0 overflow-hidden flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={productImages[idx]}
                    alt={productImageAlts[idx] ?? p.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2415] to-transparent" />
                  <span className="absolute top-3 right-3 rounded-full bg-[#0A1A0F]/70 border border-[#F59E0B]/30 px-3 py-1 text-[13px] font-medium text-[#F59E0B] backdrop-blur">
                    {p.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-[#E8F5E9] mb-2 group-hover:text-[#F59E0B] transition-colors duration-200">
                    {p.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#81C784]">
                    {p.desc}
                  </p>
                  <dl className="mt-4 grid grid-cols-2 gap-2">
                    {p.feat.map((f, i) => (
                      <div key={i} className="rounded-lg bg-white/5 px-3 py-2">
                        <dt className="text-[13px] text-[#7FA88C]">{f.l}</dt>
                        <dd className="text-[13px] font-bold tabular-nums text-[#E8F5E9]">
                          {f.v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    href="/contact"
                    className="btn-glass btn-primary mt-5 w-full justify-center text-center"
                  >
                    {copy.productsPage.quoteButton}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="max-w-[24ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] text-[#E8F5E9]">
            {copy.productsPage.specTable.h2}
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#81C784]">
            {copy.productsPage.specTable.intro}
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#0F2415]/40">
                  {copy.productsPage.specTable.cols.map((c, i) => (
                    <th key={i} className="px-4 py-3 font-semibold text-[#E8F5E9]">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.productsPage.specTable.rows.map((r, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0">
                    <td className="px-4 py-3 font-medium text-[#F59E0B]">{r.product}</td>
                    <td className="px-4 py-3 text-[#E8F5E9]">{r.torque}</td>
                    <td className="px-4 py-3 text-[#E8F5E9]">{r.voltage}</td>
                    <td className="px-4 py-3 text-[#E8F5E9]">{r.ip}</td>
                    <td className="px-4 py-3 text-[#81C784]">{r.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
