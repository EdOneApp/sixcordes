import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Photo from "@/components/ui/Photo";
import PageHero from "@/components/ui/PageHero";
import ProductCard from "@/components/catalog/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { Bouton } from "@/components/ui/Boutons";
import { FAMILLES, getFamille, produitsDe } from "@/lib/data";

export function generateStaticParams() {
  return FAMILLES.map((f) => ({ famille: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ famille: string }> }): Promise<Metadata> {
  const f = getFamille((await params).famille);
  return f ? { title: f.nom, description: f.intro } : {};
}

export default async function Univers({ params }: { params: Promise<{ famille: string }> }) {
  const f = getFamille((await params).famille);
  if (!f) notFound();
  const produits = produitsDe(f.slug);
  const autres = FAMILLES.filter((x) => x.slug !== f.slug);
  return (
    <>
      <PageHero kicker={`${f.numero} — ${f.note}`} titre={`${f.nom.split(" ")[0]}, *${f.accroche.replace(/\.$/, "").toLowerCase()}.*`} intro={f.intro} image={f.ambiance} />

      <section className="bg-papier px-6 py-24 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <p className="kicker text-laiton-fonce">Choisir sa voix</p>
          <div className={`mt-10 grid gap-4 md:gap-6 ${f.types.length > 3 ? "md:grid-cols-3 lg:grid-cols-5" : "md:grid-cols-3"}`}>
            {f.types.map((t, i) => (
              <Reveal key={t.nom} delay={i * 0.07}>
                <Link href={`/catalogue?famille=${f.slug}&type=${encodeURIComponent(t.nom)}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[24px]">
                    <Photo k={t.image} alt={t.nom} w={700} h={930} sizes="(min-width:1024px) 25vw, 100vw" className="transition-transform duration-[1.2s] group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ebene/80 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-velin">
                      <p className="display text-4xl">{t.nom}</p>
                      <p className="mt-2 text-sm text-velin/75">{t.description}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-velin px-6 py-24 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="display text-5xl md:text-7xl">{produits.length} modèles <em className="text-laiton-fonce">en rayon.</em></h2>
            <Bouton href={`/catalogue?famille=${f.slug}`} variante="ligne">Filtrer dans le catalogue</Bouton>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
            {produits.map((p, i) => <Reveal key={p.slug} delay={(i % 4) * 0.06}><ProductCard p={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="bg-ebene px-6 py-24 text-velin md:px-10">
        <div className="mx-auto grid max-w-[1500px] gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="kicker text-laiton">Bien choisir</p>
            <h2 className="display mt-4 text-5xl md:text-6xl">Les conseils <em className="text-laiton">de l&apos;équipe.</em></h2>
          </div>
          <div className="md:col-span-8">
            {f.guide.map((g) => (
              <details key={g.q} className="group border-b border-velin/15 py-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-6 font-serif text-2xl md:text-3xl">
                  {g.q}
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-velin/20 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-2xl text-velin/70">{g.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-papier px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-[1500px] gap-4 md:grid-cols-3 md:gap-6">
          {autres.map((a) => (
            <Link key={a.slug} href={`/univers/${a.slug}`} className="group relative block aspect-[16/11] overflow-hidden rounded-[24px]">
              <Photo k={a.cover} alt={a.nom} w={900} sizes="33vw" className="transition-transform duration-[1.2s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-ebene/45 transition group-hover:bg-ebene/30" />
              <div className="absolute inset-0 flex items-end justify-between p-6 text-velin">
                <p className="display text-5xl">{a.nom}</p>
                <span className="kicker">{a.numero}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
