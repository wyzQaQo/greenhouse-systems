import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { SITE_URL } from "@/data/seo";
import { companyInfo } from "@/data/navigation";
import {
  productSlugs,
  findProductBySlug,
  resolveLocalizedProducts,
} from "@/data/products";
import { baseMetadata } from "@/lib/i18n-meta";
import { getCopyForLocale } from "@/lib/site-copy";
import {
  buildProductSchema,
  buildBreadcrumbSchema,
  renderJSONLD,
} from "@/lib/seo-schema";

/**
 * Render a localized paragraph string that may carry editorial internal links
 * written as literal `<Link href="/products/<slug>">anchor text</Link>` tags.
 * Tags are split into alternating text and <Link> segments so the href stays
 * locale-prefixed through next-intl's Link while the surrounding copy is plain.
 */
function renderBodyText(text: string) {
  const parts = text.split(/(<Link href="\/products\/[^"]+">[^<]*<\/Link>)/);
  const out: Array<string | ReactNode> = [];
  let key = 0;
  for (const part of parts) {
    if (!part) continue;
    const m = part.match(/^<Link href="\/products\/([^"]+)">([^<]*)<\/Link>$/);
    if (m) {
      out.push(
        <Link
          key={`body-link-${key++}`}
          href={`/products/${m[1]}`}
          className="text-[#F59E0B] underline underline-offset-2 hover:text-[#FFB347]"
        >
          {m[2]}
        </Link>
      );
    } else {
      out.push(part);
    }
  }
  return out;
}

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  const params: Array<{ locale: string; slug: string }> = [];
  for (const locale of routing.locales) {
    for (const slug of productSlugs) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = hasLocale(routing.locales, raw) ? (raw as Locale) : null;
  if (!locale) notFound();

  const copy = await getCopyForLocale(locale);
  const product = findProductBySlug(copy, slug);
  if (!product) notFound();

  return baseMetadata(locale, `/products/${slug}`, {
    title: product.seoTitle,
    description: product.seoDescription,
    keywords: copy.seo.keywords,
    ogTitle: product.seoTitle,
    ogDescription: product.seoDescription,
    ogImage: product.img,
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  const locale = hasLocale(routing.locales, raw) ? (raw as Locale) : null;
  if (!locale) notFound();

  const [copy, messages] = await Promise.all([
    getCopyForLocale(locale),
    getMessages(),
  ]);
  const product = findProductBySlug(copy, slug);
  if (!product) notFound();

  const allProducts = resolveLocalizedProducts(copy);
  const related = allProducts
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  const navMsgs = (messages as { nav?: { home?: string; products?: string } }).nav;
  const homeLabel = navMsgs?.home ?? copy.seo.titles.home;
  const productsLabel = navMsgs?.products ?? copy.seo.titles.products;

  const productSchema = buildProductSchema({
    name: product.name,
    description: product.desc,
    image: `${SITE_URL}${product.img}`,
    url: `${SITE_URL}/${locale}/products/${product.slug}`,
    sku: product.slug.toUpperCase(),
    category: copy.productsPage.categories[product.category],
    brand: { name: companyInfo.name },
    manufacturer: { name: companyInfo.name },
    offers: {
      type: "Offer",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  });

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: homeLabel, url: `${SITE_URL}/${locale}` },
    { name: productsLabel, url: `${SITE_URL}/${locale}/products` },
    { name: product.name, url: `${SITE_URL}/${locale}/products/${product.slug}` },
  ]);

  const d = copy.productDetail;

  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderJSONLD(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderJSONLD(breadcrumbSchema) }}
      />

      <section className="border-b border-white/5 pt-32 pb-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[#7FA88C]">
            <Link href="/" className="hover:text-[#F59E0B] transition-colors">
              {homeLabel}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/products" className="hover:text-[#F59E0B] transition-colors">
              {productsLabel}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#E8F5E9]">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <div className="glass-panel overflow-hidden">
                <img
                  src={product.img}
                  alt={product.imageAlt}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-[340px] sm:h-[440px] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                {product.isBlueOcean && (
                  <span className="rounded-full bg-[#F59E0B] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0A1A0F]">
                    {copy.productsPage.featuredBadge}
                  </span>
                )}
                <span className="rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-3 py-1 text-xs font-medium text-[#F59E0B]">
                  {product.tag}
                </span>
              </div>

              <h1 className="text-[clamp(1.85rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#E8F5E9]">
                {product.name}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-[#81C784]">
                {renderBodyText(product.desc)}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-3">
                {product.feat.map((f, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-white/10 bg-[#0F2415]/60 px-4 py-3"
                  >
                    <dt className="text-xs text-[#7FA88C]">{f.l}</dt>
                    <dd className="mt-0.5 text-sm font-bold tabular-nums text-[#E8F5E9]">
                      {f.v}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/contact?product=${product.slug}`}
                  className="btn-glass btn-primary"
                >
                  {d.requestQuote}
                </Link>
                <a
                  href={`${companyInfo.whatsappUrl}?text=${encodeURIComponent(`Inquiry: ${product.name} (100shade.com)`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  {d.whatsappEngineer} · {companyInfo.whatsapp}
                </a>
                <a
                  href={`${companyInfo.emailHref}?subject=${encodeURIComponent(`Specification Request: ${product.name}`)}`}
                  className="btn-glass"
                >
                  {companyInfo.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="defer-section py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold text-[#E8F5E9] mb-6">
              {d.specsHeading}
            </h2>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-left text-sm">
                <tbody>
                  {product.specs.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-white/5 last:border-0 odd:bg-[#0F2415]/40"
                    >
                      <th className="w-2/5 px-5 py-3.5 font-medium text-[#7FA88C]">
                        {row.l}
                      </th>
                      <td className="px-5 py-3.5 font-semibold text-[#E8F5E9]">
                        {row.v}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card">
              <h2 className="text-xl font-semibold text-[#E8F5E9] mb-4">
                {d.applicationsHeading}
              </h2>
              <ul className="space-y-2.5">
                {product.applications.map((app, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#81C784]">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]"
                      aria-hidden="true"
                    />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <details className="glass-card cursor-pointer group" open>
              <summary className="list-none flex items-center justify-between text-base font-semibold text-[#E8F5E9] group-hover:text-[#F59E0B] transition-colors">
                <span>{d.integrationHeading}</span>
                <span className="details-chevron text-[#F59E0B] text-lg transition-transform duration-200" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 pt-3 border-t border-white/10 text-sm leading-relaxed text-[#81C784]">
                {renderBodyText(product.integrationNotes)}
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="defer-section py-16 border-t border-white/5 bg-[#0F2415]/35">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl font-semibold text-[#E8F5E9]">
              {d.relatedHeading}
            </h2>
            <Link href="/products" className="text-sm font-semibold text-[#F59E0B] hover:underline">
              {d.backToCatalog} &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="cq-card glass-card !p-0 overflow-hidden flex flex-col group"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-xs font-medium text-[#F59E0B]">{item.tag}</span>
                  <h3 className="mt-1 text-base font-semibold text-[#E8F5E9] group-hover:text-[#F59E0B] transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#81C784]">
                    {item.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
