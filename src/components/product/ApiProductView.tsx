"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { Check, Loader2, MessageCircle } from "lucide-react";
import { useSelection } from "@/lib/store";
import { waLink } from "@/lib/site";
import ApiProductCard, { type ApiProduct, PriceDisplay } from "@/components/catalog/ApiProductCard";
import TikTokEmbed from "@/components/ui/TikTokEmbed";

const apiBase = () => (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

export default function ApiProductView({ slug, initialProduct, initialSimilar }: { slug: string; initialProduct: ApiProduct; initialSimilar: ApiProduct[] }) {
  const [product, setProduct] = useState(initialProduct);
  const [similar, setSimilar] = useState(initialSimilar);
  // The detail page is pre-rendered at build time, so photos added or changed in
  // the admin afterwards would look missing until the next deploy; fetch live data
  // once on mount so the page always reflects the current catalogue.
  const [refreshing, setRefreshing] = useState(true);
  const [i, setI] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [variant, setVariant] = useState(0);
  const [ajoute, setAjoute] = useState(false);
  const add = useSelection((s) => s.ajouter);

  useEffect(() => {
    const base = apiBase();
    if (!base) { setRefreshing(false); return; }
    let cancelled = false;
    Promise.all([
      fetch(`${base}/api/products/${slug}`).then((r) => (r.ok ? r.json() : null)),
      fetch(`${base}/api/categories`).then((r) => (r.ok ? r.json() : [])),
      fetch(`${base}/api/products`).then((r) => (r.ok ? r.json() : [])),
    ]).then(([raw, categories, all]: [Omit<ApiProduct, "category"> | null, { id?: string; _id?: string; title: string }[], Omit<ApiProduct, "category">[]]) => {
      if (cancelled || !raw) return;
      const nameOf = (id: string) => categories.find((c) => (c.id || c._id) === id)?.title || "Musique";
      setProduct({ ...raw, category: nameOf(raw.categoryId) });
      setSimilar(all.filter((p) => p.categoryId === raw.categoryId && p.slug !== raw.slug).slice(0, 4).map((p) => ({ ...p, category: nameOf(p.categoryId) })));
    }).catch(() => {}).finally(() => { if (!cancelled) setRefreshing(false); });
    return () => { cancelled = true; };
  }, [slug]);

  useEffect(() => { setI(0); setImageLoaded(false); }, [product]);

  const price = product.prices[variant] || product.prices[0];
  const effectiveAmount = price?.promoAmount ?? price?.amount;
  const images = product.imageUrls?.length ? product.imageUrls : [];

  const ajout = () => {
    if (!price || effectiveAmount == null || product.sold) return;
    add(`api-${product.id}`, price.label, 1, { id: product.id, titre: product.title, categorie: product.category, prix: effectiveAmount, prixLabel: price.label, imageUrl: images[0] });
    setAjoute(true);
    setTimeout(() => setAjoute(false), 1800);
  };

  return (
    <section className="bg-papier px-6 pb-24 pt-10 md:px-10">
      <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="mx-auto w-full max-w-[440px] lg:sticky lg:top-28 lg:max-w-[460px] lg:self-start">
          <div className="relative aspect-square overflow-hidden rounded-[28px] bg-velin-2">
            {refreshing ? (
              <div className="flex h-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-ebene/30" /></div>
            ) : images.length ? (
              <>
                {!imageLoaded && <div className="absolute inset-0 flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-ebene/30" /></div>}
                <AnimatePresence mode="wait">
                  <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                    <Image src={images[i]} alt={product.title} fill unoptimized sizes="(min-width:1024px) 35vw, 90vw" className="object-cover" onLoad={() => setImageLoaded(true)} />
                  </motion.div>
                </AnimatePresence>
              </>
            ) : (
              <div className="flex h-full items-center justify-center px-5 text-center font-serif text-3xl text-ebene/35">{product.title}</div>
            )}
            {images.length > 1 && <span className="kicker absolute bottom-5 right-5 rounded-full bg-ebene/60 px-3 py-1.5 !text-[0.6rem] text-velin backdrop-blur">{i + 1} / {images.length}</span>}
          </div>
          {images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {images.map((url, k) => (
                <button key={url} onClick={() => { setI(k); setImageLoaded(false); }} className={clsx("relative h-20 w-16 overflow-hidden rounded-2xl ring-2 ring-offset-2 ring-offset-papier transition", k === i ? "ring-laiton" : "opacity-60 ring-transparent hover:opacity-100")} aria-label={`Photo ${k + 1}`}>
                  <Image src={url} alt="" fill unoptimized sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <nav className="kicker flex flex-wrap gap-2 text-ebene/50">
            <Link href="/catalogue" className="hover:text-ebene">Catalogue</Link>/
            <span className="text-laiton-fonce">{product.category}</span>
          </nav>
          <h1 className="display mt-6 text-5xl md:text-7xl">{product.title}</h1>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {product.sold && <span className="kicker rounded-full bg-ebene px-4 py-2 !text-[0.65rem] text-velin">Vendu</span>}
            <PriceDisplay price={price} className="display text-5xl" />
          </div>

          {product.prices.length > 1 && (
            <div className="mt-8">
              <p className="kicker mb-3 text-ebene/50">Choisir une option</p>
              <div className="flex flex-wrap gap-2">
                {product.prices.map((p, idx) => (
                  <button key={`${p.label}-${idx}`} onClick={() => setVariant(idx)} className={clsx("min-w-14 rounded-full border px-4 py-2 text-sm transition", variant === idx ? "border-ebene bg-ebene text-velin" : "border-ebene/20 hover:border-ebene")}>
                    {p.label} · {(p.promoAmount ?? p.amount).toLocaleString("fr-FR")} F{p.promoAmount != null && <span className="ml-1 text-ebene/40 line-through">{p.amount.toLocaleString("fr-FR")}</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button onClick={ajout} disabled={product.sold} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ebene px-6 py-4 text-sm text-velin transition hover:bg-palissandre disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-ebene">
              <AnimatePresence mode="wait" initial={false}>
                {product.sold ? (
                  <motion.span key="sold">Produit vendu</motion.span>
                ) : ajoute ? (
                  <motion.span key="ok" className="flex items-center gap-2" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}><Check className="h-4 w-4 text-laiton" /> Ajouté à ma sélection</motion.span>
                ) : (
                  <motion.span key="add" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>Ajouter à ma sélection</motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
          {!product.sold && <div className="mt-3">
            <a href={waLink(`Bonjour Jiphi Music, je suis intéressé(e) par : ${product.title}${price ? ` (${price.label})` : ""} — ${(effectiveAmount ?? 0).toLocaleString("fr-FR")} FCFA. Est-il disponible ?`)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-ebene/20 py-3.5 text-sm transition hover:border-ebene">
              <MessageCircle className="h-4 w-4" /> Commander sur WhatsApp
            </a>
          </div>}

          <p className="mt-10 text-lg leading-relaxed text-ebene/80">{product.description}</p>

          {!!product.tiktokLinks?.length && (
            <div className="mt-10">
              <p className="kicker text-laiton-fonce">Sur TikTok</p>
              <div className="mt-4 flex flex-wrap gap-4">
                {product.tiktokLinks.map((url) => <TikTokEmbed key={url} url={url} className="aspect-[9/16] w-full max-w-[280px] rounded-[20px]" />)}
              </div>
            </div>
          )}
        </div>
      </div>

      {similar.length > 0 && (
        <div className="mx-auto mt-24 max-w-[1500px]">
          <p className="kicker text-laiton-fonce">Dans la même catégorie</p>
          <h2 className="display mt-4 text-5xl md:text-7xl">Vous aimerez <em className="text-laiton-fonce">aussi.</em></h2>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
            {similar.map((p) => <ApiProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </section>
  );
}
