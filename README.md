# Six Cordes — Maison des instruments (Abidjan)

Site vitrine + catalogue pour une boutique de guitares, violons et trompettes. Next.js 15 (App Router), Tailwind 4, Framer Motion, GSAP ScrollTrigger, Lenis, Zustand.

## Démarrer
```bash
npm install
npm run dev        # http://localhost:3000
npm run build
python3 -m http.server 8182 --directory out
```

## Points forts
- **Écran d'accordage** : six cordes pincées une à une, La 440 Hz, rideau en six lames.
- **Cordes interactives** dans le hero : passez la souris à travers, elles vibrent (et sonnent si le son est activé).
- **Démonstrations synthétisées** (Web Audio : Karplus-Strong, archet, cuivre) et musique de fond fournie `music.mp3`, en boucle à 18 % de volume. Le contrôle sonore commun coupe musique et instruments. Lecture automatique tentée, reprise au premier geste si le navigateur la bloque, arrêt volontaire mémorisé.
- **« Écouter l'accord »** sur chaque fiche produit (guitare, basse, ukulélé, violon, alto, violoncelle, trompette).
- Défilement horizontal épinglé des trois familles, vidéos au survol, manifeste qui s'allume au scroll.
- **Catalogue** filtrable (famille, type, niveau, marque, budget, disponibilité, recherche, tri) avec URL partageable.
- **Ma sélection** : panier de devis persistant envoyé sur WhatsApp ; réservation d'essai.
- **Galerie** filtrable avec visionneuse (clavier ←/→/Échap).
- **Google Maps** intégré (sans clé API) + lien d'itinéraire.
- **Charte graphique** en ligne (`/marque`), en PDF, et kit de logos dans `brand-kit/`.

## À personnaliser
- Coordonnées, WhatsApp, horaires : `src/lib/site.ts` (valeurs de démonstration).
- Produits, familles, galerie : `src/lib/data.ts` (catalogue de démonstration, prix en FCFA).
- Médias : `src/lib/media.ts`. `npm run media:download` rapatrie tout dans `public/media` (puis `NEXT_PUBLIC_LOCAL_MEDIA=1`).

## Scripts
- `npm run brand` — régénère tous les logos (SVG, PNG 4K), icônes et image Open Graph.
- `npm run credits` — régénère `CREDITS.md` d'après les médias utilisés.

## Licences
Photos Unsplash (licence Unsplash, filtre gratuit, pas d'Unsplash+), vidéos Pexels (licence Pexels), polices SIL OFL. Détail dans `CREDITS.md` et sur `/credits`.

## Déploiement

Export statique Next.js sur GitHub Pages depuis main : https://sixcordes.myoctogone.com/. La piste fournie est servie depuis public/audio/music.mp3. Le catalogue, ses prix et les coordonnées restent des données de démonstration.
