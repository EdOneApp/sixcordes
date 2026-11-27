// Rapatrie photos (Unsplash) et vidéos (Pexels) dans /public/media pour un hébergement autonome.
// Usage : npm run media:download  puis  NEXT_PUBLIC_LOCAL_MEDIA=1 dans .env.local
import { readFileSync, mkdirSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const root = new URL("..", import.meta.url).pathname;
const media = readFileSync(join(root, "src/lib/media.ts"), "utf8");
const ids = [...new Set([...media.matchAll(/"(\d{10,}-[0-9a-f]{12})"/g)].map((m) => m[1]))];
const vids = [...media.matchAll(/id: "(\d+)",\s*src: "([^"]+)"/g)];
mkdirSync(join(root, "public/media/photos"), { recursive: true });
mkdirSync(join(root, "public/media/videos"), { recursive: true });
async function dl(url, out) {
  if (existsSync(out)) return;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  console.log("↓", out.replace(root, ""));
}
for (const id of ids) await dl(`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2200&q=80&fm=jpg`, join(root, "public/media/photos", `photo-${id}.jpg`));
for (const v of vids) await dl(v[2], join(root, "public/media/videos", `${v[1]}.mp4`));
console.log(`${ids.length} photos, ${vids.length} vidéos. Ajoutez NEXT_PUBLIC_LOCAL_MEDIA=1 dans .env.local`);
