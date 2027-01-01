// ============================================================
// Shared JSON-LD Schema Utilities for B2B Industrial Websites
// ============================================================

export interface OrganizationSchema {
  name: string;
  url: string;
  logo?: string;
  description: string;
  telephone: string;
  email: string;
  address: {
    streetAddress?: string;
    addressLocality: string;
    addressRegion: string;
    postalCode?: string;
    addressCountry: string;
  };
  sameAs?: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ProductSchemaItem {
  name: string;
  description: string;
  image: string;
  url?: string;
  sku?: string;
  category: string;
  brand: { name: string };
  manufacturer: { name: string };
  offers?: {
    type: "Offer";
    availability: "https://schema.org/InStock";
    itemCondition: "https://schema.org/NewCondition";
  };
}

export function buildOrganizationSchema(org: OrganizationSchema) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: org.name,
    url: org.url,
    ...(org.logo ? { logo: org.logo } : {}),
    description: org.description,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: org.telephone,
      contactType: "sales",
      email: org.email,
      availableLanguage: ["English", "German", "Dutch", "Spanish", "French"],
    },
    address: {
      "@type": "PostalAddress",
      ...org.address,
    },
    ...(org.sameAs ? { sameAs: org.sameAs } : {}),
  };
}

export function buildWebSiteSchema(url: string, name: string, searchUrlTemplate: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url,
    name,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: searchUrlTemplate,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildProductSchema(product: ProductSchemaItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    ...(product.url ? { url: product.url } : {}),
    ...(product.sku ? { sku: product.sku } : {}),
    category: product.category,
    brand: { "@type": "Brand", name: product.brand.name },
    manufacturer: { "@type": "Organization", name: product.manufacturer.name },
    ...(product.offers
      ? {
          offers: {
            "@type": product.offers.type,
            availability: product.offers.availability,
            itemCondition: product.offers.itemCondition,
          },
        }
      : {}),
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function renderJSONLD(schema: Record<string, unknown>) {
  return JSON.stringify(schema, null, 2);
}
