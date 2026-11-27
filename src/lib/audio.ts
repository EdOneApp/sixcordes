"use client";
// Petit moteur sonore 100 % synthétisé (aucun fichier audio, donc aucune question de droits).
// Cordes pincées : algorithme Karplus-Strong. Archet : dents de scie filtrées + vibrato. Cuivre : synthèse soustractive.
import type { Accord } from "./data";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
const cache = new Map<string, AudioBuffer>();

function audio() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.55;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

/** À appeler pendant un geste utilisateur : crée et réveille le contexte audio. */
export function debloquer() {
  const c = audio();
  return c ? c.resume().then(() => c.state === "running") : Promise.resolve(false);
}

/** Vrai si le navigateur laisse jouer le son (après la première interaction). */
export function estPret() {
  return !!ctx && ctx.state === "running";
}

export const NOTES: Record<Accord, number[]> = {
  guitare: [82.41, 110.0, 146.83, 196.0, 246.94, 329.63],
  basse: [41.2, 55.0, 73.42, 98.0],
  ukulele: [392.0, 261.63, 329.63, 440.0],
  violon: [196.0, 293.66, 440.0, 659.25],
  alto: [130.81, 196.0, 293.66, 440.0],
  violoncelle: [65.41, 98.0, 146.83, 220.0],
  trompette: [233.08, 349.23, 466.16, 587.33],
};

export const NOMS: Record<Accord, string[]> = {
  guitare: ["Mi", "La", "Ré", "Sol", "Si", "Mi"],
  basse: ["Mi", "La", "Ré", "Sol"],
  ukulele: ["Sol", "Do", "Mi", "La"],
  violon: ["Sol", "Ré", "La", "Mi"],
  alto: ["Do", "Sol", "Ré", "La"],
  violoncelle: ["Do", "Sol", "Ré", "La"],
  trompette: ["Si♭", "Fa", "Si♭", "Ré"],
};

function pluckBuffer(c: AudioContext, freq: number, brightness = 0.5, decay = 0.996, dur = 3) {
  const key = `${freq}-${brightness}-${decay}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const sr = c.sampleRate;
  const len = Math.floor(sr * dur);
  const buf = c.createBuffer(1, len, sr);
  const out = buf.getChannelData(0);
  const N = Math.max(2, Math.round(sr / freq));
  const ring = new Float32Array(N);
  let prev = 0;
  for (let i = 0; i < N; i++) {
    const r = Math.random() * 2 - 1;
    prev = prev + brightness * (r - prev); // bruit filtré = attaque plus ou moins brillante
    ring[i] = prev;
  }
  let idx = 0;
  for (let i = 0; i < len; i++) {
    const a = ring[idx];
    const b = ring[(idx + 1) % N];
    const v = decay * 0.5 * (a + b);
    out[i] = a;
    ring[idx] = v;
    idx = (idx + 1) % N;
  }
  cache.set(key, buf);
  return buf;
}

export function pincer(freq: number, opts: { gain?: number; brightness?: number; when?: number; pan?: number } = {}) {
  const c = audio();
  if (!c || !master) return;
  const src = c.createBufferSource();
  src.buffer = pluckBuffer(c, freq, opts.brightness ?? 0.55, freq < 70 ? 0.998 : 0.996);
  const g = c.createGain();
  g.gain.value = opts.gain ?? 0.5;
  const p = c.createStereoPanner();
  p.pan.value = opts.pan ?? 0;
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 5200;
  src.connect(lp).connect(g).connect(p).connect(master);
  src.start(c.currentTime + (opts.when ?? 0));
}

export function archet(freq: number, dur = 1.6, when = 0) {
  const c = audio();
  if (!c || !master) return;
  const t = c.currentTime + when;
  const osc = c.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.value = freq;
  const vib = c.createOscillator();
  vib.frequency.value = 5.6;
  const vibG = c.createGain();
  vibG.gain.setValueAtTime(0, t);
  vibG.gain.linearRampToValueAtTime(freq * 0.006, t + 0.45);
  vib.connect(vibG).connect(osc.frequency);
  const body1 = c.createBiquadFilter();
  body1.type = "peaking"; body1.frequency.value = 450; body1.Q.value = 1.4; body1.gain.value = 7;
  const body2 = c.createBiquadFilter();
  body2.type = "peaking"; body2.frequency.value = 2800; body2.Q.value = 1.2; body2.gain.value = 5;
  const lp = c.createBiquadFilter();
  lp.type = "lowpass"; lp.frequency.value = 4200;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.16, t + 0.18);
  g.gain.setValueAtTime(0.16, t + dur - 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(body1).connect(body2).connect(lp).connect(g).connect(master);
  osc.start(t); vib.start(t);
  osc.stop(t + dur + 0.05); vib.stop(t + dur + 0.05);
}

export function souffle(freq: number, dur = 0.9, when = 0) {
  const c = audio();
  if (!c || !master) return;
  const t = c.currentTime + when;
  const o1 = c.createOscillator(); o1.type = "sawtooth"; o1.frequency.value = freq;
  const o2 = c.createOscillator(); o2.type = "square"; o2.frequency.value = freq * 1.002;
  const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.Q.value = 3;
  lp.frequency.setValueAtTime(freq * 1.5, t);
  lp.frequency.exponentialRampToValueAtTime(freq * 9, t + 0.09);
  lp.frequency.exponentialRampToValueAtTime(freq * 5, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.18, t + 0.05);
  g.gain.setValueAtTime(0.15, t + dur - 0.15);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  const m2 = c.createGain(); m2.gain.value = 0.35;
  o1.connect(lp); o2.connect(m2).connect(lp);
  lp.connect(g).connect(master);
  o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
}

/** Joue l'accord à vide de l'instrument (« Écouter l'accord » sur les fiches produit). */
export function jouerAccord(accord: Accord) {
  const notes = NOTES[accord];
  if (accord === "trompette") {
    notes.forEach((f, i) => souffle(f, 0.55, i * 0.32));
    return 1.6;
  }
  if (accord === "violon" || accord === "alto" || accord === "violoncelle") {
    notes.forEach((f, i) => archet(f, 1.1, i * 0.7));
    return notes.length * 0.7 + 0.5;
  }
  notes.forEach((f, i) => pincer(f, { when: i * 0.045, gain: 0.45, pan: (i / (notes.length - 1)) * 0.8 - 0.4, brightness: accord === "basse" ? 0.3 : 0.6 }));
  return 2;
}

export function jouerNote(accord: Accord, i: number) {
  const f = NOTES[accord][i];
  if (accord === "trompette") souffle(f, 0.7);
  else if (accord === "violon" || accord === "alto" || accord === "violoncelle") archet(f, 1.2);
  else pincer(f, { gain: 0.6 });
}
