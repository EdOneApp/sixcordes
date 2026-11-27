"use client";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { GALERIE } from "@/lib/data";

const CATS = ["Tout", "Boutique", "Atelier", "Scène", "Instruments"] as const;

export default function GalerieClient() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("Tout");
  const [ouvert, setOuvert] = useState<number | null>(null);
  const liste = GALERIE.filter((g) => cat === "Tout" || g.cat === cat);

  const nav = useCallback((d: number) => setOuvert((o) => (o === null ? o : (o + d + liste.length) % liste.length)), [liste.length]);
  useEffect(() => {
    if (ouvert === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOuvert(null);
      if (e.key === "ArrowRight") nav(1);
      if (e.key === "ArrowLeft") nav(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [ouvert, nav]);

  return (
    <section className="bg-ebene px-4 pb-28 text-velin md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <div className="sticky top-24 z-20 mx-auto mb-10 flex w-fit flex-wrap justify-center gap-1 rounded-full border border-velin/10 bg-ebene/70 p-1.5 backdrop-blur-xl">
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={clsx("relative rounded-full px-4 py-2 text-sm transition", cat === c ? "text-ebene" : "text-velin/70 hover:text-velin")}>
              {cat === c && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-laiton" transition={{ type: "spring", stiffness: 400, damping: 35 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4">
          <AnimatePresence>
            {liste.map((g, i) => (
              <motion.button
                layout
                key={g.img}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: (i % 8) * 0.04 }}
                onClick={() => setOuvert(i)}
                className="group relative mb-3 block w-full overflow-hidden rounded-[18px] md:mb-5"
              >
                <div className={i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"}>
                  <Photo k={g.img} alt={g.titre} w={800} sizes="(min-width:1280px) 25vw, 50vw" className="transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" />
                </div>
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ebene/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="text-left">
                    <p className="kicker !text-[0.55rem] text-laiton">{g.cat}</p>
                    <p className="font-serif text-2xl">{g.titre}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {ouvert !== null && liste[ouvert] && (
          <motion.div className="fixed inset-0 z-[90] flex items-center justify-center bg-ebene/95 p-4 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOuvert(null)}>
            <motion.div key={ouvert} className="relative h-[80vh] w-full max-w-5xl overflow-hidden rounded-[22px]" initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} onClick={(e) => e.stopPropagation()}>
              <Photo k={liste[ouvert].img} alt={liste[ouvert].titre} w={2000} className="!object-contain" />
            </motion.div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
              <p className="font-serif text-3xl">{liste[ouvert].titre}</p>
              <p className="kicker mt-1 text-velin/50">{ouvert + 1} / {liste.length}</p>
            </div>
            <button onClick={(e) => { e.stopPropagation(); nav(-1); }} className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-velin/20 hover:bg-velin/10" aria-label="Précédente"><ChevronLeft /></button>
            <button onClick={(e) => { e.stopPropagation(); nav(1); }} className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-velin/20 hover:bg-velin/10" aria-label="Suivante"><ChevronRight /></button>
            <button onClick={() => setOuvert(null)} className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-velin/20 hover:bg-velin/10" aria-label="Fermer"><X /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
