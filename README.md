# Six Cordes — Maison des instruments (Abidjan)

Site vitrine + catalogue pour une boutique de guitares, violons et trompettes. Next.js 15 (App Router), Tailwind 4, Framer Motion, GSAP ScrollTrigger, Lenis, Zustand.

## Démarrer
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Points forts
- **Écran d'accordage** : six cordes pincées une à une, La 440 Hz, rideau en six lames.
- **Cordes interactives** dans le hero : passez la souris à travers, elles vibrent (et sonnent si le son est activé).
- **Son 100 % synthétisé** (Web Audio : Karplus-Strong, archet, cuivre) — aucun fichier audio, aucun droit à gérer. Muet par défaut, jamais de lecture automatique.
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
