import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SuiviClient from "./SuiviClient";

export const metadata: Metadata = { title: "Suivi de commande", description: "Consultez l'état de votre commande Jiphi Music." };

export default function Suivi() { return <><PageHero kicker="Jiphi Music · Boutique" titre="Suivre ma *commande.*" intro="Retrouvez son statut à l’aide de la référence envoyée lors de votre commande." /><section className="bg-velin px-5 py-14 md:px-10 md:py-20"><SuiviClient /></section></>; }
