// Génère CREDITS.md à partir des médias réellement utilisés (src/lib/media.ts)
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const root = new URL("..", import.meta.url).pathname;
const media = readFileSync(join(root, "src/lib/media.ts"), "utf8");
const idx = JSON.parse(readFileSync(join(root, "src/lib/unsplash-index.json"), "utf8"));
const block = media.slice(media.indexOf("export const IMG"), media.indexOf("} as const;"));
const ids = [...new Set([...block.matchAll(/"(\d+-[0-9a-f]+)"/g)].map((m) => m[1]))];
const vids = [...media.matchAll(/id: "(\d+)",\s*src: "([^"]+)",\s*page: "([^"]+)",\s*author: "([^"]+)"/g)];
let md = `# Crédits médias — Six Cordes\n\nTous les médias sont sous licence autorisant l'usage commercial, sans attribution obligatoire (attribution fournie par courtoisie).\n\n`;
md += `## Photos — Unsplash (${ids.length})\nLicence : https://unsplash.com/license — images filtrées « gratuites » (aucune image Unsplash+).\n\n| Photo | Photographe |\n|---|---|\n`;
for (const id of ids) {
  const e = idx[`photo-${id}`];
  md += e ? `| [${e.page.split("/photos/")[1]}](${e.page}) | [${e.author}](${e.profile}) |\n` : `| photo-${id} | (voir unsplash.com) |\n`;
}
md += `\n## Vidéos — Pexels (${vids.length})\nLicence : https://www.pexels.com/license/\n\n| Vidéo | Auteur | Fichier |\n|---|---|---|\n`;
for (const v of vids) md += `| [${v[1]}](${v[3]}) | ${v[4]} | ${v[2]} |\n`;
md += `\n## Polices\nInstrument Serif, Hanken Grotesk, IBM Plex Mono — SIL Open Font License 1.1 (Google Fonts), usage commercial libre.\n\n## Sons\nAucun fichier audio : les sons des cordes, de l'archet et de la trompette sont synthétisés en temps réel dans le navigateur (Web Audio API).\n\n## Logo et charte\nCréations originales pour Six Cordes (scripts/build-brand.mjs).\n`;
writeFileSync(join(root, "CREDITS.md"), md);
console.log(`CREDITS.md : ${ids.length} photos, ${vids.length} vidéos`);
