"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { getProduit, prix } from "@/lib/data";
import { useSelection } from "@/lib/store";
import { SITE, waLink } from "@/lib/site";

export default function CommandeClient() {
  const lignes = useSelection((s) => s.lignes);
  const items = useMemo(() => lignes.map((l) => ({ ...l, p: l.produitApi ? undefined : getProduit(l.slug), api: l.produitApi })).filter((l) => l.p || l.api), [lignes]);
  const total = items.reduce((sum, l) => sum + (l.p?.prix || l.api?.prix || 0) * l.qte, 0);
  const [client, setClient] = useState({ nom: "", telephone: "", adresse: "" });
  const [paiement, setPaiement] = useState("livraison");
  const [erreur, setErreur] = useState("");
  const [reference, setReference] = useState("");
  const champ = "w-full rounded-2xl border border-ebene/15 bg-velin px-4 py-3.5 text-sm outline-none focus:border-laiton-fonce";

  async function commander(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!items.length) { setErreur("Votre panier est vide."); return; }
    let numeroCommande = "";
    const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");
    const whatsappWindow = apiUrl ? window.open("about:blank", "_blank") : null;
    if (apiUrl) {
      try {
        const response = await fetch(`${apiUrl}/api/orders`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ customer: { name: client.nom, phone: client.telephone, address: client.adresse }, paymentMethod: "delivery", items: items.map((line) => ({ productId: line.api?.id, slug: line.p?.slug, priceLabel: line.api?.prixLabel || line.option || "Prix standard", quantity: line.qte })) }) });
        const result = await response.json();
        if (response.ok) { numeroCommande = result.orderNumber; setReference(numeroCommande); }
        else setErreur(`${result.error || "La commande n’a pas pu être enregistrée."} Vous pouvez tout de même envoyer le récapitulatif par WhatsApp.`);
      } catch { setErreur("L’enregistrement en ligne est momentanément indisponible. Le récapitulatif peut être envoyé par WhatsApp."); }
    }
    const message = [
      "Bonjour Jiphi Music, je souhaite passer une commande.", "",
      ...items.map((l) => `• ${l.qte} × ${l.api?.titre || l.p!.nom}${l.option ? ` (${l.option})` : ""} — ${prix((l.p?.prix || l.api?.prix || 0) * l.qte)}`),
      "", ...(numeroCommande ? [`Référence de suivi : ${numeroCommande}`] : []), `Total indicatif : ${prix(total)}`, `Nom : ${client.nom}`, `Téléphone : ${client.telephone}`,
      `Adresse / lieu de retrait : ${client.adresse}`, `Paiement souhaité : ${paiement === "livraison" ? "À la livraison ou au retrait" : "En ligne (à confirmer quand disponible)"}`,
      "", "Merci de me confirmer la disponibilité et les modalités.",
    ].join("\n");
    const whatsappUrl = waLink(message);
    if (whatsappWindow) whatsappWindow.location.replace(whatsappUrl);
    else if (apiUrl) window.location.assign(whatsappUrl);
    else window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  if (!items.length) return <div className="mx-auto max-w-3xl rounded-[24px] bg-papier p-8 text-center md:p-12"><h2 className="display text-4xl">Votre panier est vide.</h2><p className="mt-3 text-sm text-ebene/60">Ajoutez des articles avant de valider votre commande.</p><Link href="/catalogue" className="mt-7 inline-flex rounded-full bg-ebene px-6 py-3 text-sm text-velin">Découvrir la boutique</Link></div>;

  return <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1fr_.8fr]">
    <form onSubmit={commander} className="rounded-[24px] bg-papier p-6 md:p-9">
      <p className="kicker text-laiton-fonce">Vos coordonnées</p><h2 className="display mt-3 text-4xl">Où vous joindre ?</h2>
      <div className="mt-8 grid gap-4"><label className="grid gap-2 text-sm">Nom complet<input required autoComplete="name" className={champ} value={client.nom} onChange={(e) => setClient({ ...client, nom: e.target.value })} /></label><label className="grid gap-2 text-sm">Téléphone<input required type="tel" autoComplete="tel" className={champ} value={client.telephone} onChange={(e) => setClient({ ...client, telephone: e.target.value })} /></label><label className="grid gap-2 text-sm">Adresse de livraison ou lieu de retrait<input required autoComplete="street-address" className={champ} value={client.adresse} onChange={(e) => setClient({ ...client, adresse: e.target.value })} /></label></div>
      <fieldset className="mt-8"><legend className="kicker text-laiton-fonce">Mode de paiement</legend><label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl border border-ebene/15 p-4"><input type="radio" name="paiement" value="livraison" checked={paiement === "livraison"} onChange={(e) => setPaiement(e.target.value)} /><span><b className="block text-sm">À la livraison ou au retrait</b><span className="mt-1 block text-xs text-ebene/60">L’équipe vous confirmera le mode de règlement possible.</span></span></label><label className="mt-3 flex cursor-not-allowed items-start gap-3 rounded-2xl border border-ebene/10 p-4 opacity-55"><input type="radio" name="paiement" disabled /><span><b className="block text-sm">Paiement en ligne</b><span className="mt-1 block text-xs">Bientôt disponible</span></span></label></fieldset>
      {erreur && <p role="alert" className="mt-4 text-sm text-palissandre">{erreur}</p>}
      {reference && <p role="status" className="mt-4 rounded-xl bg-green-50 p-4 text-sm text-green-900">Commande enregistrée sous la référence <strong>{reference}</strong>. <Link className="underline" href="/suivi">Ouvrir le suivi</Link>.</p>}
      <button className="mt-8 w-full rounded-full bg-ebene px-6 py-4 text-sm text-velin">Confirmer et envoyer sur WhatsApp</button>
      <p className="mt-3 text-center text-xs text-ebene/50">WhatsApp s’ouvrira avec le récapitulatif à envoyer à Jiphi Music ({SITE.telephone}).</p>
    </form>
    <aside className="h-fit rounded-[24px] bg-ebene p-6 text-velin md:p-9"><p className="kicker text-laiton">Récapitulatif</p><ul className="mt-6 divide-y divide-velin/10">{items.map((l) => <li key={`${l.slug}-${l.option}`} className="flex justify-between gap-4 py-4 text-sm"><span>{l.qte} × {l.api?.titre || l.p!.nom}{l.option && <small className="block text-velin/50">{l.option}</small>}</span><span className="shrink-0">{prix((l.p?.prix || l.api?.prix || 0) * l.qte)}</span></li>)}</ul><div className="mt-5 flex justify-between border-t border-velin/15 pt-5"><span>Total indicatif</span><b>{prix(total)}</b></div><p className="mt-4 text-xs leading-relaxed text-velin/55">Les tarifs et la disponibilité seront confirmés par la boutique avant validation définitive.</p></aside>
  </div>;
}
