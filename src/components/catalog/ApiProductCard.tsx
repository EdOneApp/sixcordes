"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { useSelection } from "@/lib/store";

export type ApiProduct = { id: string; slug: string; title: string; description: string; categoryId: string; category: string; prices: { label: string; amount: number }[]; imageUrls: string[]; featured?: boolean };

export function mediaUrl(url?: string) {
  return url || "";
}

export default function ApiProductCard({ product }: { product: ApiProduct }) {
  const add = useSelection((s) => s.ajouter);
  const [variant, setVariant] = useState(0);
  const price = product.prices[variant] || product.prices[0];
  const image = mediaUrl(product.imageUrls?.[0]);
  const href = `/catalogue/produit/${product.slug}/`;
  return <article className="group min-w-0">
    <Link href={href} className="relative block aspect-[4/5] overflow-hidden rounded-[22px] bg-velin-2">
      {image ? <Image src={image} alt={product.title} fill unoptimized sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center px-5 text-center font-serif text-3xl text-ebene/35">{product.title}</div>}
      <span className="kicker absolute left-3 top-3 rounded-full bg-papier/90 px-3 py-1.5 !text-[0.55rem] text-ebene">{product.category}</span>
    </Link>
    <div className="mt-4 flex items-start justify-between gap-2"><div className="min-w-0"><Link href={href}><h3 className="font-serif text-2xl leading-tight transition hover:text-laiton-fonce">{product.title}</h3></Link><p className="mt-1 line-clamp-2 text-sm text-ebene/55">{product.description}</p></div></div>
    <div className="mt-3 flex min-w-0 items-center justify-between gap-2">{product.prices.length > 1 ? <select aria-label={`Option pour ${product.title}`} value={variant} onChange={(e) => setVariant(Number(e.target.value))} className="min-w-0 max-w-[60%] rounded-full bg-velin px-3 py-2 text-xs">{product.prices.map((p, i) => <option key={`${p.label}-${i}`} value={i}>{p.label} · {p.amount.toLocaleString("fr-FR")} F</option>)}</select> : <span className="text-sm font-medium">{price?.amount.toLocaleString("fr-FR")} FCFA</span>}<button onClick={() => price && add(`api-${product.id}`, price.label, 1, { id: product.id, titre: product.title, categorie: product.category, prix: price.amount, prixLabel: price.label, imageUrl: image })} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ebene/15 transition hover:rotate-90 hover:bg-ebene hover:text-velin" aria-label={`Ajouter ${product.title} au panier`}><Plus className="h-4 w-4" /></button></div>
  </article>;
}
