"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Ligne = {
  slug: string; option?: string; qte: number;
  produitApi?: { id: string; titre: string; categorie: string; prix: number; prixLabel: string; imageUrl?: string };
};

type Selection = {
  lignes: Ligne[];
  ouvert: boolean;
  ajouter: (slug: string, option?: string, qte?: number, produitApi?: Ligne["produitApi"]) => void;
  retirer: (slug: string, option?: string) => void;
  changerQte: (slug: string, option: string | undefined, qte: number) => void;
  vider: () => void;
  setOuvert: (v: boolean) => void;
};

export const useSelection = create<Selection>()(
  persist(
    (set) => ({
      lignes: [],
      ouvert: false,
      ajouter: (slug, option, qte = 1, produitApi) =>
        set((s) => {
          const i = s.lignes.findIndex((l) => l.slug === slug && l.option === option);
          if (i >= 0) {
            const lignes = [...s.lignes];
            lignes[i] = { ...lignes[i], qte: lignes[i].qte + qte, produitApi: produitApi ?? lignes[i].produitApi };
            return { lignes, ouvert: true };
          }
          return { lignes: [...s.lignes, { slug, option, qte, produitApi }], ouvert: true };
        }),
      retirer: (slug, option) => set((s) => ({ lignes: s.lignes.filter((l) => !(l.slug === slug && l.option === option)) })),
      changerQte: (slug, option, qte) =>
        set((s) => ({ lignes: s.lignes.map((l) => (l.slug === slug && l.option === option ? { ...l, qte: Math.max(1, qte) } : l)) })),
      vider: () => set({ lignes: [] }),
      setOuvert: (ouvert) => set({ ouvert }),
    }),
    { name: "jiphi-music-selection", partialize: (s) => ({ lignes: s.lignes }) }
  )
);

type Son = { actif: boolean; pret: boolean; basculer: () => void; activer: () => void; setPret: () => void };
/** Son actif par défaut. `pret` passe à true dès que le navigateur autorise l'audio (premier clic, toucher ou touche). */
export const useSon = create<Son>()((set) => ({
  actif: true,
  pret: false,
  basculer: () => set((s) => ({ actif: !s.actif })),
  activer: () => set({ actif: true }),
  setPret: () => set({ pret: true }),
}));
