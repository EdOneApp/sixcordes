// Générateur historique de logos (archive non utilisée par Jiphi Music) (SVG vectorisés + PNG 4K) à partir des polices OFL.
// Usage : npm run brand
import opentype from "opentype.js";
import sharp from "sharp";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const font = (f) => opentype.parse(readFileSync(join(root, "scripts/fonts", f)).buffer);
const serif = font("InstrumentSerif-Regular.ttf");
const serifIt = font("InstrumentSerif-Italic.ttf");
const mono = font("IBMPlexMono-Medium.ttf");

export const C = {
  ebene: "#16110D",
  velin: "#F2EADC",
  laiton: "#C29A4B",
  laitonFonce: "#9C7428",
  palissandre: "#5B2A1E",
  epicea: "#E6CFA3",
};

const OUT = join(root, "brand-kit/logos");
const PUB = join(root, "brand-kit/legacy-public");
mkdirSync(OUT, { recursive: true });
mkdirSync(PUB, { recursive: true });

/* ---------- Emblème « La Rosace » ----------
   Cercle = rosace de la guitare / pavillon de la trompette vu de face.
   Six cordes en éventail du sillet au chevalet = l'âme de la maison.
   Les cordes « traversent » l'anneau (réserve), donnant la profondeur. */
function emblem(x, y, s, ring, strings, id) {
  // base 120x120
  const g = [];
  const cx = 60, cy = 63;
  const top = 14, bot = 106;
  const lines = [];
  for (let i = 0; i < 6; i++) {
    const t = i - 2.5;
    lines.push([cx + t * 3.2, top, cx + t * 8.4, bot]);
  }
  const maskLines = lines
    .map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#000" stroke-width="4" stroke-linecap="round"/>`)
    .join("");
  g.push(`<defs><mask id="m${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120"><rect width="120" height="120" fill="#fff"/>${maskLines}</mask></defs>`);
  g.push(`<g mask="url(#m${id})"><circle cx="${cx}" cy="${cy}" r="33" fill="none" stroke="${ring}" stroke-width="7.5"/><circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="${ring}" stroke-width="1.2"/></g>`);
  // sillet + chevalet
  g.push(`<rect x="${cx - 11}" y="${top - 3}" width="22" height="3.4" rx="1.7" fill="${strings}"/>`);
  g.push(`<rect x="${cx - 25}" y="${bot - 1}" width="50" height="4.4" rx="2.2" fill="${strings}"/>`);
  g.push(
    lines
      .map(([x1, y1, x2, y2], i) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${strings}" stroke-width="${(1.05 + (5 - i) * 0.16).toFixed(2)}" stroke-linecap="round"/>`)
      .join("")
  );
  return `<g transform="translate(${x} ${y}) scale(${s / 120})">${g.join("")}</g>`;
}

function textPath(f, str, size, x, y, tracking = 0) {
  if (!tracking) {
    const p = f.getPath(str, x, y, size);
    return { d: p.toPathData(2), w: f.getAdvanceWidth(str, size) };
  }
  let cx = x;
  const ds = [];
  for (const ch of str) {
    const p = f.getPath(ch, cx, y, size);
    ds.push(p.toPathData(2));
    cx += f.getAdvanceWidth(ch, size) + tracking;
  }
  return { d: ds.join(""), w: cx - x - tracking };
}

function wordmark(x, y, size, color, accent) {
  const a = textPath(serif, "Six ", size, x, y);
  const b = textPath(serifIt, "Cordes", size, x + a.w, y);
  return { svg: `<path d="${a.d}" fill="${color}"/><path d="${b.d}" fill="${accent}"/>`, w: a.w + b.w };
}

function tagline(x, y, size, color, str = "MAISON DES INSTRUMENTS · ABIDJAN") {
  const t = textPath(mono, str, size, x, y, size * 0.32);
  return { svg: `<path d="${t.d}" fill="${color}"/>`, w: t.w };
}

const svgWrap = (w, h, body, bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : ""}${body}</svg>`;

function horizontal(p) {
  const H = 200;
  const em = emblem(0, 0, H, p.ring, p.strings, "h" + p.name);
  const wm = wordmark(H + 34, 128, 118, p.word, p.accent);
  const tg = tagline(H + 40, 170, 17, p.tag);
  const w = Math.ceil(H + 40 + Math.max(wm.w, tg.w) + 10);
  return svgWrap(w, H, em + wm.svg + tg.svg, p.bg);
}

function stacked(p) {
  const W = 620;
  const em = emblem(W / 2 - 110, 0, 220, p.ring, p.strings, "s" + p.name);
  const probe = wordmark(0, 0, 130, p.word, p.accent);
  const wm = wordmark((W - probe.w) / 2, 330, 130, p.word, p.accent);
  const tp = tagline(0, 0, 18, p.tag);
  const tg = tagline((W - tp.w) / 2, 380, 18, p.tag);
  return svgWrap(W, 400, em + wm.svg + tg.svg, p.bg);
}

function emblemOnly(p, pad = 0) {
  const S = 120 + pad * 2;
  return svgWrap(S, S, emblem(pad, pad, 120, p.ring, p.strings, "e" + p.name), p.bg);
}

function wordOnly(p) {
  const probe = wordmark(0, 0, 160, p.word, p.accent);
  const w = Math.ceil(probe.w + 8);
  return svgWrap(w, 170, wordmark(4, 128, 160, p.word, p.accent).svg, p.bg);
}

const variants = [
  { name: "principal", ring: C.laiton, strings: C.velin, word: C.velin, accent: C.laiton, tag: C.epicea },        // sur fond sombre
  { name: "clair", ring: C.laitonFonce, strings: C.ebene, word: C.ebene, accent: C.laitonFonce, tag: C.palissandre }, // sur fond clair
  { name: "mono-noir", ring: C.ebene, strings: C.ebene, word: C.ebene, accent: C.ebene, tag: C.ebene },
  { name: "mono-blanc", ring: "#FFFFFF", strings: "#FFFFFF", word: "#FFFFFF", accent: "#FFFFFF", tag: "#FFFFFF" },
];

async function save(name, svg, pngWidth = 3840) {
  writeFileSync(join(OUT, `${name}.svg`), svg);
  await sharp(Buffer.from(svg), { density: 600 }).resize({ width: pngWidth }).png().toFile(join(OUT, `${name}-4k.png`));
}

for (const v of variants) {
  await save(`six-cordes-horizontal-${v.name}`, horizontal(v));
  await save(`six-cordes-vertical-${v.name}`, stacked(v));
  await save(`six-cordes-embleme-${v.name}`, emblemOnly(v), 2048);
  await save(`six-cordes-wordmark-${v.name}`, wordOnly(v));
}

// Pour le site
writeFileSync(join(PUB, "logo-horizontal-principal.svg"), horizontal(variants[0]));
writeFileSync(join(PUB, "logo-horizontal-clair.svg"), horizontal(variants[1]));
writeFileSync(join(PUB, "logo-vertical-principal.svg"), stacked(variants[0]));
writeFileSync(join(PUB, "logo-vertical-clair.svg"), stacked(variants[1]));
writeFileSync(join(PUB, "embleme-principal.svg"), emblemOnly(variants[0]));
writeFileSync(join(PUB, "embleme-clair.svg"), emblemOnly(variants[1]));

// Icônes d'application (fond ébène)
const app = svgWrap(160, 160, `<rect width="160" height="160" rx="36" fill="${C.ebene}"/>` + emblem(14, 14, 132, C.laiton, C.velin, "app"));
await sharp(Buffer.from(app), { density: 400 }).resize(512).png().toFile(join(root, "src/app/icon.png"));
await sharp(Buffer.from(svgWrap(160, 160, `<rect width="160" height="160" fill="${C.ebene}"/>` + emblem(14, 14, 132, C.laiton, C.velin, "ap2"))), { density: 400 }).resize(180).png().toFile(join(root, "src/app/apple-icon.png"));
writeFileSync(join(OUT, "six-cordes-app-icon.svg"), app);
await sharp(Buffer.from(app), { density: 600 }).resize(1024).png().toFile(join(OUT, "six-cordes-app-icon-1024.png"));

// Image de partage (Open Graph)
const ogBody =
  `<rect width="1200" height="630" fill="${C.ebene}"/>` +
  Array.from({ length: 6 }, (_, i) => `<line x1="0" y1="${150 + i * 66}" x2="1200" y2="${150 + i * 66}" stroke="${C.laiton}" stroke-opacity="${0.08 + i * 0.02}" stroke-width="${2.4 - i * 0.25}"/>`).join("") +
  emblem(110, 175, 280, C.laiton, C.velin, "og") +
  wordmark(440, 330, 140, C.velin, C.laiton).svg +
  tagline(448, 392, 22, C.epicea).svg +
  tagline(448, 470, 20, C.laiton, "GUITARES · VIOLONS · TROMPETTES").svg;
await sharp(Buffer.from(svgWrap(1200, 630, ogBody)), { density: 200 }).resize(1200, 630).jpeg({ quality: 90 }).toFile(join(root, "src/app/opengraph-image.jpg"));
writeFileSync(join(OUT, "six-cordes-og.svg"), svgWrap(1200, 630, ogBody));

console.log("Kit de logos généré dans brand-kit/logos et public/brand");
