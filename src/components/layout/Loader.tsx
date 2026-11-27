"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Embleme } from "@/components/ui/Logo";

const NOTES = ["Mi", "La", "Ré", "Sol", "Si", "Mi"];

/** Écran d'accordage : six cordes tendues, pincées une à une, puis le rideau se lève en six lames. */
export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [corde, setCorde] = useState(-1);
  const [hz, setHz] = useState(412);

  useEffect(() => {
    if (sessionStorage.getItem("sc-accorde")) {
      setVisible(false);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const timers: number[] = [];
    NOTES.forEach((_, i) => timers.push(window.setTimeout(() => setCorde(i), 450 + i * 260)));
    const start = performance.now();
    let raf = 0;
    const loop = (t: number) => {
      const p = Math.min(1, (t - start) / 2100);
      const e = 1 - Math.pow(1 - p, 3);
      setHz(Math.round(412 + (440 - 412) * e + Math.sin(t / 60) * (1 - e) * 6));
      if (p < 1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    timers.push(
      window.setTimeout(() => {
        sessionStorage.setItem("sc-accorde", "1");
        setVisible(false);
        document.documentElement.style.overflow = "";
      }, 2700)
    );
    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div className="fixed inset-0 z-[100] flex" exit={{ pointerEvents: "none" }} transition={{ duration: 1.2 }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="h-full flex-1 bg-ebene"
              initial={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.9, delay: i * 0.06, ease: [0.76, 0, 0.24, 1] }}
            />
          ))}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center text-velin"
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              <Embleme className="h-20 w-20 text-velin" id="loader" />
            </motion.div>
            <div className="mt-10 w-[min(560px,80vw)] space-y-[11px]">
              {NOTES.map((n, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className={`kicker w-8 text-right transition-colors duration-300 ${corde >= i ? "text-laiton" : "text-velin/30"}`}>{n}</span>
                  <svg viewBox="0 0 400 10" preserveAspectRatio="none" className="h-2.5 flex-1 overflow-visible">
                    <motion.path
                      stroke="currentColor"
                      strokeWidth={0.6 + (5 - i) * 0.25}
                      fill="none"
                      initial={{ pathLength: 0, d: "M0 5 Q200 5 400 5" }}
                      animate={{
                        pathLength: 1,
                        d: corde === i ? ["M0 5 Q200 -6 400 5", "M0 5 Q200 14 400 5", "M0 5 Q200 0 400 5", "M0 5 Q200 8 400 5", "M0 5 Q200 5 400 5"] : "M0 5 Q200 5 400 5",
                      }}
                      transition={{ pathLength: { duration: 0.7, delay: i * 0.05 }, d: { duration: 0.55 } }}
                      className={corde >= i ? "text-laiton-clair" : "text-velin/40"}
                    />
                  </svg>
                </div>
              ))}
            </div>
            <div className="kicker mt-10 flex items-center gap-3 text-velin/60">
              <span>Accordage</span>
              <span className="tabular-nums text-laiton">La {hz} Hz</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
