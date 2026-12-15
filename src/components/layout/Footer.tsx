import Link from "next/link";
import Image from "next/image";
import { SITE, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ebene text-velin">
      <div className="mx-auto max-w-[1500px] px-6 pt-24 md:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="kicker text-laiton">Jiphi Music · Abidjan</p>
            <p className="display mt-5 text-5xl md:text-6xl">
              La musique nous <em className="text-laiton">rassemble.</em>
            </p>
            <p className="mt-6 max-w-md text-velin/60">
              Instruments, prestations en direct et formations musicales. Écrivez-nous pour préparer votre projet.
            </p>
            <a href={waLink("Bonjour Jiphi Music, j'aimerais des informations.")} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-laiton px-6 py-3.5 text-sm font-medium text-ebene transition hover:bg-laiton-clair">
              Contacter Jiphi Music
            </a>
          </div>
          <div className="grid grid-cols-2 gap-10 text-sm md:col-span-7 md:grid-cols-3">
            <div>
              <p className="kicker mb-5 text-velin/40">Boutique</p>
              <ul className="space-y-3"><li><Link className="lien-souligne" href="/catalogue">Parcourir la boutique</Link></li><li><Link className="lien-souligne" href="/suivi">Suivre ma commande</Link></li><li><Link className="lien-souligne" href="/commande">Mon panier</Link></li></ul>
            </div>
            <div>
              <p className="kicker mb-5 text-velin/40">Nos activités</p>
              <ul className="space-y-3">
                <li><Link className="lien-souligne" href="/prestations">Prestations musicales</Link></li>
                <li><Link className="lien-souligne" href="/formations">Formation & coaching</Link></li>
                <li><Link className="lien-souligne" href="/galerie">Galerie</Link></li>
                <li><Link className="lien-souligne" href="/admin">Administration</Link></li>
                <li><Link className="lien-souligne" href="/credits">Crédits photos</Link></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="kicker mb-5 text-velin/40">Boutique</p>
              <address className="not-italic leading-relaxed text-velin/80">{SITE.ville}</address>
              <p className="mt-4 text-velin/80">{SITE.telephone}<br />{SITE.email}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative mt-24 select-none">
        <div className="six-cordes mx-6 text-laiton md:mx-10" />
        <div className="flex items-end justify-between gap-6 px-6 pb-6 pt-10 md:px-10">
          <p className="display whitespace-nowrap text-[17vw] leading-[0.75] text-velin/[0.07]">Jiphi Music</p>
          <Image src="/brand/jiphi-music.jpeg" alt="Logo Jiphi Music" width={112} height={112} className="mb-2 hidden h-28 w-28 shrink-0 rounded-full object-cover md:block" />
        </div>
        <div className="flex flex-col justify-between gap-2 border-t border-velin/10 px-6 py-5 text-xs text-velin/40 md:flex-row md:px-10">
          <span>© {new Date().getFullYear()} Jiphi Music — Abidjan.</span>
          <span>Vente · Prestations · Formations musicales</span>
        </div>
      </div>
    </footer>
  );
}
