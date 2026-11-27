import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import GalerieClient from "@/components/gallery/GalerieClient";

export const metadata: Metadata = { title: "Galerie", description: "La boutique, l'atelier, la scène : Six Cordes en images." };

export default function Galerie() {
  return (
    <>
      <PageHero kicker="Galerie" titre="Le bois, le laiton, *la lumière.*" intro="La boutique, l'établi du luthier et les musiciens qui font vivre nos instruments." />
      <div className="bg-ebene pt-10" />
      <GalerieClient />
    </>
  );
}
