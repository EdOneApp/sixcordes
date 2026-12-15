import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos de Jiphi Music",
  description: "Découvrez Jiphi Music : vente d’instruments, prestations musicales et formations à Abidjan.",
};

export default function APropos() {
  return (
    <div className="bg-papier pt-28">
      <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-16 md:grid-cols-2 md:px-10 md:py-24">
        <div>
          <p className="kicker text-laiton-fonce">Jiphi Music · Abidjan</p>
          <h1 className="display mt-6 text-6xl leading-[.98] md:text-8xl">La musique,<br /><em className="text-laiton-fonce">notre langage.</em></h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-ebene/65">Jiphi Music rassemble la vente d’instruments, les prestations musicales en direct et la formation. L’équipe vous accompagne pour choisir un instrument, préparer un événement ou progresser en musique.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={waLink("Bonjour Jiphi Music, parlons de mon projet.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ebene px-6 py-3.5 text-sm text-velin">Contacter l’équipe <ArrowUpRight className="h-4 w-4" /></a>
            <Link href="/prestations" className="inline-flex items-center rounded-full border border-ebene/15 px-6 py-3.5 text-sm">Découvrir les prestations</Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[540px] overflow-hidden rounded-[32px] bg-white shadow-[0_25px_90px_-50px_rgba(22,17,13,.55)]">
          <Image src="/brand/jiphi-music.jpeg" alt="Logo Jiphi Music — son, talent, passion" width={1083} height={1083} className="h-auto w-full" priority />
        </div>
      </section>
      <section className="bg-ebene px-6 py-16 text-velin md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-3">
          <div><p className="kicker text-laiton">01 · Boutique</p><h2 className="display mt-4 text-4xl">Des instruments pour jouer.</h2><p className="mt-4 text-sm leading-relaxed text-velin/60">Parcourez les instruments et accessoires proposés par Jiphi Music.</p><Link href="/catalogue" className="mt-5 inline-flex items-center gap-2 text-sm">Visiter la boutique <ArrowUpRight className="h-4 w-4" /></Link></div>
          <div><p className="kicker text-laiton">02 · Événements</p><h2 className="display mt-4 text-4xl">La musique en direct.</h2><p className="mt-4 text-sm leading-relaxed text-velin/60">Des prestations musicales pour vos cérémonies et événements.</p><Link href="/prestations" className="mt-5 inline-flex items-center gap-2 text-sm">Voir les prestations <ArrowUpRight className="h-4 w-4" /></Link></div>
          <div><p className="kicker text-laiton">03 · Formation</p><h2 className="display mt-4 text-4xl">Apprendre à son rythme.</h2><p className="mt-4 text-sm leading-relaxed text-velin/60">Formations et coaching musical adaptés à votre projet.</p><Link href="/formations" className="mt-5 inline-flex items-center gap-2 text-sm">Voir les formations <ArrowUpRight className="h-4 w-4" /></Link></div>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1400px] gap-8 px-6 py-16 md:grid-cols-3 md:px-10">
        <div className="md:col-span-2"><p className="kicker text-laiton-fonce">Nous joindre</p><h2 className="display mt-3 text-5xl">Un projet en tête ?</h2><p className="mt-4 text-ebene/60">Écrivez ou appelez Jiphi Music pour parler d’un instrument, d’une prestation ou d’une formation.</p></div>
        <div className="grid content-center gap-4 text-sm"><a className="flex items-center gap-3" href={`tel:${SITE.telephone.replaceAll(" ", "")}`}><Phone className="h-4 w-4 text-laiton-fonce" />{SITE.telephone}</a><a className="flex items-center gap-3" href={`mailto:${SITE.email}`}><Mail className="h-4 w-4 text-laiton-fonce" />{SITE.email}</a></div>
      </section>
    </div>
  );
}
