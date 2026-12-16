import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ApiProductView from "@/components/product/ApiProductView";
import type { ApiProduct } from "@/components/catalog/ApiProductCard";
import { safeJsonLd } from "@/lib/jsonld";

const apiBase = () => (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

type RawProduct = Omit<ApiProduct, "category">;
type RawCategory = { id?: string; _id?: string; title: string };

async function fetchProducts(): Promise<RawProduct[]> {
  const base = apiBase();
  if (!base) return [];
  try {
    const r = await fetch(`${base}/api/products`);
    if (!r.ok) return [];
    return await r.json();
  } catch {
    return [];
  }
}

async function fetchCategories(): Promise<RawCategory[]> {
  const base = apiBase();
  if (!base) return [];
  try {
    const r = await fetch(`${base}/api/categories`);
    if (!r.ok) return [];
    return await r.json();
  } catch {
    return [];
  }
}

export async function generateStaticParams() {
  const products = await fetchProducts();
  // output:"export" requires at least one path per dynamic route; fall back to a
  // single not-found placeholder when the API has no products at build time.
  if (!products.length) return [{ slug: "_aucun-produit" }];
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const products = await fetchProducts();
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description.slice(0, 160),
    openGraph: { title: p.title, description: p.description.slice(0, 160), images: p.imageUrls?.[0] ? [p.imageUrls[0]] : undefined },
    twitter: { card: "summary_large_image", images: p.imageUrls?.[0] ? [p.imageUrls[0]] : undefined },
    alternates: { canonical: `/catalogue/produit/${p.slug}/` },
  };
}

export default async function ApiProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()]);
  const raw = products.find((x) => x.slug === slug);
  if (!raw) notFound();
  const categoryName = (id: string) => categories.find((c) => (c.id || c._id) === id)?.title || "Musique";
  const product: ApiProduct = { ...raw, category: categoryName(raw.categoryId) };
  const similar: ApiProduct[] = products
    .filter((x) => x.categoryId === raw.categoryId && x.slug !== raw.slug)
    .slice(0, 4)
    .map((x) => ({ ...x, category: categoryName(x.categoryId) }));

  const base = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.imageUrls,
    category: product.category,
    url: base ? `${base}/catalogue/produit/${product.slug}/` : undefined,
    offers: product.prices.map((price) => ({
      "@type": "Offer",
      name: price.label,
      price: price.amount,
      priceCurrency: "XOF",
      availability: "https://schema.org/InStock",
      url: base ? `${base}/catalogue/produit/${product.slug}/` : undefined,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <div className="h-24 bg-ebene md:h-28" />
      <ApiProductView slug={product.slug} initialProduct={product} initialSimilar={similar} />
    </>
  );
}
