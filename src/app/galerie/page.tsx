import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import GalerieClient from "@/components/gallery/GalerieClient";

export const metadata: Metadata = { title: "Galerie", description: "Jiphi Music en images : instruments, prestations et formations." };

export default function Galerie() {
  return (
    <>
      <PageHero kicker="Galerie" titre="Le bois, le laiton, *la lumière.*" intro="Les instruments, les prestations musicales et les formations de Jiphi Music à Abidjan." />
      <div className="bg-ebene pt-10" />
      <GalerieClient />
    </>
  );
}
