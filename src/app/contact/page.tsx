import type { Metadata } from "next";
import { MapPin, Phone, Mail } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import FormulaireContact from "@/components/ui/FormulaireContact";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Contacter Jiphi Music à Abidjan pour une commande, prestation ou formation." };

export default function Contact() {
  return (
    <>
      <PageHero kicker="Contact Jiphi Music" titre="Parlons *musique.*" intro="Une question sur la boutique, une prestation ou une formation ? Contactez-nous directement." />
      <section className="bg-papier px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-4">
            {[
              { i: MapPin, t: "Ville", v: SITE.ville },
              { i: Phone, t: "Téléphone & WhatsApp", v: SITE.telephone },
              { i: Mail, t: "E-mail", v: SITE.email },
            ].map(({ i: I, t, v }) => (
              <div key={t} className="flex gap-5 border-b border-ebene/10 pb-8">
                <I className="mt-1 h-5 w-5 shrink-0 text-laiton-fonce" strokeWidth={1.5} />
                <div>
                  <p className="kicker text-ebene/50">{t}</p>
                  <p className="mt-2 font-serif text-2xl leading-snug">{v}</p>
                </div>
              </div>
            ))}
            <a href={waLink("Bonjour Jiphi Music, je souhaite obtenir des renseignements.")} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-ebene px-5 py-3 text-sm text-velin">Nous écrire sur WhatsApp</a>
          </div>
          <div className="lg:col-span-8">
            <p className="kicker text-laiton-fonce">Écrivez-nous</p>
            <h2 className="display mt-4 mb-10 text-5xl md:text-6xl">Une question, <em className="text-laiton-fonce">un projet ?</em></h2>
            <FormulaireContact />
          </div>
        </div>
      </section>
    </>
  );
}
