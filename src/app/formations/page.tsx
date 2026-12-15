import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Formation et coaching musical", description: "Découvrez les formations et le coaching musical proposés par Jiphi Music à Abidjan." };

const AXES = [
  ["Initiation musicale", "Découvrir les bases, développer son écoute et commencer à jouer à son rythme."],
  ["Pratique instrumentale", "Un accompagnement adapté à votre niveau et à vos objectifs musicaux."],
  ["Coaching musical", "Un suivi personnalisé pour structurer votre pratique, préparer une prestation ou progresser dans votre projet."],
  ["Ateliers & groupes", "Apprendre ensemble, écouter les autres et mettre en pratique les notions musicales."],
];

export default function Formations() {
  return <>
    <PageHero kicker="Jiphi Music · Transmission" titre="Apprendre, pratiquer, *s'exprimer.*" intro="Formation et coaching musical pour faire grandir votre passion, à votre rythme et selon vos objectifs." image="violonisteAfro" />
    <section className="bg-papier px-6 py-20 md:px-10 md:py-28"><div className="mx-auto max-w-[1300px]"><div className="max-w-2xl"><p className="kicker text-laiton-fonce">Formation · Coaching</p><h2 className="display mt-4 text-5xl md:text-7xl">Votre parcours <em className="text-laiton-fonce">musical.</em></h2><p className="mt-6 leading-relaxed text-ebene/65">Les besoins, le niveau et les disponibilités varient selon chaque personne. Contactez-nous pour définir ensemble une formule et vérifier les prochaines disponibilités.</p></div><div className="mt-14 grid gap-4 sm:grid-cols-2">{AXES.map(([titre, desc], i) => <article key={titre} className="rounded-[24px] border border-ebene/10 bg-velin p-7 md:p-9"><p className="kicker text-laiton-fonce">0{i + 1}</p><h3 className="display mt-5 text-3xl md:text-4xl">{titre}</h3><p className="mt-3 text-sm leading-relaxed text-ebene/60">{desc}</p></article>)}</div></div></section>
    <section className="bg-ebene px-6 py-20 text-velin md:px-10"><div className="mx-auto flex max-w-[1300px] flex-col items-start justify-between gap-8 md:flex-row md:items-end"><div><p className="kicker text-laiton">Construisons votre programme</p><h2 className="display mt-4 max-w-3xl text-5xl md:text-6xl">Parlons de vos <em className="text-laiton">objectifs.</em></h2><p className="mt-5 text-velin/60">Les contenus, formats et tarifs seront confirmés avec l’équipe.</p></div><a href={waLink("Bonjour Jiphi Music, je souhaite en savoir plus sur vos formations et votre coaching musical.")} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 rounded-full bg-laiton px-6 py-3.5 text-sm text-ebene">Demander des informations</a></div><p className="mx-auto mt-10 max-w-[1300px] text-sm text-velin/45">{SITE.telephone} · {SITE.email}</p></section>
  </>;
}
