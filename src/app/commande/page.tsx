import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import CommandeClient from "./CommandeClient";

export const metadata: Metadata = { title: "Valider ma commande", description: "Renseignez vos coordonnées et envoyez votre commande à Jiphi Music." };

export default function Commande() {
  return <><PageHero kicker="Boutique · Commande" titre="Finaliser votre *commande.*" intro="Indiquez vos coordonnées. Votre récapitulatif sera transmis à Jiphi Music sur WhatsApp." /><section className="bg-velin px-5 py-14 md:px-10 md:py-20"><CommandeClient /></section></>;
}
