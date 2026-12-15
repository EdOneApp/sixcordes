import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Prestations musicales", description: "Des prestations musicales en live pour vos cérémonies et événements à Abidjan." };

const FORMATS = [
  { title: "Cérémonies", text: "Une présence musicale en direct pour accompagner les temps forts de votre cérémonie et créer une ambiance à votre image." },
  { title: "Événements privés", text: "Anniversaires, célébrations familiales et réceptions : échangeons sur le format, le répertoire et l’ambiance souhaités." },
  { title: "Événements professionnels", text: "Une animation musicale soignée pour vos lancements, soirées d’entreprise et rencontres publiques." },
];

export default function Prestations() {
  return <>
    <PageHero kicker="Jiphi Music · Live" titre="La musique qui *rassemble.*" intro="Des prestations musicales en direct pour donner une couleur singulière à vos cérémonies et événements à Abidjan." image="trompettiste" />
    <section className="bg-papier px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div><p className="kicker text-laiton-fonce">Nos prestations</p><h2 className="display mt-4 text-5xl md:text-7xl">Un moment, <em className="text-laiton-fonce">une mélodie.</em></h2><p className="mt-6 max-w-lg leading-relaxed text-ebene/65">Chaque événement a son rythme. Nous préparons avec vous une animation musicale adaptée au lieu, au public et à l’atmosphère recherchée.</p><a href={waLink("Bonjour Jiphi Music, je souhaite organiser une prestation musicale. Pouvez-vous me recontacter ?")} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-full bg-ebene px-6 py-3.5 text-sm text-velin">Parler de mon événement</a></div>
        <div className="divide-y divide-ebene/10 border-y border-ebene/10">{FORMATS.map((f, i) => <article key={f.title} className="grid gap-3 py-7 sm:grid-cols-[64px_1fr]"><span className="kicker text-laiton-fonce">0{i + 1}</span><div><h3 className="font-serif text-3xl">{f.title}</h3><p className="mt-2 max-w-xl text-sm leading-relaxed text-ebene/60">{f.text}</p></div></article>)}</div>
      </div>
    </section>
    <section className="bg-ebene px-6 py-20 text-velin md:px-10"><div className="mx-auto grid max-w-[1300px] items-center gap-10 md:grid-cols-2"><Image src="/brand/jiphi-music.jpeg" alt="Logo Jiphi Music" width={800} height={800} className="mx-auto w-full max-w-md rounded-[28px]" /><div><p className="kicker text-laiton">Parlons de votre date</p><h2 className="display mt-4 text-5xl md:text-6xl">Votre événement mérite sa <em className="text-laiton">propre bande-son.</em></h2><p className="mt-6 text-velin/65">Indiquez-nous la date, le lieu et le type de cérémonie. Nous vous répondrons pour préciser les détails.</p><a className="mt-8 inline-flex rounded-full bg-laiton px-6 py-3.5 text-sm text-ebene" href={waLink(`Bonjour Jiphi Music, je voudrais un devis pour une prestation. Contact : ${SITE.telephone}`)} target="_blank" rel="noopener noreferrer">Demander un devis sur WhatsApp</a><p className="mt-5 text-sm text-velin/50">{SITE.telephone} · {SITE.email}</p></div></div></section>
  </>;
}
