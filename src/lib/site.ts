// Coordonnées communiquées par Jiphi Music.
export const SITE = {
  nom: "Jiphi Music",
  baseline: "Son · Talent · Passion · Abidjan",
  telephone: "+225 05 06 59 83 23",
  whatsapp: "2250506598323",
  email: "Jiphi22@gmail.com",
  ville: "Abidjan, Côte d'Ivoire",
};

export const waLink = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
