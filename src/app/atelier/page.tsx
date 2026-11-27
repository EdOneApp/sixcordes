import type { Metadata } from "next";
import Photo from "@/components/ui/Photo";
import PageHero from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Bouton } from "@/components/ui/Boutons";
import { video } from "@/lib/media";
import { waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Atelier, cours & location", description: "Lutherie, réglages, révision des cuivres, cours de guitare, violon et trompette, location d'instruments à Abidjan." };

const SERVICES = [
  { t: "Réglage complet guitare", p: "15 000 FCFA", d: "Courbure du manche, hauteur des cordes, octaves, nettoyage et cordes neuves." },
  { t: "Travail des frettes", p: "dès 35 000 FCFA", d: "Dressage, couronnage et polissage, ou refrettage complet." },
  { t: "Électronique", p: "dès 10 000 FCFA", d: "Micros, potentiomètres, jacks qui grésillent, installation de préampli." },
  { t: "Chevalet & âme (violon, alto, cello)", p: "dès 25 000 FCFA", d: "Taille sur mesure du chevalet, ajustement de l'âme pour libérer le son." },
  { t: "Mèche d'archet", p: "20 000 FCFA", d: "Remèchage en crin naturel, ajustement de la hausse." },
  { t: "Révision trompette", p: "dès 30 000 FCFA", d: "Bain ultrasons, rodage des pistons, liège et feutres, déblocage des coulisses." },
];

const COURS = [
  { t: "Guitare", d: "Classique, folk, électrique et basse. Rumba, jazz, gospel, rock.", img: "guitaristeFolk" as const },
  { t: "Violon & alto", d: "Méthode Suzuki dès 5 ans, préparation aux examens de conservatoire.", img: "violonisteAfro" as const },
  { t: "Trompette", d: "Pour les fanfares, les chorales et le jazz. Embouchure et souffle.", img: "trompettiste" as const },
];

export default function Atelier() {
  return (
    <>
      <PageHero kicker="Atelier · Cours · Location" titre="Là où les instruments *reprennent leur souffle.*" intro="Un établi, des outils de luthier, et des professeurs qui jouent tous les week-ends sur les scènes d'Abidjan." image="atelierLuthier" />

      <section className="bg-papier px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <div className="aspect-[4/5] overflow-hidden rounded-[28px]">
                <video className="h-full w-full object-cover" src={video("atelier")} autoPlay muted loop playsInline preload="metadata" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="kicker text-laiton-fonce">Lutherie & réparation</p>
            <h2 className="display mt-4 text-5xl md:text-7xl">Tarifs <em className="text-laiton-fonce">atelier.</em></h2>
            <p className="mt-6 max-w-xl text-ebene/70">Diagnostic gratuit en boutique. Délai moyen : 48 h pour un réglage, une semaine pour les travaux plus lourds. Tarifs indicatifs.</p>
            <ul className="mt-12 divide-y divide-ebene/10 border-y border-ebene/10">
              {SERVICES.map((s, i) => (
                <Reveal key={s.t} delay={i * 0.04}>
                  <li className="grid gap-2 py-7 md:grid-cols-[1fr_auto] md:gap-10">
                    <div>
                      <p className="font-serif text-3xl">{s.t}</p>
                      <p className="mt-2 text-sm text-ebene/60">{s.d}</p>
                    </div>
                    <p className="kicker text-laiton-fonce md:pt-3">{s.p}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
            <div className="mt-10"><Bouton href={waLink("Bonjour, je souhaite déposer un instrument à l'atelier.")} externe>Déposer un instrument</Bouton></div>
          </div>
        </div>
      </section>

      <section id="cours" className="bg-ebene px-6 py-24 text-velin md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <p className="kicker text-laiton">Cours de musique</p>
          <h2 className="display mt-4 max-w-4xl text-5xl md:text-7xl">Apprendre avec <em className="text-laiton">des musiciens qui jouent.</em></h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {COURS.map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08}>
                <div className="group overflow-hidden rounded-[24px] bg-ebene-2">
                  <div className="aspect-[4/3] overflow-hidden">
                    <Photo k={c.img} alt={c.t} w={900} h={675} sizes="33vw" className="transition-transform duration-[1.2s] group-hover:scale-105" />
                  </div>
                  <div className="p-7">
                    <p className="display text-4xl">{c.t}</p>
                    <p className="mt-2 text-sm text-velin/65">{c.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[24px] bg-velin/10 md:grid-cols-3">
            {[["Cours individuel", "45 min", "15 000 FCFA"], ["Forfait mensuel", "4 cours", "50 000 FCFA"], ["Atelier collectif", "samedi matin", "8 000 FCFA"]].map(([a, b, c]) => (
              <div key={a} className="bg-ebene p-8">
                <p className="kicker text-velin/50">{b}</p>
                <p className="mt-3 font-serif text-3xl">{a}</p>
                <p className="display mt-6 text-5xl text-laiton">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-velin px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 md:grid-cols-2">
          <div className="aspect-[5/4] overflow-hidden rounded-[28px]"><Photo k="violonEtui" alt="Violon en étui" w={1200} h={960} sizes="50vw" /></div>
          <div>
            <p className="kicker text-laiton-fonce">Location</p>
            <h2 className="display mt-4 text-5xl md:text-7xl">Louer avant <em className="text-laiton-fonce">d&apos;acheter.</em></h2>
            <p className="mt-6 max-w-lg text-ebene/70">Violons, guitares et trompettes d&apos;étude dès 15 000 FCFA par mois. Les loyers des 6 premiers mois sont déduits si vous achetez l&apos;instrument. Idéal pour les enfants qui grandissent : on échange la taille sans frais.</p>
            <div className="mt-8"><Bouton href="/contact">Demander une location</Bouton></div>
          </div>
        </div>
      </section>
    </>
  );
}
