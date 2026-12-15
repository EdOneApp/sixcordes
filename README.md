# Jiphi Music — Abidjan

Site vitrine et boutique pour Jiphi Music : instruments, prestations musicales en direct et formations/coaching. Next.js 15 (App Router), Tailwind 4, Framer Motion, GSAP ScrollTrigger, Lenis, Zustand.

## Démarrer
```bash
npm install
npm run dev        # http://localhost:3000
npm run build
python3 -m http.server 8182 --directory out
```

## Parcours du site
- Hero animé, cordes interactives et contrôle du son; respect des restrictions de lecture automatique des navigateurs.
- Défilement horizontal épinglé entre les trois activités, vidéos au survol et manifeste animé.
- Pages dédiées aux prestations live, formations et coaching musical.
- **Boutique** filtrable (famille, type, niveau, marque, budget, disponibilité, recherche, tri) avec URL partageable.
- **Commande** : coordonnées client et adresse, choix de paiement à la livraison/retrait, commande enregistrée dans MongoDB puis récapitulatif prérempli dans WhatsApp; le client confirme l'envoi dans l'application. Paiement en ligne indiqué comme bientôt disponible.
- **Espace admin** (`/admin`) et API dans `backend/` : connexion, réinitialisation par e-mail, catégories, produits, téléversement des photos vers ImageKit, commandes et statuts.
- **Galerie** filtrable avec visionneuse (clavier ←/→/Échap).
- Les instruments et tarifs dans `src/lib/data.ts` sont uniquement un catalogue de démonstration; le catalogue réellement éditable est chargé depuis l'API dès que `JIPHI_API_URL` est configuré.

## À finaliser avant publication
- Coordonnées fournies par le client : `src/lib/site.ts` (téléphone +225 05 06 59 83 23, WhatsApp, e-mail). L'adresse précise et horaires n'ont pas été communiqués.
- Produits, familles, galerie : `src/lib/data.ts`. Les instruments et tarifs actuels sont des données de démonstration à remplacer/valider.
- Médias : `src/lib/media.ts`. `npm run media:download` rapatrie tout dans `public/media` (puis `NEXT_PUBLIC_LOCAL_MEDIA=1`).

## Scripts
- `npm run credits` — régénère `CREDITS.md` d'après les médias utilisés.

## Licences
Photos Unsplash (licence Unsplash, filtre gratuit, pas d'Unsplash+), vidéos Pexels (licence Pexels), polices SIL OFL. Détail dans `CREDITS.md` et sur `/credits`.

## Déploiement du site statique

Le site est exporté sur GitHub Pages depuis `main`. Le domaine actuellement inscrit dans `public/CNAME` est à remplacer par le domaine autorisé par le client, après configuration DNS. Les fonctionnalités serveur ne peuvent pas tourner sur GitHub Pages : l'API MongoDB doit être déployée comme service Node séparé. Après l'avoir déployée, ajouter `JIPHI_API_URL` (URL publique de l'API) et `JIPHI_SITE_URL` (domaine public du site, avec `https://`) dans **GitHub → Settings → Secrets and variables → Actions → New repository secret**, puis relancer le workflow Pages. `JIPHI_API_URL` est nécessaire au catalogue, aux commandes et à `/admin`; `JIPHI_SITE_URL` règle les métadonnées et liens sociaux. Ces deux valeurs apparaissent dans le site compilé; les secrets privés restent dans l'hébergeur API.

## Déploiement de l'API et secrets

Le serveur est dans `backend/`. Installer ses dépendances avec `cd backend && npm install`, créer une base MongoDB Atlas gratuite, puis déployer ce dossier sur un hébergeur Node qui autorise Gmail SMTP sur le port 587. Dans les variables privées de cet hébergeur, copier les noms de `backend/.env.example` : `MONGODB_URI`, `MONGODB_DB`, `JWT_SECRET` (32 caractères aléatoires minimum), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `FRONTEND_ORIGIN` (le domaine réel du site), `MAIL_HOST`, `EMAIL_PORT`, `EMAIL_USE_TLS`, `EMAIL_USE_SSL`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `SERVER_EMAIL` et `IMAGEKIT_PRIVATE_KEY`. L'administrateur initial est créé au premier démarrage; changer ensuite son mot de passe dans `/admin` et supprimer la variable `ADMIN_PASSWORD` du service.

Pour Gmail, activer la validation en deux étapes du compte puis créer un mot de passe d'application. Si `SERVER_EMAIL` est différent de `EMAIL_HOST_USER`, le configurer comme adresse d'expédition autorisée dans Gmail. Ne jamais mettre les identifiants MongoDB, SMTP, mot de passe admin ou `JWT_SECRET` dans GitHub Pages, le dépôt, un fichier `.env` commité ou une variable `NEXT_PUBLIC_*`. GitHub Actions a seulement besoin des secrets `JIPHI_API_URL` et `JIPHI_SITE_URL` pour compiler les liens publics.

La réinitialisation du mot de passe envoie un lien qui expire après 30 minutes. Les images produits sont téléversées depuis le backend vers ImageKit, puis seules leurs URL sont stockées dans MongoDB; limite côté site : 5 Mo par image. La clé privée ImageKit doit rester dans les variables secrètes du backend et ne jamais être ajoutée aux secrets publics de GitHub Actions. La formule gratuite ImageKit affiche 3 Go de stockage et 20 Go de bande passante par mois; lorsque les limites gratuites sont atteintes, la fonction concernée s'arrête jusqu'au renouvellement mensuel. Le backend n'encaisse pas de paiements et ne collecte pas de données de carte. Les offres gratuites restent soumises aux conditions et à la disponibilité des fournisseurs.

Pour activer les photos produits : créer un compte gratuit ImageKit, ouvrir **Dashboard → Developer → API keys**, puis copier la clé privée dans la variable `IMAGEKIT_PRIVATE_KEY` du service API (jamais dans le dépôt ni dans `NEXT_PUBLIC_*`).
