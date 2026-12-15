"use client";
import { useEffect, useMemo, useState } from "react";
import ApiProductCard, { type ApiProduct } from "./ApiProductCard";

type Category = { _id?: string; id?: string; title: string };
export default function ApiCatalogue() {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const base = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");
    Promise.all([fetch(`${base}/api/products`).then((r) => { if (!r.ok) throw new Error(); return r.json(); }), fetch(`${base}/api/categories`).then((r) => { if (!r.ok) throw new Error(); return r.json(); })])
      .then(([p, c]) => { const names = new Map<string, string>(c.map((item: Category) => [String(item.id || item._id), item.title])); setCategories(c); setProducts(p.map((item: ApiProduct) => ({ ...item, slug: item.slug || item.id, category: names.get(item.categoryId) || "Musique" }))); })
      .catch(() => setError("La boutique est momentanément indisponible. Réessayez ou contactez-nous sur WhatsApp."))
      .finally(() => setLoading(false));
  }, []);
  const items = useMemo(() => products.filter((p) => (!category || p.categoryId === category) && (!search || `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(search.trim().toLowerCase()))), [products, category, search]);
  return <section className="bg-papier px-5 py-12 md:px-10"><div className="mx-auto max-w-[1500px]"><div className="sticky top-20 z-20 mb-10 flex flex-wrap gap-3 rounded-full border border-ebene/10 bg-papier/90 p-2 backdrop-blur"><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher un instrument…" className="min-w-0 flex-1 rounded-full bg-velin px-4 py-3 text-sm outline-none" /><select value={category} onChange={(e) => setCategory(e.target.value)} className="max-w-[45%] rounded-full bg-velin px-4 py-3 text-sm"><option value="">Toutes les catégories</option>{categories.map((c) => <option key={c.id || c._id} value={c.id || c._id}>{c.title}</option>)}</select></div>{loading ? <p className="py-20 text-center text-sm text-ebene/55">Chargement de la boutique…</p> : error ? <p className="mx-auto max-w-xl rounded-2xl bg-red-50 p-6 text-center text-sm">{error}</p> : items.length ? <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">{items.map((product) => <ApiProductCard key={product.id} product={product} />)}</div> : <p className="py-20 text-center text-sm text-ebene/55">Aucun article disponible pour le moment.</p>}</div></section>;
}
