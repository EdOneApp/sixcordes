import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import FormulaireContact from "@/components/ui/FormulaireContact";
import { mapsEmbed, mapsItineraire, SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Nous trouver", description: "Adresse, horaires et plan d'accès de la boutique Six Cordes à Abidjan." };

export default function Contact() {
  return (
    <>
      <PageHero kicker="Contact & accès" titre="Venez *essayer.*" intro="La meilleure façon de choisir un instrument, c'est de le tenir. Réservez un créneau dans notre salle d'essai, ou passez simplement." />
      <section className="bg-papier px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-4">
            {[
              { i: MapPin, t: "Adresse", v: <>{SITE.adresse}<br />{SITE.ville}</> },
              { i: Phone, t: "Téléphone & WhatsApp", v: SITE.telephone },
              { i: Mail, t: "E-mail", v: SITE.email },
              { i: Clock, t: "Horaires", v: <>{SITE.horaires.map(([j, h]) => <span key={j} className="block">{j} · {h}</span>)}</> },
            ].map(({ i: I, t, v }) => (
              <div key={t} className="flex gap-5 border-b border-ebene/10 pb-8">
                <I className="mt-1 h-5 w-5 shrink-0 text-laiton-fonce" strokeWidth={1.5} />
                <div>
                  <p className="kicker text-ebene/50">{t}</p>
                  <p className="mt-2 font-serif text-2xl leading-snug">{v}</p>
                </div>
              </div>
            ))}
            <p className="text-xs text-ebene/45">Coordonnées de démonstration, à remplacer par celles de la boutique.</p>
          </div>
          <div className="lg:col-span-8">
            <p className="kicker text-laiton-fonce">Écrivez-nous</p>
            <h2 className="display mt-4 mb-10 text-5xl md:text-6xl">Une question, <em className="text-laiton-fonce">un essai ?</em></h2>
            <FormulaireContact />
          </div>
        </div>
      </section>
      <section className="relative h-[70vh] min-h-[460px] bg-ebene">
        <iframe title="Plan d'accès Six Cordes — Google Maps" src={mapsEmbed} className="absolute inset-0 h-full w-full grayscale-[0.5] sepia-[0.3]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        <div className="absolute bottom-6 left-6 right-6 max-w-sm rounded-[24px] bg-ebene p-6 text-velin shadow-2xl md:left-10">
          <p className="kicker text-laiton">Six Cordes</p>
          <p className="mt-2 font-serif text-2xl">{SITE.adresse}</p>
          <a href={mapsItineraire} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-laiton px-5 py-3 text-sm text-ebene">
            <Navigation className="h-4 w-4" /> Itinéraire Google Maps
          </a>
        </div>
      </section>
    </>
  );
}
