/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Embleme } from "@/components/ui/Logo";
import Photo from "@/components/ui/Photo";
import { Guitar, Music2, Wrench, MapPin, ShoppingBag, Volume2 } from "lucide-react";

export const metadata: Metadata = { title: "Charte graphique", description: "Identité visuelle Six Cordes : logo, couleurs, typographies, usages." };

const COULEURS = [
  { nom: "Ébène", hex: "#16110D", role: "Fonds sombres, textes. La nuit de la salle de concert.", part: 40, clair: false },
  { nom: "Vélin", hex: "#F2EADC", role: "Fond principal, papier à musique ancien.", part: 30, clair: true },
  { nom: "Laiton", hex: "#C29A4B", role: "Accent signature : pavillons, frettes, détails.", part: 10, clair: false },
  { nom: "Laiton foncé", hex: "#9C7428", role: "Accent sur fond clair (contraste AA).", part: 5, clair: false },
  { nom: "Palissandre", hex: "#5B2A1E", role: "Bois de lutherie. Sections chaleureuses, atelier.", part: 10, clair: false },
  { nom: "Épicéa", hex: "#E6CFA3", role: "Table d'harmonie. Textes secondaires sur sombre.", part: 5, clair: true },
];

function rgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function cmjn(hex: string) {
  const [r, g, b] = rgb(hex).map((x) => x / 255);
  const k = 1 - Math.max(r, g, b);
  if (k === 1) return "0 · 0 · 0 · 100";
  return [(1 - r - k) / (1 - k), (1 - g - k) / (1 - k), (1 - b - k) / (1 - k), k].map((x) => Math.round(x * 100)).join(" · ");
}

