import { Suspense } from "react";
import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import CatalogueClient from "@/components/catalog/CatalogueClient";
import ApiCatalogue from "@/components/catalog/ApiCatalogue";

export const metadata: Metadata = { title: "Boutique d'instruments de musique", description: "Achetez guitares, violons, trompettes, claviers et accessoires chez Jiphi Music à Abidjan. Instruments neufs et d'occasion, réglés en atelier avant la vente." };

export default function Catalogue() {
  return (
    <>
      <PageHero kicker="Jiphi Music · Boutique" titre="Les instruments *de musique.*" intro="Parcourez la sélection et ajoutez vos choix au panier. Les disponibilités et tarifs seront confirmés par l’équipe." image="boutiqueMur" />
      {process.env.NEXT_PUBLIC_API_URL ? <ApiCatalogue /> : <><p className="bg-laiton/15 px-5 py-3 text-center text-xs text-ebene/70">Catalogue et prix de présentation en attente de validation par Jiphi Music.</p><Suspense fallback={<div className="min-h-screen bg-papier" />}><CatalogueClient /></Suspense></>}
    </>
  );
}
