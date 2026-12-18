"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { useSelection } from "@/lib/store";

export type ApiProductPrice = { label: string; amount: number; promoAmount?: number };
export type ApiProduct = { id: string; slug: string; title: string; description: string; categoryId: string; category: string; prices: ApiProductPrice[]; imageUrls: string[]; tiktokLinks?: string[]; featured?: boolean; sold?: boolean };

export function mediaUrl(url?: string) {
  return url || "";
}

export function PromoBadge() {
  return <span className="promo-badge kicker rounded-full bg-red-600 px-3 py-1.5 !text-[0.55rem] text-white">Promo</span>;
}

export function PriceDisplay({ price, className = "" }: { price?: ApiProductPrice; className?: string }) {
  if (!price) return null;
  if (price.promoAmount != null) return <span className={`flex flex-wrap items-center gap-2 ${className}`}><span className="text-ebene/40 line-through">{price.amount.toLocaleString("fr-FR")} F</span><span className="font-semibold text-red-600">{price.promoAmount.toLocaleString("fr-FR")} FCFA</span><PromoBadge /></span>;
  return <span className={className}>{price.amount.toLocaleString("fr-FR")} FCFA</span>;
}

export default function ApiProductCard({ product }: { product: ApiProduct }) {
  const add = useSelection((s) => s.ajouter);
  const [variant, setVariant] = useState(0);
  const price = product.prices[variant] || product.prices[0];
  const effectiveAmount = price?.promoAmount ?? price?.amount;
  const image = mediaUrl(product.imageUrls?.[0]);
  const href = `/catalogue/produit/${product.slug}/`;
  return <article className="group min-w-0">
    <Link href={href} className="relative block aspect-[4/5] overflow-hidden rounded-[22px] bg-velin-2">
      {image ? <Image src={image} alt={product.title} fill unoptimized sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center px-5 text-center font-serif text-3xl text-ebene/35">{product.title}</div>}
      <span className="kicker absolute left-3 top-3 rounded-full bg-papier/90 px-3 py-1.5 !text-[0.55rem] text-ebene">{product.category}</span>
      {product.sold && <span className="kicker absolute right-3 top-3 rounded-full bg-ebene/90 px-3 py-1.5 !text-[0.55rem] text-velin">Vendu</span>}
      {!product.sold && price?.promoAmount != null && <span className="absolute right-3 top-3"><PromoBadge /></span>}
    </Link>
    <div className="mt-4 flex items-start justify-between gap-2"><div className="min-w-0"><Link href={href}><h3 className="font-serif text-2xl leading-tight transition hover:text-laiton-fonce">{product.title}</h3></Link><p className="mt-1 line-clamp-2 text-sm text-ebene/55">{product.description}</p></div></div>
    <div className="mt-3 flex min-w-0 items-center justify-between gap-2">
      {product.prices.length > 1 ? <select aria-label={`Option pour ${product.title}`} value={variant} onChange={(e) => setVariant(Number(e.target.value))} className="min-w-0 max-w-[60%] rounded-full bg-velin px-3 py-2 text-xs">{product.prices.map((p, i) => <option key={`${p.label}-${i}`} value={i}>{p.label} · {(p.promoAmount ?? p.amount).toLocaleString("fr-FR")} F{p.promoAmount != null ? " (promo)" : ""}</option>)}</select> : <PriceDisplay price={price} className="text-sm font-medium" />}
      <button disabled={product.sold} onClick={() => price && effectiveAmount != null && add(`api-${product.id}`, price.label, 1, { id: product.id, titre: product.title, categorie: product.category, prix: effectiveAmount, prixLabel: price.label, imageUrl: image })} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ebene/15 transition hover:rotate-90 hover:bg-ebene hover:text-velin disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:rotate-0 disabled:hover:bg-transparent" aria-label={product.sold ? `${product.title} vendu` : `Ajouter ${product.title} au panier`}><Plus className="h-4 w-4" /></button>
    </div>
  </article>;
}