function Section({ n, titre, children, sombre = false }: { n: string; titre: string; children: React.ReactNode; sombre?: boolean }) {
  return (
    <section className={`charte-page px-6 py-24 md:px-14 ${sombre ? "bg-ebene text-velin" : "bg-papier"}`}>
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-14 flex items-baseline gap-6 border-b border-current/15 pb-6">
          <span className="kicker text-laiton">{n}</span>
          <h2 className="display text-5xl md:text-7xl">{titre}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Charte() {
  return (
    <div className="charte">
      {/* Couverture */}
      <section className="charte-page relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-ebene px-6 pb-12 pt-36 text-velin md:px-14">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 space-y-[22px] opacity-20">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-px bg-laiton" style={{ height: 0.6 + (5 - i) * 0.35 }} />)}
        </div>
        <p className="kicker relative text-laiton">Charte graphique · Version 1.0 · 2026</p>
        <div className="relative flex flex-col items-start gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Embleme className="h-40 w-40 text-velin md:h-56 md:w-56" id="cv" />
            <h1 className="display mt-8 text-7xl md:text-[9rem]">Six <em className="text-laiton">Cordes</em></h1>
            <p className="kicker mt-4 text-epicea">Maison des instruments · Abidjan</p>
          </div>
          <p className="max-w-sm text-velin/60">Guide d&apos;identité visuelle : logotype, couleurs, typographies, images, ton et applications. À respecter sur tous les supports, imprimés comme numériques.</p>
        </div>
      </section>

      <Section n="01" titre="Le concept">
        <div className="grid gap-14 md:grid-cols-2">
          <div className="space-y-6 text-lg leading-relaxed text-ebene/80">
            <p><strong className="font-serif text-2xl font-normal text-ebene">La Rosace.</strong> L&apos;emblème réunit les trois familles de la boutique en un seul signe.</p>
            <p>Le <em className="text-laiton-fonce">cercle</em> est à la fois la rosace d&apos;une guitare et le pavillon d&apos;une trompette vu de face. Son double trait évoque les filets de marqueterie des luthiers.</p>
            <p>Les <em className="text-laiton-fonce">six cordes</em> partent du sillet et s&apos;ouvrent en éventail jusqu&apos;au chevalet, comme sur un manche. Elles passent <em>devant</em> l&apos;anneau, qui s&apos;efface à leur passage : la corde vibre, le reste se tait. Leur épaisseur décroît du Mi grave au Mi aigu.</p>
            <p>Le mot-symbole associe une romaine classique, élégante et lisible (« Six ») et son italique (« Cordes »), comme la main d&apos;un copiste sur une partition.</p>
          </div>
          <div className="relative flex aspect-square items-center justify-center rounded-[28px] bg-velin">
            <svg viewBox="0 0 120 120" className="absolute h-[80%] w-[80%] text-ebene/25" aria-hidden>
              {Array.from({ length: 13 }).map((_, i) => <line key={`v${i}`} x1={i * 10} y1="0" x2={i * 10} y2="120" stroke="currentColor" strokeWidth="0.2" />)}
              {Array.from({ length: 13 }).map((_, i) => <line key={`h${i}`} y1={i * 10} x1="0" y2={i * 10} x2="120" stroke="currentColor" strokeWidth="0.2" />)}
              <circle cx="60" cy="63" r="33" fill="none" stroke="#5B2A1E" strokeWidth="0.3" strokeDasharray="1 1" />
              <circle cx="60" cy="63" r="24" fill="none" stroke="#5B2A1E" strokeWidth="0.3" strokeDasharray="1 1" />
              <line x1="60" y1="0" x2="60" y2="120" stroke="#5B2A1E" strokeWidth="0.3" />
            </svg>
            <Embleme className="relative h-[80%] w-[80%] text-ebene" anneau="var(--color-laiton-fonce)" id="cons" />
            <div className="kicker absolute bottom-5 left-6 text-ebene/50">Grille 120 × 120 · anneau r 33 / 24 · éventail 1 : 2,6</div>
          </div>
        </div>
      </Section>

      <Section n="02" titre="Déclinaisons du logo" sombre>
        <div className="grid gap-5 md:grid-cols-2">
          {[
            { src: "/brand/logo-horizontal-principal.svg", bg: "bg-ebene-2", t: "Horizontal — principal (fonds sombres)" },
            { src: "/brand/logo-horizontal-clair.svg", bg: "bg-velin", t: "Horizontal — version claire (fonds clairs)" },
            { src: "/brand/logo-vertical-principal.svg", bg: "bg-palissandre", t: "Vertical — enseigne, réseaux sociaux" },
            { src: "/brand/logo-vertical-clair.svg", bg: "bg-epicea", t: "Vertical — version claire" },
          ].map((l) => (
            <figure key={l.src}>
              <div className={`flex aspect-[16/9] items-center justify-center rounded-[22px] p-10 ${l.bg}`}>
                <img src={l.src} alt={l.t} className="max-h-full max-w-full" />
              </div>
              <figcaption className="kicker mt-3 text-velin/50">{l.t}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-5 md:grid-cols-4">
          {[
            ["bg-ebene-2", "text-velin", "var(--color-laiton)", "Emblème principal"],
            ["bg-velin", "text-ebene", "var(--color-laiton-fonce)", "Emblème clair"],
            ["bg-white", "text-ebene", "#16110D", "Monochrome noir"],
            ["bg-laiton", "text-white", "#FFFFFF", "Monochrome blanc"],
          ].map(([bg, c, a, t]) => (
            <figure key={t}>
              <div className={`flex aspect-square items-center justify-center rounded-[22px] ${bg}`}>
                <Embleme className={`h-1/2 w-1/2 ${c}`} anneau={a} id={t.replace(/\W/g, "")} />
              </div>
              <figcaption className="kicker mt-3 text-velin/50">{t}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section n="03" titre="Protection & tailles">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="relative flex aspect-[16/9] items-center justify-center rounded-[22px] bg-velin">
            <div className="relative border border-dashed border-palissandre/60 p-[6%]">
              <img src="/brand/logo-horizontal-clair.svg" alt="" className="w-[340px] max-w-full" />
              <span className="kicker absolute -top-6 left-1/2 -translate-x-1/2 text-palissandre">x</span>
              <span className="kicker absolute -left-5 top-1/2 -translate-y-1/2 text-palissandre">x</span>
            </div>
          </div>
          <div className="space-y-6 text-ebene/80">
            <p><strong>Zone de protection :</strong> un espace libre égal à <em>x</em>, la hauteur de l&apos;anneau divisée par deux, doit entourer le logo. Aucun texte ni image ne doit y entrer.</p>
            <p><strong>Tailles minimales :</strong></p>
            <ul className="space-y-2">
              <li className="flex justify-between border-b border-ebene/10 py-2"><span>Logo horizontal</span><span className="kicker">35 mm · 140 px</span></li>
              <li className="flex justify-between border-b border-ebene/10 py-2"><span>Logo vertical</span><span className="kicker">22 mm · 90 px</span></li>
              <li className="flex justify-between border-b border-ebene/10 py-2"><span>Emblème seul</span><span className="kicker">8 mm · 24 px</span></li>
            </ul>
            <p>Sous 24 px (favicon), utiliser l&apos;icône d&apos;application sur fond ébène.</p>
          </div>
        </div>
        <p className="kicker mt-16 mb-6 text-ebene/50">À ne pas faire</p>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {[
            { t: "Déformer", s: { transform: "scaleX(1.5)" } },
            { t: "Faire pivoter", s: { transform: "rotate(-18deg)" } },
            { t: "Changer les couleurs", s: { filter: "hue-rotate(160deg) saturate(3)" } },
            { t: "Ajouter des effets", s: { filter: "drop-shadow(6px 6px 0 #c00) blur(0.6px)" } },
          ].map((x) => (
            <figure key={x.t}>
              <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[22px] bg-velin">
                <img src="/brand/embleme-clair.svg" alt="" className="w-1/2" style={x.s} />
                <span className="absolute inset-0 m-auto h-[140%] w-0.5 rotate-45 bg-palissandre/70" />
              </div>
              <figcaption className="kicker mt-3 text-ebene/50">✕ {x.t}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section n="04" titre="Couleurs">
        <div className="flex h-24 overflow-hidden rounded-[22px]">
          {COULEURS.map((c) => <div key={c.hex} style={{ background: c.hex, flex: c.part }} />)}
        </div>
        <p className="kicker mt-3 text-ebene/50">Proportions d&apos;usage recommandées</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COULEURS.map((c) => (
            <div key={c.hex} className="overflow-hidden rounded-[22px] border border-ebene/10">
              <div className={`flex h-44 items-end p-5 ${c.clair ? "text-ebene" : "text-velin"}`} style={{ background: c.hex }}>
                <p className="display text-4xl">{c.nom}</p>
              </div>
              <div className="space-y-1 bg-papier p-5 font-mono text-xs">
                <p><span className="text-ebene/45">HEX</span> {c.hex}</p>
                <p><span className="text-ebene/45">RVB</span> {rgb(c.hex).join(" · ")}</p>
                <p><span className="text-ebene/45">CMJN</span> {cmjn(c.hex)}</p>
                <p className="pt-2 font-sans text-sm text-ebene/70">{c.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section n="05" titre="Typographies" sombre>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[22px] bg-ebene-2 p-8 lg:col-span-2">
            <p className="kicker text-laiton">Titres — Instrument Serif</p>
            <p className="display mt-6 text-8xl">Aa <em className="text-laiton">Aa</em></p>
            <p className="mt-6 font-serif text-3xl leading-snug">Une romaine aux empattements fins et son italique, pour les titres, citations et prix. Toujours en graisse normale, interlignage serré (0,92).</p>
            <p className="mt-6 font-serif text-xl text-velin/50">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz 0123456789 ♭ ♯</p>
          </div>
          <div className="space-y-6">
            <div className="rounded-[22px] bg-ebene-2 p-8">
              <p className="kicker text-laiton">Texte — Hanken Grotesk</p>
              <p className="mt-5 text-5xl font-medium">Aa</p>
              <p className="mt-4 text-sm text-velin/70">Grotesque humaniste, chaleureuse et très lisible pour les textes courants, boutons et interfaces. 400 / 500.</p>
            </div>
            <div className="rounded-[22px] bg-ebene-2 p-8">
              <p className="kicker text-laiton">Étiquettes — IBM Plex Mono</p>
              <p className="kicker mt-5 !text-base">LA 440 HZ · 01</p>
              <p className="mt-4 text-sm text-velin/70">Capitales espacées (+28 %) pour les surtitres, numéros, références et prix techniques, comme sur une fiche d&apos;atelier.</p>
            </div>
          </div>
        </div>
        <p className="mt-8 text-sm text-velin/50">Les trois familles sont sous licence SIL Open Font License : utilisation commerciale libre, sur le web comme en impression (Google Fonts).</p>
      </Section>

      <Section n="06" titre="Éléments graphiques">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-[22px] bg-velin p-8">
            <div className="six-cordes text-laiton-fonce !opacity-80" />
            <p className="mt-6 font-serif text-2xl">Le filet « six cordes »</p>
            <p className="mt-2 text-sm text-ebene/60">Six lignes fines parallèles, en séparateur de section, en pied de page ou en fond.</p>
          </div>
          <div className="rounded-[22px] bg-velin p-8">
            <div className="flex gap-3 text-ebene">
              {[Guitar, Music2, Wrench, MapPin, ShoppingBag, Volume2].map((I, i) => <I key={i} className="h-7 w-7" strokeWidth={1.4} />)}
            </div>
            <p className="mt-6 font-serif text-2xl">Pictogrammes au trait</p>
            <p className="mt-2 text-sm text-ebene/60">Trait fin (1,3 à 1,5 px), coins arrondis, jamais remplis. Bibliothèque Lucide.</p>
          </div>
          <div className="rounded-[22px] bg-velin p-8">
            <div className="flex gap-3">
              <span className="h-12 w-20 rounded-[22px] bg-ebene" />
              <span className="h-12 w-12 rounded-full bg-laiton" />
              <span className="h-12 w-20 rounded-full border border-ebene" />
            </div>
            <p className="mt-6 font-serif text-2xl">Formes douces</p>
            <p className="mt-2 text-sm text-ebene/60">Cartes aux coins arrondis (22–28 px), boutons en pilule, comme le galbe d&apos;une caisse.</p>
          </div>
        </div>
      </Section>

      <Section n="07" titre="Images" sombre>
        <div className="grid gap-5 md:grid-cols-4">
          {(["violonNuit", "trompetteOr", "atelierLuthier", "guitaristeA"] as const).map((k) => (
            <div key={k} className="aspect-[3/4] overflow-hidden rounded-[22px]"><Photo k={k} alt="" w={600} h={800} sizes="25vw" /></div>
          ))}
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <ul className="space-y-3 text-velin/80">
            <li>✓ Clair-obscur, lumière chaude et rasante qui révèle le bois et le laiton.</li>
            <li>✓ Gros plans de matière : vernis, frettes, pistons, ouïes.</li>
            <li>✓ Musiciens d&apos;ici, en situation réelle, mains en mouvement.</li>
            <li>✓ L&apos;atelier : outils, copeaux, gestes.</li>
          </ul>
          <ul className="space-y-3 text-velin/50">
            <li>✕ Détourages sur fond blanc pur hors fiches produits.</li>
            <li>✕ Lumière froide, néons saturés, filtres « Instagram ».</li>
            <li>✕ Banques d&apos;images sans licence commerciale vérifiée.</li>
          </ul>
        </div>
      </Section>

      <Section n="08" titre="Ton de voix">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["Passionné, pas snob", "On parle comme un musicien qui conseille un ami. Le vocabulaire technique est expliqué."],
            ["Chaleureux & ivoirien", "Tutoiement possible sur les réseaux, vouvoiement sur le site. Clin d'œil aux musiques d'ici : rumba, zouglou, fanfare, gospel."],
            ["Précis", "Des faits : bois, réglages, prix en FCFA, délais. Jamais de promesses vagues."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-[22px] border border-ebene/10 p-8">
              <p className="display text-4xl">{t}</p>
              <p className="mt-3 text-ebene/65">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-[22px] bg-velin p-8 font-serif text-3xl italic text-palissandre">« Chaque instrument quitte la boutique prêt à chanter. »</div>
      </Section>

      <Section n="09" titre="Applications" sombre>
        <div className="grid gap-6 md:grid-cols-2">
          {/* Carte de visite */}
          <div className="flex aspect-[16/10] items-center justify-center gap-5 rounded-[22px] bg-ebene-3 p-6">
            <div className="flex aspect-[85/55] w-[46%] flex-col justify-between rounded-md bg-ebene p-4 shadow-2xl ring-1 ring-velin/10">
              <Embleme className="h-8 w-8 text-velin" id="cv1" />
              <p className="font-serif text-lg">Six <em className="text-laiton">Cordes</em></p>
            </div>
            <div className="flex aspect-[85/55] w-[46%] flex-col justify-between rounded-md bg-velin p-4 text-ebene shadow-2xl">
              <div>
                <p className="font-serif text-base leading-none">Awa Koné</p>
                <p className="kicker mt-1 !text-[0.45rem] text-laiton-fonce">Luthière</p>
              </div>
              <div className="text-[0.5rem] leading-relaxed text-ebene/70">+225 07 00 00 00 00<br />bonjour@sixcordes.ci<br />Cocody, Abidjan</div>
            </div>
          </div>
          {/* Sac */}
          <div className="flex aspect-[16/10] items-end justify-center rounded-[22px] bg-gradient-to-b from-ebene-3 to-ebene-2 pb-6">
            <div className="relative h-[82%] w-[42%] rounded-b-md rounded-t-sm bg-palissandre shadow-2xl">
              <div className="absolute -top-10 left-1/2 h-14 w-[46%] -translate-x-1/2 rounded-t-full border-[5px] border-b-0 border-ebene" />
              <div className="flex h-full flex-col items-center justify-center gap-3 text-velin">
                <Embleme className="h-16 w-16 text-velin" id="sac" />
                <p className="font-serif text-xl">Six <em className="text-laiton-clair">Cordes</em></p>
              </div>
            </div>
          </div>
          {/* Enseigne */}
          <div className="flex aspect-[16/10] items-center justify-center rounded-[22px] bg-[linear-gradient(160deg,#3a3028,#1b1511)] p-8">
            <div className="flex w-full items-center gap-5 rounded-2xl border border-laiton/40 bg-ebene px-8 py-6 shadow-[0_0_60px_-10px_rgba(194,154,75,.45)]">
              <Embleme className="h-16 w-16 shrink-0 text-velin" id="ens" />
              <div>
                <p className="font-serif text-4xl">Six <em className="text-laiton">Cordes</em></p>
                <p className="kicker mt-1 !text-[0.55rem] text-epicea">Guitares · Violons · Trompettes</p>
              </div>
            </div>
          </div>
          {/* Post réseaux */}
          <div className="flex aspect-[16/10] items-center justify-center gap-5 rounded-[22px] bg-ebene-3 p-6">
            <div className="relative aspect-square h-full overflow-hidden rounded-xl">
              <Photo k="trompetteOmbre" alt="" w={500} h={500} sizes="20vw" />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ebene/90 to-transparent p-4">
                <p className="kicker !text-[0.5rem] text-laiton">Nouveauté</p>
                <p className="font-serif text-2xl leading-none">Le souffle <em className="text-laiton">du laiton.</em></p>
              </div>
            </div>
            <div className="flex aspect-[3/4] h-[80%] flex-col justify-between rounded-xl bg-velin p-4 text-ebene">
              <p className="kicker !text-[0.45rem] text-laiton-fonce">Étiquette prix</p>
              <div>
                <p className="kicker !text-[0.45rem]">Yamaha · Folk</p>
                <p className="font-serif text-lg leading-tight">FG830</p>
                <p className="display mt-2 text-2xl">245 000</p>
                <p className="kicker !text-[0.4rem]">FCFA · réglage offert</p>
              </div>
              <div className="six-cordes !h-[19px] text-ebene" />
            </div>
          </div>
        </div>
      </Section>

      <Section n="10" titre="Fichiers">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Kit complet (ZIP)", "/brand/six-cordes-kit-marque.zip", "Tous les logos SVG + PNG 4K, icônes, charte PDF"],
            ["Charte graphique (PDF)", "/brand/charte-graphique-six-cordes.pdf", "Ce document, en version imprimable"],
            ["Logo principal (SVG)", "/brand/logo-horizontal-principal.svg", "Vectoriel, fonds sombres"],
          ].map(([t, h, d]) => (
            <a key={h} href={h} download className="group rounded-[22px] border border-ebene/10 p-8 transition hover:bg-ebene hover:text-velin">
              <p className="display text-3xl">{t}</p>
              <p className="mt-2 text-sm opacity-60">{d}</p>
              <p className="kicker mt-6 text-laiton-fonce group-hover:text-laiton">Télécharger ↓</p>
            </a>
          ))}
        </div>
      </Section>
    </div>
  );
}
