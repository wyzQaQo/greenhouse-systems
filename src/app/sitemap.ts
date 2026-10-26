import type { MetadataRoute } from "next";
import { navLinks } from "@/data/navigation";

/**
 * Routes come from the same navigation module the header renders, so there is a
 * single source of truth and no hand-written URL list that can rot into 404s.
 * The product catalog has no per-product route yet (all products render in
 * /products), so no product URLs are emitted here.
 */
const BASE_URL = "https://100shade.com";
const LAST_MODIFIED = new Date();

const ROUTES: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
  { path: "", priority: 1.0, changeFrequency: "weekly" },
  { path: "/products", priority: 0.9, changeFrequency: "weekly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Routes are derived so they stay in sync with what the UI actually renders.
  const navPaths = navLinks.map((l) => l.href.split("#")[0]).filter(Boolean);

  const paths = Array.from(new Set([...ROUTES.map((r) => r.path), ...navPaths]))
    .map((p) => (p === "/" ? "/" : p.replace(/\/$/, "")));

  const priorityFor = (path: string) =>
    ROUTES.find((r) => (r.path === "" ? "/" : r.path) === path)?.priority ?? 0.5;

  return paths.map((path) => ({
    url: `${BASE_URL}${path === "/" ? "" : path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: priorityFor(path),
  }));
}
