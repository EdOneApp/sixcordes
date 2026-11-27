import Hero from "@/components/home/Hero";
import Familles from "@/components/home/Familles";
import { Atelier, Chiffres, Engagements, GalerieApercu, Manifeste, Marquee, Selection, Visite } from "@/components/home/Sections";

export default function Accueil() {
  return (
    <>
      <Hero />
      <Marquee />
      <Manifeste />
      <Familles />
      <Selection />
      <Atelier />
      <Chiffres />
      <GalerieApercu />
      <Engagements />
      <Visite />
    </>
  );
}
