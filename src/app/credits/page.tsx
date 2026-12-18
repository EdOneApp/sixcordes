import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import index from "@/lib/unsplash-index.json";
import { IMG, VIDEOS } from "@/lib/media";

export const metadata: Metadata = { title: "Crédits photos & vidéos", description: "Sources et crédits des photos et vidéos utilisées sur le site Jiphi Music." };

type Entree = { author: string; profile: string; page: string };

export default function Credits() {
  const idx = index as Record<string, Entree>;
  const photos = Object.values(IMG).map((id) => ({ id, ...idx[`photo-${id}`] }));
  return (
    <>
      <PageHero kicker="Sources" titre="Crédits *photos & vidéos.*" intro="Toutes les images proviennent d'Unsplash (licence Unsplash, usage commercial autorisé, sans Unsplash+) et toutes les vidéos de Pexels (licence Pexels, usage commercial autorisé). Merci aux photographes." />
      <section className="bg-papier px-6 py-20 md:px-10">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="display text-4xl">Vidéos — Pexels</h2>
          <ul className="mt-6 divide-y divide-ebene/10 text-sm">
            {Object.values(VIDEOS).map((v) => (
              <li key={v.id} className="flex justify-between gap-4 py-3"><a className="lien-souligne" href={v.page} target="_blank" rel="noopener noreferrer">Vidéo {v.id}</a><span className="text-ebene/60">{v.author}</span></li>
            ))}
          </ul>
          <h2 className="display mt-16 text-4xl">Photos — Unsplash ({photos.length})</h2>
          <ul className="mt-6 grid gap-x-10 divide-y divide-ebene/10 text-sm md:grid-cols-2 md:divide-y-0">
            {photos.map((p) => (
              <li key={p.id} className="flex justify-between gap-4 border-ebene/10 py-2.5 md:border-b">
                <a className="lien-souligne truncate" href={p.page} target="_blank" rel="noopener noreferrer">{p.page?.split("/photos/")[1] ?? p.id}</a>
                <a className="shrink-0 text-ebene/60 hover:text-ebene" href={p.profile} target="_blank" rel="noopener noreferrer">{p.author}</a>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-xs text-ebene/50">Licences : unsplash.com/license · pexels.com/license. Polices Instrument Serif, Hanken Grotesk et IBM Plex Mono sous licence SIL OFL 1.1.</p>
        </div>
      </section>
    </>
  );
}
