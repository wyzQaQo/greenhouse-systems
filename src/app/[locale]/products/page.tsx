"use client";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { resolveLocalizedProducts, type ProductCategory } from "@/data/products";
import { useCopy } from "@/lib/use-copy";
import { stripBodyLinks } from "@/lib/body-text";

type FilterValue = "all" | ProductCategory;

const CATEGORY_ORDER: FilterValue[] = [
  "all",
  "blackout",
  "energy-screen",
  "rack-drive",
  "motors",
  "controls",
];

function ProductsCatalogInner() {
  const copy = useCopy();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [category, setCategory] = useState<FilterValue>("all");
  const [query, setQuery] = useState(initialQuery);

  const products = useMemo(() => resolveLocalizedProducts(copy), [copy]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        stripBodyLinks(p.desc).toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.feat.some(
          (f) => f.l.toLowerCase().includes(q) || f.v.toLowerCase().includes(q)
        )
      );
    });
  }, [products, category, query]);

  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      <section className="min-h-[40vh] flex items-center border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 pt-36 pb-16 w-full">
          <h1 className="max-w-[22ch] text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em] mb-5">
            {copy.productsPage.h1a}{" "}
            <span className="text-[#F59E0B]">{copy.productsPage.h1b}</span>{" "}
            {copy.productsPage.h1c}
          </h1>
          <p className="max-w-[62ch] text-base leading-relaxed text-[#81C784]">
            {copy.productsPage.intro}
          </p>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label={copy.productsPage.filterAria}>
              {CATEGORY_ORDER.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#F59E0B] text-[#0A1A0F]"
                        : "border border-white/12 bg-white/5 text-[#81C784] hover:border-[#F59E0B]/40 hover:text-white"
                    }`}
                  >
                    {copy.productsPage.categories[cat]}
                  </button>
                );
              })}
            </div>

            <div className="w-full md:w-72">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={copy.productsPage.searchPlaceholder}
                placeholder={copy.productsPage.searchPlaceholder}
                className="w-full rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-sm text-[#E8F5E9] placeholder:text-[#7FA88C] focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          {filtered.length === 0 ? (
            <div className="glass-card text-center py-12">
              <p className="text-base text-[#81C784]">{copy.productsPage.emptyState}</p>
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setQuery("");
                }}
                className="btn-glass mt-4 text-sm"
              >
                {copy.productsPage.resetFilter}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => (
                <article
                  key={p.slug}
                  className="cq-card glass-card group !p-0 overflow-hidden flex flex-col"
                >
                  <Link href={`/products/${p.slug}`} className="relative h-56 overflow-hidden block">
                    <img
                      src={p.img}
                      alt={p.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0F2415] via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    {p.isBlueOcean && (
                      <span className="absolute top-3 left-3 rounded-full bg-[#F59E0B] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0A1A0F]">
                        {copy.productsPage.featuredBadge}
                      </span>
                    )}
                    <span className="absolute top-3 right-3 rounded-full bg-[#0A1A0F]/80 border border-[#F59E0B]/30 px-3 py-1 text-[12px] font-medium text-[#F59E0B] backdrop-blur">
                      {p.tag}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <Link href={`/products/${p.slug}`}>
                      <h2 className="text-lg font-semibold text-[#E8F5E9] mb-2 group-hover:text-[#F59E0B] transition-colors duration-200">
                        {p.name}
                      </h2>
                    </Link>
                    <p className="text-sm leading-relaxed text-[#81C784]">
                      {stripBodyLinks(p.desc)}
                    </p>
                    <dl className="cq-spec-grid mt-4">
                      {p.feat.map((f, i) => (
                        <div key={i} className="rounded-lg bg-white/5 px-3 py-2">
                          <dt className="text-[12px] text-[#7FA88C]">{f.l}</dt>
                          <dd className="text-[13px] font-bold tabular-nums text-[#E8F5E9]">
                            {f.v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-auto pt-5 flex gap-2.5">
                      <Link
                        href={`/products/${p.slug}`}
                        className="btn-glass flex-1 justify-center px-3 py-2.5 text-sm"
                      >
                        {copy.productsPage.detailsButton}
                      </Link>
                      <Link
                        href={`/contact?product=${p.slug}`}
                        className="btn-glass btn-primary flex-1 justify-center px-3 py-2.5 text-sm"
                      >
                        {copy.productsPage.quoteButton}
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="defer-section py-16 md:py-24 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="max-w-[26ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.02em] text-[#E8F5E9]">
            {copy.productsPage.specTable.h2}
          </h2>
          <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-[#81C784]">
            {copy.productsPage.specTable.intro}
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#0F2415]/60">
                  {copy.productsPage.specTable.cols.map((col, i) => (
                    <th key={i} className="px-4 py-3 font-semibold text-[#E8F5E9]">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.productsPage.specTable.rows.map((r, i) => (
                  <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                    <td className="px-4 py-3 font-medium text-[#F59E0B]">
                      {r.slug ? (
                        <Link href={`/products/${r.slug}`} className="hover:underline">
                          {r.product}
                        </Link>
                      ) : (
                        r.product
                      )}
                    </td>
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

export default function ProductsPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#0A1A0F]" />}>
      <ProductsCatalogInner />
    </Suspense>
  );
}
