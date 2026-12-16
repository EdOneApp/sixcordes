import type { MetadataRoute } from "next";
import { FAMILLES, PRODUITS } from "@/lib/data";

export const dynamic = "force-static";

const apiBase = () => (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

async function apiProductSlugs(): Promise<string[]> {
  const base = apiBase();
  if (!base) return [];
  try {
    const r = await fetch(`${base}/api/products`);
    if (!r.ok) return [];
    const list: { slug: string }[] = await r.json();
    return list.map((p) => p.slug);
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://jiphi.markets").replace(/\/$/, "");
  const now = new Date();
  const usesApiCatalogue = Boolean(apiBase());

  const staticRoutes = ["/", "/catalogue/", "/prestations/", "/formations/", "/galerie/", "/contact/", "/suivi/", "/commande/", "/credits/", "/marque/"];
  const familleRoutes = FAMILLES.map((f) => `/univers/${f.slug}/`);
  // Demo catalogue entries are placeholder data; keep them out of search results once the real API catalogue is live.
  const demoProductRoutes = usesApiCatalogue ? [] : PRODUITS.map((p) => `/catalogue/${p.slug}/`);
  const apiSlugs = await apiProductSlugs();
  const apiProductRoutes = apiSlugs.map((slug) => `/catalogue/produit/${slug}/`);

  const routes = [...staticRoutes, ...familleRoutes, ...demoProductRoutes, ...apiProductRoutes];
  return routes.map((path) => ({ url: `${base}${path}`, lastModified: now }));
}
