"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Trash2, X } from "lucide-react";
import Photo from "@/components/ui/Photo";
import Image from "next/image";
import { getProduit, prix } from "@/lib/data";
import { useSelection } from "@/lib/store";
import { SITE, waLink } from "@/lib/site";

export default function SelectionDrawer() {
  const { lignes, ouvert, setOuvert, retirer, changerQte, vider } = useSelection();
  const [monte, setMonte] = useState(false);
  useEffect(() => setMonte(true), []);
  const items = lignes.map((l) => ({ ...l, p: l.produitApi ? undefined : getProduit(l.slug), api: l.produitApi })).filter((l) => l.p || l.api);
  const total = items.reduce((a, l) => a + (l.p?.prix || l.api?.prix || 0) * l.qte, 0);
  const message =
    "Bonjour Jiphi Music ! Je souhaite commander les articles suivants :\n\n" +
    items.map((l) => `• ${l.qte} × ${l.api?.titre || `${l.p!.marque} ${l.p!.nom}`}${l.option ? ` (${l.option})` : ""} — ${prix((l.p?.prix || l.api?.prix || 0) * l.qte)}`).join("\n") +
    `\n\nTotal indicatif : ${prix(total)}\nPaiement : à la livraison / au retrait.\nMerci !`;

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOuvert(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [setOuvert]);

  if (!monte) return null;
  return (
    <AnimatePresence>
      {ouvert && (
        <>
          <motion.div className="fixed inset-0 z-[70] bg-ebene/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOuvert(false)} />
          <motion.aside
            className="fixed inset-y-0 right-0 z-[71] flex w-full max-w-md flex-col bg-papier text-ebene shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between border-b border-ebene/10 p-6">
              <div>
                <p className="kicker text-laiton-fonce">Demande de devis</p>
                <p className="display text-3xl">Ma sélection</p>
              </div>
              <button onClick={() => setOuvert(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-ebene/15" aria-label="Fermer"><X className="h-4 w-4" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <div className="six-cordes mx-auto w-40 text-laiton-fonce" />
                  <p className="display mt-6 text-3xl">Silence…</p>
                  <p className="mt-2 text-sm text-ebene/60">Ajoutez des articles pour préparer votre commande.</p>
                  <Link href="/catalogue" onClick={() => setOuvert(false)} className="mt-6 inline-block rounded-full bg-ebene px-6 py-3 text-sm text-velin">Parcourir le catalogue</Link>
                </div>
              ) : (
                <ul className="space-y-5">
                  {items.map((l) => (
                    <li key={l.slug + l.option} className="flex gap-4">
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-velin-2">
                        {l.api?.imageUrl ? <Image src={l.api.imageUrl} alt={l.api.titre} fill unoptimized className="object-cover" /> : l.p && <Photo k={l.p.images[0]} alt={l.p.nom} w={200} h={240} />}
                      </div>
                      <div className="flex flex-1 flex-col">
                        <p className="kicker !text-[0.6rem] text-ebene/50">{l.api?.categorie || l.p?.marque}</p>
                        {l.api ? <span className="font-serif text-xl leading-tight">{l.api.titre}</span> : <Link href={`/catalogue/${l.p!.slug}`} onClick={() => setOuvert(false)} className="font-serif text-xl leading-tight">{l.p!.nom}</Link>}
                        {l.option && <p className="text-xs text-ebene/60">Option : {l.option}</p>}
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center rounded-full border border-ebene/15">
                            <button className="p-2" onClick={() => changerQte(l.slug, l.option, l.qte - 1)} aria-label="Moins"><Minus className="h-3 w-3" /></button>
                            <span className="w-6 text-center text-sm tabular-nums">{l.qte}</span>
                            <button className="p-2" onClick={() => changerQte(l.slug, l.option, l.qte + 1)} aria-label="Plus"><Plus className="h-3 w-3" /></button>
                          </div>
                          <span className="text-sm font-medium">{prix((l.p?.prix || l.api?.prix || 0) * l.qte)}</span>
                          <button onClick={() => retirer(l.slug, l.option)} className="p-2 text-ebene/40 hover:text-palissandre" aria-label="Retirer"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {items.length > 0 && (
              <div className="border-t border-ebene/10 p-6">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-ebene/60">Total indicatif</span>
                  <span className="display text-3xl">{prix(total)}</span>
                </div>
                <p className="mt-1 text-xs text-ebene/50">Paiement en ligne bientôt disponible. Commande confirmée avec Jiphi Music.</p>
                <Link href="/commande" onClick={() => setOuvert(false)} className="mt-5 flex w-full items-center justify-center rounded-full bg-ebene py-4 text-sm text-velin transition hover:bg-palissandre">
                  Continuer ma commande
                </Link>
                <a href={waLink(`${message}\n\nContact boutique : ${SITE.telephone}`)} target="_blank" rel="noopener noreferrer" className="mt-3 flex w-full items-center justify-center rounded-full border border-ebene/15 py-3 text-sm transition hover:bg-velin">
                  Commander directement sur WhatsApp
                </a>
                <button onClick={vider} className="mt-3 w-full text-xs text-ebene/50 underline-offset-4 hover:underline">Vider la sélection</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
