import Link from "next/link";
import { Embleme } from "@/components/ui/Logo";
import { FAMILLES } from "@/lib/data";
import { SITE, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ebene text-velin">
      <div className="mx-auto max-w-[1500px] px-6 pt-24 md:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="kicker text-laiton">Venez essayer</p>
            <p className="display mt-5 text-5xl md:text-6xl">
              Un instrument se choisit <em className="text-laiton">avec les mains.</em>
            </p>
            <p className="mt-6 max-w-md text-velin/60">
              Salle d&apos;essai insonorisée, conseils de musiciens, réglage atelier offert. Passez nous voir à Cocody ou écrivez-nous sur WhatsApp.
            </p>
            <a href={waLink("Bonjour Six Cordes, j'aimerais des informations.")} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-laiton px-6 py-3.5 text-sm font-medium text-ebene transition hover:bg-laiton-clair">
              Écrire sur WhatsApp
            </a>
          </div>
          <div className="grid grid-cols-2 gap-10 text-sm md:col-span-7 md:grid-cols-3">
            <div>
              <p className="kicker mb-5 text-velin/40">Instruments</p>
              <ul className="space-y-3">
                {FAMILLES.map((f) => (
                  <li key={f.slug}><Link className="lien-souligne" href={`/univers/${f.slug}`}>{f.nom}</Link></li>
                ))}
                <li><Link className="lien-souligne" href="/catalogue">Tout le catalogue</Link></li>
              </ul>
            </div>
            <div>
              <p className="kicker mb-5 text-velin/40">La maison</p>
              <ul className="space-y-3">
                <li><Link className="lien-souligne" href="/atelier">Atelier & lutherie</Link></li>
                <li><Link className="lien-souligne" href="/atelier#cours">Cours de musique</Link></li>
                <li><Link className="lien-souligne" href="/galerie">Galerie</Link></li>
                <li><Link className="lien-souligne" href="/marque">Identité de marque</Link></li>
                <li><Link className="lien-souligne" href="/credits">Crédits photos</Link></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="kicker mb-5 text-velin/40">Boutique</p>
              <address className="not-italic leading-relaxed text-velin/80">
                {SITE.adresse}<br />{SITE.ville}
              </address>
              <p className="mt-4 text-velin/80">{SITE.telephone}<br />{SITE.email}</p>
              <ul className="mt-4 space-y-1 text-velin/60">
                {SITE.horaires.map(([j, h]) => (<li key={j}>{j} · {h}</li>))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="relative mt-24 select-none">
        <div className="six-cordes mx-6 text-laiton md:mx-10" />
        <div className="flex items-end justify-between gap-6 px-6 pb-6 pt-10 md:px-10">
          <p className="display whitespace-nowrap text-[17vw] leading-[0.75] text-velin/[0.07]">Six Cordes</p>
          <Embleme className="mb-2 hidden h-28 w-28 shrink-0 text-velin md:block" id="footer" />
        </div>
        <div className="flex flex-col justify-between gap-2 border-t border-velin/10 px-6 py-5 text-xs text-velin/40 md:flex-row md:px-10">
          <span>© {new Date().getFullYear()} Six Cordes — Maison des instruments, Abidjan.</span>
          <span>Guitares · Violons · Trompettes · Atelier de lutherie</span>
        </div>
      </div>
    </footer>
  );
}
