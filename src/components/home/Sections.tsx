"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Guitar, Wrench, GraduationCap, Truck } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { Reveal, TitreCordes } from "@/components/ui/Reveal";
import { Bouton } from "@/components/ui/Boutons";
import ProductCard from "@/components/catalog/ProductCard";
import { GALERIE, PRODUITS } from "@/lib/data";
import { video } from "@/lib/media";
import { mapsEmbed, SITE } from "@/lib/site";

const MARQUES = ["Yamaha", "Fender", "Gibson", "Taylor", "Martin", "Alhambra", "Stentor", "Gliga", "Höfner", "Bach", "Jupiter", "Besson", "Ibanez", "D'Addario"];

export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-ebene/10 bg-velin py-6">
      <div className="flex w-max animate-marquee items-center gap-14">
        {[...MARQUES, ...MARQUES].map((m, i) => (
          <span key={i} className="flex items-center gap-14 font-serif text-4xl text-ebene/80">
            {i % 3 === 1 ? <em>{m}</em> : m}
            <span className="h-2 w-2 rounded-full bg-laiton" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Manifeste : les mots s'allument au fil du défilement. */
export function Manifeste() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const texte =
    "Chez Six Cordes, on ne vend pas des boîtes. On accorde, on règle, on écoute. Chaque instrument quitte la boutique prêt à chanter — et chaque musicien repart avec le sien.";
  const mots = texte.split(" ");
  return (
    <section className="bg-velin px-6 py-32 md:px-10 md:py-44">
      <div className="mx-auto grid max-w-[1500px] gap-10 md:grid-cols-12">
        <p className="kicker text-laiton-fonce md:col-span-3">Notre manifeste</p>
        <p ref={ref} className="display text-4xl leading-[1.05] md:col-span-9 md:text-7xl">
          {mots.map((m, i) => (
            <Mot key={i} progress={scrollYProgress} range={[i / mots.length, (i + 1) / mots.length]} accent={/accorde|règle|écoute|chanter/.test(m)}>
              {m}
            </Mot>
          ))}
        </p>
      </div>
    </section>
  );
}

function Mot({ children, progress, range, accent }: { children: string; progress: ReturnType<typeof useScroll>["scrollYProgress"]; range: [number, number]; accent: boolean }) {
  const o = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity: o }} className={accent ? "italic text-laiton-fonce" : ""}>
      {children}{" "}
    </motion.span>
  );
}

