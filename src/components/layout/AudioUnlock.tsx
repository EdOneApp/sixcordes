"use client";
import { useEffect } from "react";
import { debloquer } from "@/lib/audio";
import { useSon } from "@/lib/store";

/**
 * Les navigateurs interdisent tout son avant une première interaction (clic, toucher, touche clavier).
 * On réveille le moteur audio dès ce premier geste, n'importe où sur la page : ensuite le simple survol des cordes sonne.
 */
export default function AudioUnlock() {
  const setPret = useSon((s) => s.setPret);
  useEffect(() => {
    const evts = ["pointerdown", "touchstart", "keydown"] as const;
    const go = () => {
      debloquer().then((ok) => {
        if (!ok) return;
        setPret();
        evts.forEach((e) => window.removeEventListener(e, go, true));
      });
    };
    evts.forEach((e) => window.addEventListener(e, go, { capture: true, passive: true }));
    return () => evts.forEach((e) => window.removeEventListener(e, go, true));
  }, [setPret]);
  return null;
}
