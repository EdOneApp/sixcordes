/**
 * Médias externes, tous sous licence autorisant l'usage commercial :
 * - Photos : Unsplash (https://unsplash.com/license) — usage commercial autorisé, attribution non obligatoire
 *   (filtre « gratuit » : aucune image Unsplash+).
 * - Vidéos : Pexels (https://www.pexels.com/license/) — usage commercial autorisé, attribution non obligatoire.
 * La liste complète des sources est générée dans CREDITS.md (npm run credits).
 *
 * Par défaut les fichiers sont servis par leur CDN d'origine. `npm run media:download` les rapatrie
 * dans /public/media ; définissez alors NEXT_PUBLIC_LOCAL_MEDIA=1 dans .env.local.
 */
const LOCAL = process.env.NEXT_PUBLIC_LOCAL_MEDIA === "1";

export function photo(id: string, w = 1600, h?: number) {
  if (LOCAL) return `/media/photos/photo-${id}.jpg`;
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=78`;
}

export const IMG = {
  // Guitares acoustiques & classiques
  folkNature: "1541689592655-f5f52825a3b8",
  folkJaune: "1558098329-a11cff621064",
  folkNoir: "1567771736315-133752f63a69",
  folkSunburst: "1588729827527-cbe98472aa8a",
  folkPanCoupe: "1630110330918-ced8a801add8",
  folkAcajou: "1588690224648-20426ab6274a",
  classiqueRosace: "1554951136-c87e5b6c3228",
  classiqueTable: "1622216209256-56db29568e38",
  classiqueFenetre: "1599957885229-5bca2201d80b",
  classiqueBlanc: "1581286651277-069e75ff5ccd",
  classiqueNoir: "1528553744039-c1dcef33574f",
  // Électriques & basses
  elecTurquoise: "1564186763535-ebb21ef5277f",
  elecBlanche: "1568193755668-aae18714a9f1",
  elecHollow: "1601956349578-c31521587860",
  elecNeon: "1607560105214-0aaa5f8fcba4",
  elecViolet: "1591365437381-2db81d59f1e0",
  elecLpBlanche: "1625159510807-03f1d1b52bff",
  elecLpNoire: "1588885108221-776f24071e0b",
  elecSombre: "1541690212779-7a48c04096cb",
  elecLpBleue: "1516924962500-2b4b3b99ea02",
  elecJazz: "1459305272254-33a7d593a851",
  basseBlanche: "1485278537138-4e8911a13c02",
  basseVox: "1543060749-aa3f115aad09",
  basseRose: "1772597228321-59163b583b7c",
  basseStand: "1783461241047-2f10a14e8449",
  ukuMur: "1556449895-a33c9dba33dd",
  ukuRosace: "1541991961-c16157c6f0e6",
  ukuLumiere: "1543599476-fbad68b104ae",
  // Violons & violoncelles
  violonPartition: "1624367171718-14026220ee35",
  violonFaces: "1600537599107-1c1fc449c238",
  violonNuit: "1585263547501-7e5a0c222010",
  violonNuit2: "1585263547197-73a39d0ae2dd",
  celloOuie: "1492563817904-5f1dc687974f",
  violonChevalet: "1460036521480-ff49c08c2781",
  violonEtui: "1526142684086-7ebd69df27a5",
  violonGris: "1612225330812-01a9c6b355ec",
  violonAncien: "1757951294137-26eb7c4146f0",
  violonNoir: "1723404058975-4f36b6f4ea6c",
  violonArchet: "1725547827077-28ba45265794",
  celloNuit: "1775143452250-ee0637b96b71",
  celloNuit2: "1775143565332-98194669f0b1",
  celloMusee: "1787074191801-b4d40146bf06",
  celloPlaine: "1570906166424-698571d1dc15",
  altoSombre: "1508025690966-2a9a1957da31",
  // Trompettes & cuivres
  trompetteTable: "1573871666457-7c7329118cf9",
  trompetteDebout: "1573871669414-010dbf73ca84",
  trompetteStudio: "1777428411508-94829a0c9186",
  cornetStudio: "1777428411603-48af56770c97",
  trompetteRotative: "1787074191481-3388f625906e",
  trompetteArgent: "1520614233149-f698fd8379e4",
  trompetteArgentPartition: "1626577822073-e6d466df2fab",
  cuivresVitrine: "1613142659446-bf37da865799",
  trompettePavillon: "1627411187044-cc7a4daaca7d",
  trompetteOr: "1690131054259-1861316db9cb",
  trompettePartition: "1595026063555-01883e4ec8ee",
  trompetteBleu: "1713946848256-67dc4c74df5c",
  // Accessoires
  cordesMacro: "1522008224169-e5992bed5fae",
  mediatorCuivre: "1780145705677-b875d0f9209e",
  mediatorNoir: "1674401224631-f571e7c08706",
  amplis: "1581378576936-9b10bb143de8",
  amplisFender: "1557855684-8aa6f40997df",
  etuiGuitare: "1610620146780-26908fab50ec",
  partition: "1507838153414-b4b713384a76",
  // Ambiances & musiciens
  mainsGuitare: "1510915361894-db8b60106cb1",
  trompetteNuit: "1511192336575-5a79af67a629",
  violonNB: "1566913485268-1287f67f87fe",
  violonisteAfro: "1553892513-53c40bbcba93",
  trompetteOmbre: "1764069414497-fd994b165564",
  trompettiste: "1760086741328-c56df17e8272",
  guitaristeA: "1647208976651-d328633e9628",
  guitaristeB: "1647208976598-7daadeac04e6",
  orchestreCello: "1611927264378-faced7a32de9",
  trompetteNB: "1706664771277-f3122143ce4a",
  fanfare: "1764670523467-bbe031185b71",
  // Boutique, atelier, scène
  boutiqueJazz: "1519508234439-4f23643125c1",
  boutiqueMur: "1602007415701-dfca5183d70f",
  boutiqueFolk: "1725152471889-6c59a52e7794",
  boutiqueElec: "1563357989-f6cdbbae76cb",
  boutiqueSalle: "1694632157646-3a7292b82b0c",
  boutiqueVitrine: "1773093219310-711be04f4fa2",
  boutiqueRayon: "1760413209618-f0be347670e6",
  atelierLuthier: "1655569615075-6ae8a1b4e6f3",
  atelierCorps: "1695727036766-4d06ac90d7f3",
  atelierContrebasse: "1504148591118-0a532fa91a01",
  atelierBois: "1559304732-41b6a6a618c3",
  sceneConcert: "1459749411175-04bf5292ceea",
  sceneLumiere: "1470229722913-7c0e2dbbafd3",
  salleMusique: "1514320291840-2e0a9bf2a9ae",
  sceneOrchestre: "1759502418465-62fb7c781e73",
  violoncelliste: "1603584915335-d612257071b0",
  celloNB: "1761727608692-2bb92e03fdb2",
  rosaceCordes: "1786256533695-386c240a2227",
  folkChaud: "1773167307888-6f1512ca1971",
  folkSombre: "1647265194908-6815badcc397",
  guitaristeFolk: "1525201548942-d8732f6617a0",
  guitaristeNuit: "1579797990179-4ca11c8b47fd",
} as const;

export type ImgKey = keyof typeof IMG;

export const VIDEOS = {
  cordes: {
    id: "3064251",
    src: "https://videos.pexels.com/video-files/3064251/3064251-hd_1920_1080_24fps.mp4",
    page: "https://www.pexels.com/video/a-person-strumming-the-guitar-string-with-his-fingers-3064251/",
    author: "Barış Şeref",
  },
  violon: {
    id: "7097485",
    src: "https://videos.pexels.com/video-files/7097485/7097485-hd_2048_1080_25fps.mp4",
    page: "https://www.pexels.com/video/a-woman-playing-and-tuning-a-violin-7097485/",
    author: "cottonbro studio",
  },
  trompette: {
    id: "8103300",
    src: "https://videos.pexels.com/video-files/8103300/8103300-hd_1080_2048_25fps.mp4",
    page: "https://www.pexels.com/video/man-playing-the-trumpet-8103300/",
    author: "MART PRODUCTION",
  },
  atelier: {
    id: "35130659",
    src: "https://videos.pexels.com/video-files/35130659/14882273_1920_1080_50fps.mp4",
    page: "https://www.pexels.com/video/artisan-crafting-string-instruments-in-workshop-35130659/",
    author: "Pexels",
  },
} as const;

export function video(key: keyof typeof VIDEOS) {
  const v = VIDEOS[key];
  return LOCAL ? `/media/videos/${v.id}.mp4` : v.src;
}
