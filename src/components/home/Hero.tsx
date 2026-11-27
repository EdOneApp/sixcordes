"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Hand } from "lucide-react";
import { debloquer } from "@/lib/audio";
import CordesInteractives from "./CordesInteractives";
import { Bouton } from "@/components/ui/Boutons";
import { video, photo, IMG } from "@/lib/media";
import { useSon } from "@/lib/store";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yVid = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const yTxt = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const { actif, pret, activer } = useSon();

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[680px] overflow-hidden bg-ebene text-velin">
      <motion.div style={{ y: yVid }} className="absolute inset-0">
        <video
          className="h-full w-full object-cover opacity-45"
          src={video("cordes")}
          poster={photo(IMG.rosaceCordes, 1800)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,transparent_0%,rgba(22,17,13,.55)_55%,#16110D_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ebene/70 via-transparent to-ebene" />
      </motion.div>

      <CordesInteractives top={0.6} ecart={0.042} />

      <motion.div style={{ y: yTxt, opacity: fade }} className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1500px] flex-col px-6 pt-32 md:px-10 md:pt-40">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }} className="kicker text-laiton">
          Guitares · Violons · Trompettes — Abidjan
        </motion.p>
        <h1 className="display mt-6 text-[17vw] leading-[0.82] md:text-[10.5vw]">
          {["Trouvez", "votre *voix.*"].map((l, i) => (
            <span key={i} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.3, delay: 0.2 + i * 0.12, ease }}
                dangerouslySetInnerHTML={{ __html: l.replace(/\*(.+?)\*/, '<em class="text-laiton">$1</em>') }}
              />
            </span>
          ))}
        </h1>

        <div className="mt-auto grid gap-8 pb-10 md:grid-cols-12 md:items-end md:pb-12">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 1, ease }} className="max-w-md text-base text-velin/75 md:col-span-5 md:text-lg">
            Une maison d&apos;instruments où chaque guitare, violon et trompette passe par l&apos;atelier avant d&apos;arriver entre vos mains.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95, duration: 1, ease }} className="pointer-events-auto flex flex-wrap gap-3 md:col-span-7 md:justify-end">
            <Bouton href="/catalogue" variante="clair">Explorer le catalogue</Bouton>
            <Bouton href="/contact" variante="ligne" className="text-velin">Réserver un essai</Bouton>
          </motion.div>
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8, ease }}
        onClick={async () => {
          activer();
          await debloquer();
          window.dispatchEvent(new Event("sc-strum"));
        }}
        className="group absolute left-1/2 top-[61.5%] z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-laiton/50 bg-ebene/70 py-2.5 pl-2.5 pr-5 text-sm text-velin shadow-[0_0_40px_-8px_rgba(194,154,75,.6)] backdrop-blur-md transition hover:border-laiton hover:bg-ebene/90 md:left-auto md:right-10 md:top-[calc(60%-68px)] md:translate-x-0"
        aria-label="Touchez les cordes pour jouer"
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-laiton text-ebene">
          <span className="absolute inset-0 animate-ping rounded-full bg-laiton/60" />
          <Hand className="relative h-4 w-4 transition-transform group-hover:-rotate-12" />
        </span>
        <span className="whitespace-nowrap">
          {!actif ? "Son coupé — touchez pour le réactiver" : pret ? "Grattez les cordes pour jouer" : "Touchez les cordes pour jouer"}
        </span>
      </motion.button>
    </section>
  );
}