export function Selection() {
  const vedettes = PRODUITS.filter((p) => p.vedette).slice(0, 8);
  return (
    <section className="bg-papier px-6 py-28 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="kicker text-laiton-fonce">La sélection de l&apos;atelier</p>
            <TitreCordes texte="Prêts à *jouer.*" className="display mt-4 text-6xl md:text-8xl" />
          </div>
          <Bouton href="/catalogue" variante="ligne">Tout le catalogue</Bouton>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
          {vedettes.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 0.08}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Atelier() {
  return (
    <section className="relative overflow-hidden bg-palissandre text-velin">
      <div className="mx-auto grid max-w-[1500px] md:grid-cols-2">
        <div className="relative min-h-[420px] md:min-h-[720px]">
          <video className="absolute inset-0 h-full w-full object-cover" src={video("atelier")} autoPlay muted loop playsInline preload="metadata" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-palissandre/40" />
        </div>
        <div className="flex flex-col justify-center px-6 py-20 md:px-16">
          <p className="kicker text-laiton-clair">L&apos;atelier de lutherie</p>
          <TitreCordes texte="Le geste avant la *vente.*" className="display mt-5 text-5xl md:text-7xl [--accent:var(--color-laiton-clair)]" />
          <p className="mt-6 max-w-lg text-velin/75">
            Notre luthier règle chaque instrument avant sa mise en rayon, et accueille aussi les vôtres : réglage de manche, frettes, chevalets, âmes, pistons grippés.
          </p>
          <ul className="mt-10 divide-y divide-velin/15 border-y border-velin/15">
            {[
              ["Réglage complet guitare", "dès 15 000 FCFA"],
              ["Pose de cordes + nettoyage", "dès 5 000 FCFA"],
              ["Chevalet & âme de violon", "dès 25 000 FCFA"],
              ["Révision trompette (ultrasons)", "dès 30 000 FCFA"],
            ].map(([a, b]) => (
              <li key={a} className="flex items-baseline justify-between py-4">
                <span className="font-serif text-2xl">{a}</span>
                <span className="kicker text-laiton-clair">{b}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10"><Bouton href="/atelier" variante="clair">Découvrir l&apos;atelier & les cours</Bouton></div>
        </div>
      </div>
    </section>
  );
}

function Compteur({ vers, suffixe = "" }: { vers: number; suffixe?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const vu = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!vu) return;
    const t0 = performance.now();
    let raf = 0;
    const f = (t: number) => {
      const p = Math.min(1, (t - t0) / 1600);
      setN(Math.round(vers * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [vu, vers]);
  return <span ref={ref} className="tabular-nums">{n}{suffixe}</span>;
}

export function Chiffres() {
  const items = [
    { v: 320, s: "+", l: "instruments en rayon" },
    { v: 12, s: "", l: "marques partenaires" },
    { v: 180, s: "", l: "élèves en cours cette année" },
    { v: 100, s: "%", l: "des instruments réglés en atelier" },
  ];
  return (
    <section className="bg-velin px-6 py-24 md:px-10">
      <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-y-12 md:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.l} delay={i * 0.08} className="border-l border-ebene/15 pl-6">
            <p className="display text-7xl md:text-8xl"><Compteur vers={it.v} suffixe={it.s} /></p>
            <p className="mt-3 max-w-[12rem] text-sm text-ebene/60">{it.l}</p>
          </Reveal>
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-[1500px] text-xs text-ebene/40">Chiffres indicatifs de démonstration.</p>
    </section>
  );
}

export function GalerieApercu() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["10%", "-25%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-5%", "15%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["20%", "-35%"]);
  const cols = [GALERIE.slice(0, 3), GALERIE.slice(3, 6), GALERIE.slice(6, 9)];
  const ys = [y1, y2, y3];
  return (
    <section ref={ref} className="relative overflow-hidden bg-ebene py-28 text-velin">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <TitreCordes texte="La boutique, *en images.*" className="display text-6xl md:text-8xl [--accent:var(--color-laiton)]" />
          <Bouton href="/galerie" variante="clair">Ouvrir la galerie</Bouton>
        </div>
        <div className="mt-16 grid h-[110vh] grid-cols-2 gap-4 overflow-hidden md:grid-cols-3 md:gap-6">
          {cols.map((c, i) => (
            <motion.div key={i} style={{ y: ys[i] }} className={`flex flex-col gap-4 md:gap-6 ${i === 2 ? "hidden md:flex" : ""}`}>
              {c.map((g, j) => (
                <Link href="/galerie" key={g.img} className={`group relative overflow-hidden rounded-[22px] ${j % 2 ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
                  <Photo k={g.img} alt={g.titre} w={800} sizes="33vw" className="transition-transform duration-[1.2s] group-hover:scale-105" />
                  <span className="kicker absolute bottom-4 left-4 rounded-full bg-ebene/60 px-3 py-1.5 !text-[0.55rem] backdrop-blur">{g.cat} · {g.titre}</span>
                </Link>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Engagements() {
  const items = [
    { i: Guitar, t: "Salle d'essai", d: "Insonorisée, avec amplis et pupitres. Prenez le temps de comparer." },
    { i: Wrench, t: "Réglage offert", d: "Chaque instrument acheté est réglé par notre luthier, et révisé à 3 mois." },
    { i: GraduationCap, t: "Cours & location", d: "Guitare, violon et trompette, tous niveaux. Location dès 15 000 FCFA/mois." },
    { i: Truck, t: "Livraison Abidjan", d: "Livraison soignée à domicile, partout dans le Grand Abidjan." },
  ];
  return (
    <section className="bg-papier px-6 py-28 md:px-10">
      <div className="mx-auto grid max-w-[1500px] gap-px overflow-hidden rounded-[28px] border border-ebene/10 bg-ebene/10 md:grid-cols-4">
        {items.map(({ i: I, t, d }, k) => (
          <Reveal key={t} delay={k * 0.06} className="group bg-papier p-8 transition-colors duration-500 hover:bg-ebene hover:text-velin md:p-10">
            <I className="h-7 w-7 text-laiton-fonce transition-transform duration-500 group-hover:-rotate-12 group-hover:text-laiton" strokeWidth={1.3} />
            <p className="display mt-10 text-4xl">{t}</p>
            <p className="mt-3 text-sm opacity-70">{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Visite() {
  return (
    <section className="bg-velin px-6 pb-28 md:px-10">
      <div className="mx-auto grid max-w-[1500px] overflow-hidden rounded-[28px] bg-ebene text-velin md:grid-cols-5">
        <div className="flex flex-col justify-between p-8 md:col-span-2 md:p-14">
          <div>
            <p className="kicker text-laiton">Nous trouver</p>
            <p className="display mt-5 text-5xl md:text-6xl">Passez <em className="text-laiton">accorder</em> vos envies.</p>
            <p className="mt-6 text-velin/70">{SITE.adresse}<br />{SITE.ville}</p>
            <ul className="mt-6 space-y-1 text-sm text-velin/60">
              {SITE.horaires.map(([j, h]) => <li key={j}>{j} — {h}</li>)}
            </ul>
          </div>
          <div className="mt-10"><Bouton href="/contact" variante="clair">Itinéraire & contact</Bouton></div>
        </div>
        <div className="relative min-h-[380px] md:col-span-3">
          <iframe
            title="Plan d'accès Six Cordes — Google Maps"
            src={mapsEmbed}
            className="absolute inset-0 h-full w-full grayscale-[0.6] sepia-[0.35] contrast-[1.05]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
