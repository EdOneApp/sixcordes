import { Suspense } from "react";
import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import CatalogueClient from "@/components/catalog/CatalogueClient";

export const metadata: Metadata = { title: "Catalogue", description: "Guitares, violons, trompettes et accessoires, réglés en atelier à Abidjan." };

export default function Catalogue() {
  return (
    <>
      <PageHero kicker="Le catalogue" titre="Tous nos *instruments.*" intro="Filtrez par famille, niveau, marque ou budget. Ajoutez vos favoris à votre sélection pour recevoir un devis ou réserver un essai en boutique." image="boutiqueMur" />
      <Suspense fallback={<div className="min-h-screen bg-papier" />}>
        <CatalogueClient />
      </Suspense>
    </>
  );
}
