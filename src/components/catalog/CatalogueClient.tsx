"use client";
import { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "./ProductCard";
import { FAMILLES, MARQUES, NIVEAUX, PRODUITS, prix, type FamilleSlug } from "@/lib/data";

const TRIS = { pertinence: "Pertinence", "prix-asc": "Prix croissant", "prix-desc": "Prix décroissant", nom: "Nom A→Z" } as const;
type Tri = keyof typeof TRIS;
const PRIX_MAX = Math.max(...PRODUITS.map((p) => p.prix));

export default function CatalogueClient() {
  const params = useSearchParams();
  const router = useRouter();
  const [famille, setFamille] = useState<FamilleSlug | "">((params.get("famille") as FamilleSlug) || "");
  const [types, setTypes] = useState<string[]>(params.get("type") ? [params.get("type")!] : []);
  const [niveaux, setNiveaux] = useState<string[]>([]);
  const [marques, setMarques] = useState<string[]>([]);
  const [max, setMax] = useState(PRIX_MAX);
  const [q, setQ] = useState("");
  const [tri, setTri] = useState<Tri>("pertinence");
  const [dispo, setDispo] = useState(false);
  const [panneau, setPanneau] = useState(false);

  useEffect(() => {
    const sp = new URLSearchParams();
    if (famille) sp.set("famille", famille);
    if (types.length === 1) sp.set("type", types[0]);
    router.replace(`/catalogue${sp.toString() ? `?${sp}` : ""}`, { scroll: false });
  }, [famille, types, router]);

  const typesDispo = useMemo(() => {
    const src = famille ? FAMILLES.filter((f) => f.slug === famille) : FAMILLES;
    return Array.from(new Set(PRODUITS.filter((p) => src.some((f) => f.slug === p.famille)).map((p) => p.type)));
  }, [famille]);

  const resultats = useMemo(() => {
    const s = q.trim().toLowerCase();
    const r = PRODUITS.filter(
      (p) =>
        (!famille || p.famille === famille) &&
        (!types.length || types.includes(p.type)) &&
        (!niveaux.length || niveaux.includes(p.niveau)) &&
        (!marques.length || marques.includes(p.marque)) &&
        p.prix <= max &&
        (!dispo || p.stock === "En boutique") &&
        (!s || `${p.nom} ${p.marque} ${p.type} ${p.accroche}`.toLowerCase().includes(s))
    );
    if (tri === "prix-asc") r.sort((a, b) => a.prix - b.prix);
    if (tri === "prix-desc") r.sort((a, b) => b.prix - a.prix);
    if (tri === "nom") r.sort((a, b) => a.nom.localeCompare(b.nom));
    return r;
  }, [famille, types, niveaux, marques, max, q, tri, dispo]);

  const toggle = (arr: string[], set: (v: string[]) => void, v: string) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const reset = () => { setFamille(""); setTypes([]); setNiveaux([]); setMarques([]); setMax(PRIX_MAX); setQ(""); setDispo(false); };
  const actifs = [famille && 1, types.length, niveaux.length, marques.length, max < PRIX_MAX && 1, dispo && 1].filter(Boolean).length;

  const Filtres = (
    <div className="space-y-9">
      <Groupe titre="Famille">
        <div className="flex flex-wrap gap-2">
          <Puce actif={!famille} onClick={() => { setFamille(""); setTypes([]); }}>Toutes</Puce>
          {FAMILLES.map((f) => (
            <Puce key={f.slug} actif={famille === f.slug} onClick={() => { setFamille(f.slug); setTypes([]); }}>{f.nom}</Puce>
          ))}
        </div>
      </Groupe>
      <Groupe titre="Type">
        <div className="flex flex-wrap gap-2">
          {typesDispo.map((t) => <Puce key={t} actif={types.includes(t)} onClick={() => toggle(types, setTypes, t)}>{t}</Puce>)}
        </div>
      </Groupe>
      <Groupe titre="Niveau">
        {NIVEAUX.map((n) => <Case key={n} label={n} checked={niveaux.includes(n)} onChange={() => toggle(niveaux, setNiveaux, n)} />)}
      </Groupe>
      <Groupe titre={`Budget max · ${prix(max)}`}>
        <input type="range" min={10000} max={PRIX_MAX} step={5000} value={max} onChange={(e) => setMax(+e.target.value)} className="w-full" />
      </Groupe>
      <Groupe titre="Marque">
        <div className="max-h-56 space-y-0.5 overflow-y-auto pr-2" data-lenis-prevent>
          {MARQUES.map((m) => <Case key={m} label={m} checked={marques.includes(m)} onChange={() => toggle(marques, setMarques, m)} />)}
        </div>
      </Groupe>
      <Case label="Disponible en boutique uniquement" checked={dispo} onChange={() => setDispo(!dispo)} />
      {actifs > 0 && <button onClick={reset} className="text-sm text-palissandre underline underline-offset-4">Réinitialiser les filtres ({actifs})</button>}
    </div>
  );

  return (
    <section className="bg-papier px-6 py-14 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <div className="sticky top-20 z-30 -mx-2 mb-10 flex flex-wrap items-center gap-3 rounded-full border border-ebene/10 bg-papier/85 p-2 backdrop-blur-xl">
          <label className="flex min-w-0 flex-1 items-center gap-3 rounded-full bg-velin px-4 py-2.5">
            <Search className="h-4 w-4 shrink-0 opacity-50" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher : Stratocaster, violon 3/4, Bach…" className="w-full bg-transparent text-sm outline-none placeholder:text-ebene/40" />
            {q && <button onClick={() => setQ("")} aria-label="Effacer"><X className="h-4 w-4" /></button>}
          </label>
          <button onClick={() => setPanneau(true)} className="flex items-center gap-2 rounded-full bg-ebene px-4 py-2.5 text-sm text-velin lg:hidden">
            <SlidersHorizontal className="h-4 w-4" /> Filtres {actifs > 0 && `(${actifs})`}
          </button>
          <select value={tri} onChange={(e) => setTri(e.target.value as Tri)} className="rounded-full bg-velin px-4 py-2.5 text-sm outline-none">
            {Object.entries(TRIS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <span className="kicker hidden px-3 text-ebene/50 md:inline">{resultats.length} instrument{resultats.length > 1 ? "s" : ""}</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block"><div className="sticky top-40">{Filtres}</div></aside>
          <div>
            <motion.div layout className="grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {resultats.map((p) => (
                  <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4 }}>
                    <ProductCard p={p} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
            {resultats.length === 0 && (
              <div className="py-24 text-center">
                <p className="display text-5xl">Aucun instrument ne correspond.</p>
                <button onClick={reset} className="mt-6 rounded-full bg-ebene px-6 py-3 text-sm text-velin">Réinitialiser les filtres</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {panneau && (
          <>
            <motion.div className="fixed inset-0 z-[65] bg-ebene/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPanneau(false)} />
            <motion.div className="fixed inset-x-0 bottom-0 z-[66] max-h-[85vh] overflow-y-auto rounded-t-[28px] bg-papier p-6" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} data-lenis-prevent>
              <div className="mb-6 flex items-center justify-between">
                <p className="display text-3xl">Filtres</p>
                <button onClick={() => setPanneau(false)} className="rounded-full bg-ebene px-5 py-2 text-sm text-velin">Voir {resultats.length} résultats</button>
              </div>
              {Filtres}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

function Groupe({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="kicker mb-4 text-ebene/50">{titre}</p>
      {children}
    </div>
  );
}
function Puce({ actif, onClick, children }: { actif: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={clsx("rounded-full border px-3.5 py-1.5 text-sm transition", actif ? "border-ebene bg-ebene text-velin" : "border-ebene/15 hover:border-ebene/50")}>
      {children}
    </button>
  );
}
function Case({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm">
      <span className={clsx("flex h-4 w-4 items-center justify-center rounded-[5px] border transition", checked ? "border-ebene bg-ebene" : "border-ebene/30")}>
        {checked && <span className="h-1.5 w-1.5 rounded-full bg-laiton" />}
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      {label}
    </label>
  );
}
