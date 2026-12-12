import type { MetadataRoute } from "next";
import { navLinks } from "@/data/navigation";

const BASE_URL = "https://100shade.com";

const LOCALES = ["en", "de", "fr", "es", "ru", "ar", "ja", "ko"];

const CORE: Array<{ path: string; priority: number; frequency: "weekly" | "monthly" | "yearly" }> = [
  { path: "", priority: 1.0, frequency: "weekly" },
  { path: "/products", priority: 0.9, frequency: "weekly" },
  { path: "/about", priority: 0.6, frequency: "monthly" },
  { path: "/contact", priority: 0.7, frequency: "monthly" },
  { path: "/privacy", priority: 0.3, frequency: "yearly" },
  { path: "/terms", priority: 0.3, frequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const navPaths = navLinks.map((l) => l.href.split("#")[0]).filter(Boolean);
  const paths = Array.from(
    new Set([...CORE.map((r) => r.path), ...navPaths].map((p) => (p === "/" ? "/" : p.replace(/\/$/, ""))))
  );

  const priorityFor = (path: string) =>
    CORE.find((r) => (r.path === "" ? "/" : r.path) === path)?.priority ?? 0.5;

  const entries: MetadataRoute.Sitemap = [];
  // Real per-locale translations are live, so publish every localized URL again.
  for (const locale of LOCALES) {
    for (const path of paths) {
      entries.push({
        url: `${BASE_URL}/${locale}${path === "/" ? "" : path}`,
        lastModified: new Date(),
        changeFrequency: path === "/" ? "weekly" : "monthly",
        priority: priorityFor(path),
      });
    }
  }
  return entries;
}
