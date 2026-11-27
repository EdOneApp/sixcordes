"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Volume2 } from "lucide-react";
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
  const { actif, activer } = useSon();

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
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        onClick={activer}
        className="absolute right-6 top-[52%] z-20 hidden items-center gap-3 rounded-full border border-velin/15 bg-ebene/40 px-4 py-2 text-xs text-velin/80 backdrop-blur md:right-10 md:flex"
      >
        <Volume2 className="h-3.5 w-3.5 text-laiton" />
        {actif ? "Passez la souris sur les cordes" : "Activez le son, puis grattez les cordes"}
      </motion.button>
    </section>
  );
}
