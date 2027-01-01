import type { SiteCopy } from "@/lib/site-copy";

export type ProductCategory = "blackout" | "energy-screen" | "rack-drive" | "motors" | "controls";

export interface ProductMediaMeta {
  slug: string;
  category: ProductCategory;
  img: string;
  isBlueOcean?: boolean;
}

/**
 * Canonical ordered product catalog metadata.
 * Order matches `productsPage.products` in every locale JSON (index 0..8).
 * Indices 0..2 are the dedicated commercial Venlo & photoperiod blue-ocean SKUs.
 */
export const productCatalogMeta: ProductMediaMeta[] = [
  {
    slug: "photoperiod-blackout-screen-999",
    category: "blackout",
    img: "/images/products/sku-blackout-screen-999.webp",
    isBlueOcean: true,
  },
  {
    slug: "aluminized-energy-climate-screen",
    category: "energy-screen",
    img: "/images/products/sku-aluminized-energy-screen.webp",
    isBlueOcean: true,
  },
  {
    slug: "rack-pinion-drive-gearmotor-600nm",
    category: "rack-drive",
    img: "/images/products/sku-rack-pinion-gearmotor-600nm.webp",
    isBlueOcean: true,
  },
  {
    slug: "blackout-screen-motor-24v",
    category: "motors",
    img: "/images/products/sku-24v-blackout-motor.webp",
  },
  {
    slug: "three-phase-gear-motor-200nm",
    category: "rack-drive",
    img: "/images/products/sku-3phase-gear-motor.webp",
  },
  {
    slug: "rollup-sidewall-motor-120nm",
    category: "motors",
    img: "/images/products/sku-rollup-sidewall-motor.webp",
  },
  {
    slug: "heavy-duty-blackout-fabric",
    category: "blackout",
    img: "/images/products/sku-blackout-fabric-roll.webp",
  },
  {
    slug: "multi-zone-climate-controller",
    category: "controls",
    img: "/images/products/sku-climate-controller.webp",
  },
  {
    slug: "galvanized-rack-pinion-assembly",
    category: "rack-drive",
    img: "/images/products/sku-rack-pinion-assembly.webp",
  },
];

export const productSlugs: string[] = productCatalogMeta.map((p) => p.slug);

export const productImages: string[] = productCatalogMeta.map((p) => p.img);

export type LocalizedProductItem = SiteCopy["productsPage"]["products"][number];

export interface ResolvedProduct extends LocalizedProductItem {
  slug: string;
  category: ProductCategory;
  img: string;
  isBlueOcean?: boolean;
}

export function resolveLocalizedProducts(copy: SiteCopy): ResolvedProduct[] {
  return productCatalogMeta.map((meta, idx) => {
    const localized = copy.productsPage.products[idx];
    return {
      ...localized,
      slug: meta.slug,
      category: meta.category,
      img: meta.img,
      isBlueOcean: meta.isBlueOcean,
    };
  });
}

export function findProductBySlug(copy: SiteCopy, slug: string): ResolvedProduct | undefined {
  const idx = productCatalogMeta.findIndex((m) => m.slug === slug);
  if (idx === -1) return undefined;
  const meta = productCatalogMeta[idx];
  const localized = copy.productsPage.products[idx];
  if (!localized) return undefined;
  return {
    ...localized,
    slug: meta.slug,
    category: meta.category,
    img: meta.img,
    isBlueOcean: meta.isBlueOcean,
  };
}
