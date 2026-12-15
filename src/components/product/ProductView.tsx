"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { Check, MessageCircle, Minus, Plus, Play, ShieldCheck, Wrench, CalendarCheck } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { getFamille, prix, type Produit } from "@/lib/data";
import { useSelection, useSon } from "@/lib/store";
import { waLink } from "@/lib/site";
import { jouerAccord, jouerNote, NOMS } from "@/lib/audio";

export default function ProductView({ p }: { p: Produit }) {
  const [i, setI] = useState(0);
  const [opt, setOpt] = useState(p.options?.valeurs[0]);
  const [qte, setQte] = useState(1);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [ajoute, setAjoute] = useState(false);
  const ajouter = useSelection((s) => s.ajouter);
  const famille = getFamille(p.famille)!;

  const ajout = () => {
    ajouter(p.slug, opt, qte);
    setAjoute(true);
    setTimeout(() => setAjoute(false), 1800);
  };

  return (
    <section className="bg-papier px-6 pb-24 pt-10 md:px-10">
      <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        {/* Galerie */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div
            className="relative aspect-[4/5] cursor-zoom-in overflow-hidden rounded-[28px] bg-velin-2"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
            }}
            onMouseLeave={() => setZoom(null)}
          >
            <AnimatePresence mode="wait">
              <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                <div className="h-full w-full transition-transform duration-300" style={zoom ? { transform: "scale(1.9)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}>
                  <Photo k={p.images[i]} alt={`${p.marque} ${p.nom}`} w={1400} h={1750} priority sizes="(min-width:1024px) 55vw, 100vw" />
                </div>
              </motion.div>
            </AnimatePresence>
            {p.badge && <span className="kicker absolute left-5 top-5 rounded-full bg-velin/90 px-3 py-1.5 !text-[0.6rem]">{p.badge}</span>}
            <span className="kicker absolute bottom-5 right-5 rounded-full bg-ebene/60 px-3 py-1.5 !text-[0.6rem] text-velin backdrop-blur">{i + 1} / {p.images.length}</span>
          </div>
          {p.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {p.images.map((im, k) => (
                <button key={im} onClick={() => setI(k)} className={clsx("h-24 w-20 overflow-hidden rounded-2xl ring-2 ring-offset-2 ring-offset-papier transition", k === i ? "ring-laiton" : "opacity-60 ring-transparent hover:opacity-100")} aria-label={`Photo ${k + 1}`}>
                  <Photo k={im} alt="" w={200} h={240} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Infos */}
        <div>
          <nav className="kicker flex flex-wrap gap-2 text-ebene/50">
            <Link href="/catalogue" className="hover:text-ebene">Catalogue</Link>/
            <Link href={`/univers/${famille.slug}`} className="hover:text-ebene">{famille.nom}</Link>/
            <span className="text-laiton-fonce">{p.type}</span>
          </nav>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-ebene/60">{p.marque}</p>
          <h1 className="display mt-2 text-5xl md:text-7xl">{p.nom}</h1>
          <p className="mt-4 font-serif text-2xl italic text-palissandre">{p.accroche}</p>

          <div className="mt-8 flex items-baseline gap-4">
            <span className="display text-5xl">{prix(p.prix)}</span>
            {p.ancienPrix && <span className="text-lg text-ebene/40 line-through">{prix(p.ancienPrix)}</span>}
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <span className={clsx("rounded-full px-3 py-1.5", p.stock === "En boutique" ? "bg-[#dfe7d6] text-[#2f4a24]" : "bg-velin-2 text-palissandre")}>● {p.stock}</span>
            <span className="rounded-full bg-velin-2 px-3 py-1.5">Niveau : {p.niveau}</span>
          </div>

          {p.options && (
            <div className="mt-8">
              <p className="kicker mb-3 text-ebene/50">{p.options.label}</p>
              <div className="flex flex-wrap gap-2">
                {p.options.valeurs.map((v) => (
                  <button key={v} onClick={() => setOpt(v)} className={clsx("min-w-14 rounded-full border px-4 py-2 text-sm transition", opt === v ? "border-ebene bg-ebene text-velin" : "border-ebene/20 hover:border-ebene")}>{v}</button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-ebene/20">
              <button className="p-3.5" onClick={() => setQte(Math.max(1, qte - 1))} aria-label="Moins"><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center tabular-nums">{qte}</span>
              <button className="p-3.5" onClick={() => setQte(qte + 1)} aria-label="Plus"><Plus className="h-4 w-4" /></button>
            </div>
            <button onClick={ajout} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ebene px-6 py-4 text-sm text-velin transition hover:bg-palissandre">
              <AnimatePresence mode="wait" initial={false}>
                {ajoute ? (
                  <motion.span key="ok" className="flex items-center gap-2" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}><Check className="h-4 w-4 text-laiton" /> Ajouté à ma sélection</motion.span>
                ) : (
                  <motion.span key="add" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>Ajouter à ma sélection</motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <a href={waLink(`Bonjour Jiphi Music, je suis intéressé(e) par : ${p.marque} ${p.nom}${opt ? ` (${opt})` : ""} — ${prix(p.prix)}. Est-il disponible ?`)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-ebene/20 py-3.5 text-sm transition hover:border-ebene">
              <MessageCircle className="h-4 w-4" /> Commander sur WhatsApp
            </a>
            <a href={waLink(`Bonjour, je souhaite réserver un essai en boutique pour : ${p.marque} ${p.nom}. Quels créneaux sont disponibles ?`)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-ebene/20 py-3.5 text-sm transition hover:border-ebene">
              <CalendarCheck className="h-4 w-4" /> Réserver un essai
            </a>
          </div>

          {p.accord && <Ecouter accord={p.accord} />}

          <p className="mt-10 text-lg leading-relaxed text-ebene/80">{p.description}</p>

          <div className="mt-10">
            <p className="kicker mb-4 text-ebene/50">Caractéristiques</p>
            <dl className="divide-y divide-ebene/10 border-y border-ebene/10">
              {p.specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-3.5 text-sm">
                  <dt className="text-ebene/55">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-velin p-6">
              <Wrench className="h-5 w-5 text-laiton-fonce" strokeWidth={1.5} />
              <p className="mt-4 font-serif text-2xl">Réglé en atelier</p>
              <p className="mt-1 text-sm text-ebene/60">Contrôle complet avant remise, révision offerte à 3 mois.</p>
            </div>
            <div className="rounded-3xl bg-velin p-6">
              <ShieldCheck className="h-5 w-5 text-laiton-fonce" strokeWidth={1.5} />
              <p className="mt-4 font-serif text-2xl">Garantie 2 ans</p>
              <p className="mt-1 text-sm text-ebene/60">Paiement en ligne bientôt disponible. Les modalités de règlement seront confirmées par WhatsApp.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** « Écouter l'accord » : rejoue les notes à vide de l'instrument, synthétisées dans le navigateur. */
function Ecouter({ accord }: { accord: NonNullable<Produit["accord"]> }) {
  const { activer } = useSon();
  const [joue, setJoue] = useState<number | null>(null);
  const noms = NOMS[accord];
  const tout = () => {
    activer();
    const d = jouerAccord(accord);
    const pas = (d * 1000) / noms.length;
    noms.forEach((_, k) => setTimeout(() => setJoue(k), k * Math.min(pas, 700)));
    setTimeout(() => setJoue(null), d * 1000);
  };
  return (
    <div className="mt-8 rounded-3xl bg-ebene p-6 text-velin">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="kicker text-laiton">Écouter l&apos;accord à vide</p>
          <p className="mt-1 text-sm text-velin/60">Notes synthétisées dans votre navigateur — touchez une corde.</p>
        </div>
        <button onClick={tout} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-laiton text-ebene transition hover:scale-105" aria-label="Écouter l'accord">
          <Play className="ml-0.5 h-5 w-5" />
        </button>
      </div>
      <div className="mt-6 flex gap-2">
        {noms.map((n, k) => (
          <button
            key={k}
            onClick={() => { activer(); jouerNote(accord, k); setJoue(k); setTimeout(() => setJoue(null), 600); }}
            className={clsx("flex-1 rounded-2xl border py-3 text-center transition-all", joue === k ? "border-laiton bg-laiton/20 text-laiton" : "border-velin/15 hover:border-velin/40")}
          >
            <span className="font-serif text-xl">{n}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
