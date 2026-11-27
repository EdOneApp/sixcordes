import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductView from "@/components/product/ProductView";
import ProductCard from "@/components/catalog/ProductCard";
import { getProduit, PRODUITS } from "@/lib/data";
import { photo, IMG } from "@/lib/media";

export function generateStaticParams() {
  return PRODUITS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduit((await params).slug);
  if (!p) return {};
  return { title: `${p.marque} ${p.nom}`, description: p.accroche, openGraph: { images: [photo(IMG[p.images[0]], 1200, 630)] } };
}

export default async function Fiche({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduit((await params).slug);
  if (!p) notFound();
  const proches = PRODUITS.filter((x) => x.famille === p.famille && x.slug !== p.slug).sort((a, b) => (a.type === p.type ? -1 : 0) - (b.type === p.type ? -1 : 0)).slice(0, 4);
  return (
    <>
      <div className="h-24 bg-ebene md:h-28" />
      <ProductView p={p} />
      <section className="bg-velin px-6 py-24 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <p className="kicker text-laiton-fonce">Dans la même famille</p>
          <h2 className="display mt-4 text-5xl md:text-7xl">Vous aimerez <em className="text-laiton-fonce">aussi.</em></h2>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
            {proches.map((x) => <ProductCard key={x.slug} p={x} />)}
          </div>
        </div>
      </section>
    </>
  );
}
