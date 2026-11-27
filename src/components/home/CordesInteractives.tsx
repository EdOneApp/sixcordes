"use client";
import { useEffect, useRef } from "react";
import { pincer, NOTES, estPret } from "@/lib/audio";
import { useSon } from "@/lib/store";

type Corde = { y: number; amp: number; pos: number; t: number; freq: number; epaisseur: number };

const NOMS = ["Mi", "La", "Ré", "Sol", "Si", "Mi"];

/**
 * Six cordes tendues sur toute la largeur du hero.
 * Passer la souris (ou le doigt) à travers une corde la pince : vibration visuelle + son Karplus-Strong si le son est activé.
 */
export default function CordesInteractives({ top = 0.56, ecart = 0.045, autoStrum = true }: { top?: number; ecart?: number; autoStrum?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const actif = useSon((s) => s.actif);
  const actifRef = useRef(actif);
  actifRef.current = actif;

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0, dpr = 1;
    const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-plex").trim() || "monospace";
    const cordes: Corde[] = NOMS.map((_, i) => ({ y: 0, amp: 0, pos: 0.5, t: 0, freq: 9 + (5 - i) * 0.0 + i * 1.7, epaisseur: 0.8 + (5 - i) * 0.42 }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const mobile = w < 768;
      const t0 = mobile ? 0.43 : top, e0 = mobile ? 0.034 : ecart;
      cordes.forEach((c, i) => (c.y = h * t0 + i * h * e0));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const pluck = (i: number, x: number, force: number) => {
      const c = cordes[i];
      c.amp = Math.min(22, Math.max(c.amp, 6 + force * 16));
      c.pos = Math.min(0.92, Math.max(0.08, x / w));
      c.t = 0;
      if (actifRef.current && estPret()) pincer(NOTES.guitare[5 - i], { gain: 0.25 + force * 0.3, pan: c.pos * 1.4 - 0.7, brightness: 0.4 + force * 0.4 });
    };

    let px = -1, py = -1, pt = 0;
    const move = (x: number, y: number) => {
      const r = canvas.getBoundingClientRect();
      x -= r.left; y -= r.top;
      const now = performance.now();
      if (py >= 0) {
        const v = Math.min(1, Math.hypot(x - px, y - py) / Math.max(1, now - pt) / 2.5);
        cordes.forEach((c, i) => {
          if ((py - c.y) * (y - c.y) < 0 && x > 0 && x < w) pluck(i, x, v);
        });
      }
      px = x; py = y; pt = now;
    };
    const onMouse = (e: PointerEvent) => move(e.clientX, e.clientY);
    const onLeave = () => { py = -1; };
    window.addEventListener("pointermove", onMouse, { passive: true });
    canvas.parentElement?.addEventListener("pointerleave", onLeave);

    // Bouton flottant « Touchez les cordes pour jouer » : gratte les six cordes, avec le son
    const strum = () => cordes.forEach((_, k) => timers.push(window.setTimeout(() => pluck(5 - k, w * (0.35 + k * 0.05), 0.55), k * 55)));
    window.addEventListener("sc-strum", strum);

    // Petit arpège d'accueil, visuel seulement (le navigateur bloque le son avant interaction)
    const timers: number[] = [];
    if (autoStrum) {
      const delay = sessionStorage.getItem("sc-accorde") ? 600 : 3000;
      cordes.forEach((_, i) => timers.push(window.setTimeout(() => {
        const c = cordes[5 - i];
        c.amp = 9; c.pos = 0.3 + i * 0.07; c.t = 0;
      }, delay + i * 90)));
    }

    let raf = 0, last = performance.now(), visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      cordes.forEach((c, i) => {
        c.t += dt;
        const A = c.amp * Math.exp(-c.t * 2.2);
        if (A < 0.05) c.amp = 0;
        const glow = Math.min(1, A / 10);
        ctx.beginPath();
        const steps = 120;
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          let y = 0;
          if (A > 0.05) {
            for (let n = 1; n <= 4; n++) {
              y += (1 / (n * n)) * Math.sin(n * Math.PI * c.pos) * Math.sin(n * Math.PI * u) * Math.cos(2 * Math.PI * c.freq * n * c.t);
            }
            y *= A * 1.3;
          }
          const X = u * w;
          if (s === 0) ctx.moveTo(X, c.y + y); else ctx.lineTo(X, c.y + y);
        }
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, `rgba(220,189,124,${0.15 + glow * 0.4})`);
        g.addColorStop(0.5, `rgba(${Math.round(230 + 12 * glow)},${Math.round(215 - 10 * glow)},${Math.round(180 - 60 * glow)},${0.55 + glow * 0.45})`);
        g.addColorStop(1, `rgba(220,189,124,${0.15 + glow * 0.4})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = c.epaisseur;
        ctx.shadowColor = `rgba(194,154,75,${glow * 0.9})`;
        ctx.shadowBlur = 14 * glow;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.font = `500 10px ${mono}, monospace`;
        ctx.fillStyle = `rgba(242,234,220,${0.35 + glow * 0.6})`;
        ctx.fillText(NOMS[i].toUpperCase(), 18, c.y - 6);
      });
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      timers.forEach(clearTimeout);
      window.removeEventListener("pointermove", onMouse);
      window.removeEventListener("sc-strum", strum);
      canvas.parentElement?.removeEventListener("pointerleave", onLeave);
    };
  }, [top, ecart, autoStrum]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full touch-pan-y" aria-hidden />;
}
