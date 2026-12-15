"use client";
import { useState } from "react";
import { waLink } from "@/lib/site";

const SUJETS = ["Question sur la boutique", "Demande de prestation musicale", "Formation / coaching", "Suivi d'une commande", "Autre"];

export default function FormulaireContact() {
  const [f, setF] = useState({ nom: "", tel: "", sujet: SUJETS[0], instrument: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const texte = `Bonjour Jiphi Music,\n\nSujet : ${f.sujet}\nPrécision : ${f.instrument || "—"}\n\n${f.message}\n\n${f.nom}${f.tel ? ` · ${f.tel}` : ""}`;
  const champ = "w-full border-b border-ebene/20 bg-transparent py-3 outline-none transition focus:border-laiton-fonce placeholder:text-ebene/35";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        window.open(waLink(texte), "_blank", "noopener,noreferrer");
      }}
      className="grid gap-6 md:grid-cols-2"
    >
      <input required className={champ} placeholder="Votre nom" value={f.nom} onChange={set("nom")} />
      <input className={champ} placeholder="Téléphone (facultatif)" value={f.tel} onChange={set("tel")} />
      <select className={champ} value={f.sujet} onChange={set("sujet")}>
        {SUJETS.map((s) => <option key={s}>{s}</option>)}
      </select>
      <input className={champ} placeholder="Instrument concerné" value={f.instrument} onChange={set("instrument")} />
      <textarea required rows={4} className={`${champ} md:col-span-2`} placeholder="Votre message" value={f.message} onChange={set("message")} />
      <div className="flex flex-wrap items-center gap-4 md:col-span-2">
        <button className="rounded-full bg-ebene px-7 py-4 text-sm text-velin transition hover:bg-palissandre">Envoyer via WhatsApp</button>
        <span className="text-xs text-ebene/50">Votre message s&apos;ouvre dans WhatsApp, prêt à être envoyé.</span>
      </div>
    </form>
  );
}
