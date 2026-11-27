"use client";
import Link from "next/link";
import { Plus } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { prix, type Produit } from "@/lib/data";
import { useSelection } from "@/lib/store";

export default function ProductCard({ p, sombre = false }: { p: Produit; sombre?: boolean }) {
  const ajouter = useSelection((s) => s.ajouter);
  return (
    <article className="group relative">
      <Link href={`/catalogue/${p.slug}`} className="block">
        <div className={`relative aspect-[4/5] overflow-hidden rounded-[22px] ${sombre ? "bg-ebene-2" : "bg-velin-2"}`}>
          <Photo k={p.images[0]} alt={`${p.marque} ${p.nom}`} w={800} h={1000} sizes="(min-width:1024px) 25vw, 50vw" className="transition-all duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105 group-hover:opacity-0" />
          <Photo k={p.images[1] ?? p.images[0]} alt="" w={800} h={1000} sizes="(min-width:1024px) 25vw, 50vw" className="absolute inset-0 scale-110 opacity-0 transition-all duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-100 group-hover:opacity-100" />
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {p.badge && <span className="kicker rounded-full bg-velin/90 px-2.5 py-1 !text-[0.55rem] text-ebene backdrop-blur">{p.badge}</span>}
            {p.stock !== "En boutique" && <span className="kicker rounded-full bg-ebene/70 px-2.5 py-1 !text-[0.55rem] text-velin backdrop-blur">{p.stock}</span>}
          </div>
          <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="flex items-center justify-between rounded-full bg-ebene/80 px-4 py-2.5 text-xs text-velin backdrop-blur">
              <span>{p.niveau}</span><span>Voir la fiche →</span>
            </span>
          </div>
        </div>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={`kicker !text-[0.6rem] ${sombre ? "text-laiton-clair" : "text-laiton-fonce"}`}>{p.marque} · {p.type}</p>
          <Link href={`/catalogue/${p.slug}`} className="mt-1 block font-serif text-2xl leading-tight">{p.nom}</Link>
          <p className="mt-1 text-sm">
            <span className="font-medium">{prix(p.prix)}</span>
            {p.ancienPrix && <span className="ml-2 opacity-50 line-through">{prix(p.ancienPrix)}</span>}
          </p>
        </div>
        <button
          onClick={() => ajouter(p.slug, p.options?.valeurs[0])}
          className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition hover:rotate-90 ${sombre ? "border-velin/20 hover:bg-laiton hover:text-ebene" : "border-ebene/15 hover:bg-ebene hover:text-velin"}`}
          aria-label={`Ajouter ${p.nom} à ma sélection`}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
