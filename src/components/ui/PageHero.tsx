import Photo from "@/components/ui/Photo";
import type { ImgKey } from "@/lib/media";
import { TitreCordes } from "@/components/ui/Reveal";

export default function PageHero({ kicker, titre, intro, image, children }: { kicker: string; titre: string; intro?: string; image?: ImgKey; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ebene pb-16 pt-40 text-velin md:pb-24 md:pt-48">
      {image && (
        <div className="absolute inset-0 opacity-40">
          <Photo k={image} alt="" priority w={2000} />
          <div className="absolute inset-0 bg-gradient-to-b from-ebene/60 via-ebene/70 to-ebene" />
        </div>
      )}
      <div className="relative mx-auto max-w-[1500px] px-6 md:px-10">
        <p className="kicker text-laiton">{kicker}</p>
        <TitreCordes as="h1" texte={titre} className="display mt-5 max-w-5xl text-6xl md:text-8xl [--accent:var(--color-laiton)]" />
        {intro && <p className="mt-8 max-w-2xl text-lg text-velin/70">{intro}</p>}
        {children}
      </div>
      <div className="six-cordes absolute inset-x-0 bottom-0 text-laiton" />
    </section>
  );
}
