"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import ApiProductCard, { type ApiProduct } from "./ApiProductCard";

export default function FeaturedApiProducts() {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  useEffect(() => { const base = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, ""); fetch(`${base}/api/products`).then((r) => r.ok ? r.json() : []).then((data: ApiProduct[]) => setProducts(data)).catch(() => {}); }, []);
  if (!products.length) return null;
  return <section className="bg-papier px-6 py-24 md:px-10"><div className="mx-auto max-w-[1500px]"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="kicker text-laiton-fonce">Boutique Jiphi Music</p><h2 className="display mt-3 text-5xl md:text-7xl">Nos instruments.</h2></div><Link href="/catalogue" className="rounded-full border border-ebene/20 px-5 py-3 text-sm">Toute la boutique</Link></div><div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-4">{products.map((p) => <ApiProductCard key={p.id} product={p} />)}</div></div></section>;
}
