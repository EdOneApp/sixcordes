"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import ApiProductView from "@/components/product/ApiProductView";
import type { ApiProduct } from "@/components/catalog/ApiProductCard";

const apiBase = () => (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");
const PRODUCT_PATH_RE = /^\/catalogue\/produit\/([^/]+)\/?$/;

type RawProduct = Omit<ApiProduct, "category">;
type RawCategory = { id?: string; _id?: string; title: string };

export default function NotFound() {
  const [status, setStatus] = useState<"checking" | "found" | "missing">("checking");
  const [data, setData] = useState<{ slug: string; product: ApiProduct; similar: ApiProduct[] } | null>(null);

  useEffect(() => {
    const base = apiBase();
    const slug = window.location.pathname.match(PRODUCT_PATH_RE)?.[1];
    // A product created in the admin after the last deploy has no static page yet
    // (output: "export" only pre-renders the slugs known at build time); fetch it
    // live here instead of showing a false 404 until the next rebuild catches up.
    if (!base || !slug) { setStatus("missing"); return; }
    let cancelled = false;
    Promise.all([
      fetch(`${base}/api/products/${slug}`).then((r) => (r.ok ? r.json() : null)),
      fetch(`${base}/api/categories`).then((r) => (r.ok ? r.json() : [])),
      fetch(`${base}/api/products`).then((r) => (r.ok ? r.json() : [])),
    ])
      .then(([raw, categories, all]: [RawProduct | null, RawCategory[], RawProduct[]]) => {
        if (cancelled) return;
        if (!raw) { setStatus("missing"); return; }
        const nameOf = (id: string) => categories.find((c) => (c.id || c._id) === id)?.title || "Musique";
        const product: ApiProduct = { ...raw, category: nameOf(raw.categoryId) };
        const similar = all.filter((p) => p.categoryId === raw.categoryId && p.slug !== raw.slug).slice(0, 4).map((p) => ({ ...p, category: nameOf(p.categoryId) }));
        setData({ slug, product, similar });
        setStatus("found");
      })
      .catch(() => { if (!cancelled) setStatus("missing"); });
    return () => { cancelled = true; };
  }, []);

  if (status === "checking") {
    return (
      <section className="flex min-h-[100svh] items-center justify-center bg-ebene">
        <Loader2 className="h-8 w-8 animate-spin text-velin/40" />
      </section>
    );
  }

  if (status === "found" && data) {
    return (
      <>
        <div className="h-24 bg-ebene md:h-28" />
        <ApiProductView slug={data.slug} initialProduct={data.product} initialSimilar={data.similar} />
      </>
    );
  }

  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center bg-ebene px-6 text-center text-velin">
      <p className="kicker text-laiton">Erreur 404</p>
      <h1 className="display mt-6 text-7xl md:text-9xl">Fausse <em className="text-laiton">note.</em></h1>
      <svg viewBox="0 0 600 40" className="mt-10 w-[min(600px,90vw)]" aria-hidden>
        {Array.from({ length: 6 }).map((_, i) => (
          <path key={i} d={i === 3 ? "M0 20 Q150 2 300 20 T600 20" : "M0 20 L600 20"} transform={`translate(0 ${i * 4 - 10})`} stroke="currentColor" strokeOpacity={i === 3 ? 1 : 0.3} className={i === 3 ? "text-laiton" : ""} fill="none" strokeWidth={1} />
        ))}
      </svg>
      <p className="mt-8 max-w-md text-velin/60">Cette page s&apos;est désaccordée. Revenons à la tonique.</p>
      <Link href="/" className="mt-10 rounded-full bg-velin px-6 py-3 text-sm text-ebene">Retour à l&apos;accueil</Link>
    </section>
  );
}
