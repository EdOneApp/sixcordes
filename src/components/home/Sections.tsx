"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Guitar, Wrench, GraduationCap, Truck } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { Reveal, TitreCordes } from "@/components/ui/Reveal";
import { Bouton } from "@/components/ui/Boutons";
import { GALERIE } from "@/lib/data";
import { video } from "@/lib/media";
import { SITE, waLink } from "@/lib/site";
import FeaturedApiProducts from "@/components/catalog/FeaturedApiProducts";

const MARQUES = ["Vente d'instruments", "Prestations live", "Formations musicales", "Coaching", "Abidjan"];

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
    "Chez Jiphi Music, le son rassemble. Nous faisons vivre la musique à travers la vente d'instruments, les prestations en direct et la transmission des savoirs.";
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
  if (process.env.NEXT_PUBLIC_API_URL) return <FeaturedApiProducts />;
  return (
    <section className="bg-papier px-6 py-28 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <p className="kicker text-laiton-fonce">Boutique Jiphi Music</p>
        <div className="mt-5 grid gap-8 rounded-[28px] bg-velin p-7 md:grid-cols-[1fr_auto] md:items-end md:p-12"><div><TitreCordes texte="Nos instruments arrivent *bientôt.*" className="display text-5xl md:text-7xl" /><p className="mt-5 max-w-xl text-sm leading-relaxed text-ebene/60">La boutique en ligne se connectera au catalogue de l’équipe dès sa mise en service. Pour connaître les instruments disponibles, contactez Jiphi Music directement.</p></div><Bouton href="/contact" variante="ligne">Demander le catalogue</Bouton></div>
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
          <p className="kicker text-laiton-clair">Trois façons de vivre la musique</p>
          <TitreCordes texte="Du son, du partage, de la *passion.*" className="display mt-5 text-5xl md:text-7xl [--accent:var(--color-laiton-clair)]" />
          <p className="mt-6 max-w-lg text-velin/75">
            Jiphi Music réunit la vente d’instruments, les prestations musicales en live et la formation. Nous vous accompagnons pour trouver le bon format.
          </p>
          <ul className="mt-10 divide-y divide-velin/15 border-y border-velin/15">
            {[
              ["Instruments de musique", "Boutique"],
              ["Animation en direct", "Cérémonies & événements"],
              ["Formation musicale", "Apprendre & progresser"],
              ["Coaching", "Accompagnement personnalisé"],
            ].map(([a, b]) => (
              <li key={a} className="flex items-baseline justify-between py-4">
                <span className="font-serif text-2xl">{a}</span>
                <span className="kicker text-laiton-clair">{b}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3"><Bouton href="/prestations" variante="clair">Nos prestations</Bouton><Bouton href="/formations" variante="ligne" className="text-velin">Nos formations</Bouton></div>
        </div>
      </div>
    </section>
  );
}

export function Chiffres() {
  const items = [
    { t: "Vente", d: "Instruments de musique et accessoires.", href: "/catalogue" },
    { t: "Prestations", d: "Musique en direct pour vos cérémonies et événements.", href: "/prestations" },
    { t: "Formation", d: "Formation musicale et coaching à votre rythme.", href: "/formations" },
  ];
  return (
    <section className="bg-velin px-6 py-24 md:px-10">
      <div className="mx-auto grid max-w-[1500px] gap-4 md:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.t} delay={i * 0.08} className="rounded-[24px] border border-ebene/10 bg-papier p-7">
            <p className="display text-4xl md:text-5xl">{it.t}</p>
            <p className="mt-3 max-w-[16rem] text-sm text-ebene/60">{it.d}</p>
            <Link className="mt-6 inline-block text-sm underline underline-offset-4" href={it.href}>En savoir plus</Link>
          </Reveal>
        ))}
      </div>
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
    { i: Guitar, t: "Boutique", d: "Une sélection d'instruments de musique à découvrir." },
    { i: Wrench, t: "Prestations live", d: "Une animation musicale pensée autour de votre événement." },
    { i: GraduationCap, t: "Formation & coaching", d: "Des formats d'apprentissage à définir selon vos objectifs." },
    { i: Truck, t: "À Abidjan", d: "Contactez l'équipe pour les disponibilités et les modalités." },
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
            <p className="display mt-5 text-5xl md:text-6xl">Faisons vivre votre <em className="text-laiton">projet musical.</em></p>
            <p className="mt-6 text-velin/70">{SITE.ville}</p>
            <p className="mt-4 text-sm text-velin/60">{SITE.telephone}<br />{SITE.email}</p>
          </div>
          <div className="mt-10"><Bouton href="/contact" variante="clair">Itinéraire & contact</Bouton></div>
        </div>
          <div className="flex min-h-[320px] flex-col justify-center gap-6 bg-ebene-2 p-8 md:col-span-3 md:p-14">
            <p className="kicker text-laiton">Écrivez-nous directement</p>
            <p className="display max-w-2xl text-4xl md:text-6xl">Un instrument, une cérémonie ou un projet de formation ?</p>
            <a href={waLink("Bonjour Jiphi Music, je souhaite échanger au sujet de mon projet musical.")} target="_blank" rel="noopener noreferrer" className="w-fit rounded-full bg-laiton px-6 py-3.5 text-sm text-ebene">Discuter avec Jiphi Music</a>
        </div>
      </div>
    </section>
  );
}
