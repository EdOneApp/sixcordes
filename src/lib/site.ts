// Coordonnées de démonstration — à remplacer par celles de la boutique.
export const SITE = {
  nom: "Six Cordes",
  baseline: "Maison des instruments · Abidjan",
  telephone: "+225 07 00 00 00 00",
  whatsapp: "2250700000000",
  email: "bonjour@sixcordes.ci",
  adresse: "Boulevard Latrille, Cocody Deux-Plateaux",
  ville: "Abidjan, Côte d'Ivoire",
  mapsQuery: "Boulevard Latrille, Cocody Deux-Plateaux, Abidjan",
  horaires: [
    ["Lundi – Vendredi", "9h00 – 19h30"],
    ["Samedi", "9h00 – 20h00"],
    ["Dimanche", "Sur rendez-vous"],
  ] as [string, string][],
  reseaux: { instagram: "#", facebook: "#", tiktok: "#", youtube: "#" },
};

export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&z=15&output=embed`;
export const mapsItineraire = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapsQuery)}`;
export const waLink = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
