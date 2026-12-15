"use client";
import { FormEvent, useState } from "react";
import { prix } from "@/lib/data";

type TrackedOrder = { orderNumber: string; status: string; createdAt: string; items: { title: string; quantity: number; subtotal: number }[]; total: number };
const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

export default function SuiviClient() {
  const [number, setNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const input = "w-full rounded-xl border border-ebene/15 bg-white px-4 py-3 text-sm outline-none focus:border-laiton-fonce";
  async function submit(e: FormEvent) {
    e.preventDefault(); setLoading(true); setOrder(null); setError("");
    try {
      if (!apiUrl) throw new Error("Le suivi sera disponible dès que la boutique connectera son service de commande.");
      const query = new URLSearchParams({ number, phone });
      const response = await fetch(`${apiUrl}/api/orders/track?${query}`);
      const data = await response.json(); if (!response.ok) throw new Error(data.error || "Suivi indisponible."); setOrder(data);
    } catch (e) { setError(e instanceof Error ? e.message : "Une erreur est survenue."); }
    finally { setLoading(false); }
  }
  return <section className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[.8fr_1.2fr]"><form onSubmit={submit} className="h-fit rounded-[24px] bg-papier p-6 md:p-8"><p className="kicker text-laiton-fonce">Suivi de commande</p><h2 className="display mt-3 text-4xl">Où en est-elle ?</h2><p className="mt-3 text-sm text-ebene/60">Saisissez la référence reçue sur WhatsApp et le téléphone fourni à la commande.</p><div className="mt-7 grid gap-4"><label className="grid gap-2 text-sm">Référence<input required value={number} onChange={(e) => setNumber(e.target.value)} placeholder="JM-…" className={input} /></label><label className="grid gap-2 text-sm">Téléphone de commande<input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={input} /></label><button disabled={loading} className="rounded-full bg-ebene px-5 py-3.5 text-sm text-velin">{loading ? "Recherche…" : "Consulter le suivi"}</button></div>{error && <p role="alert" className="mt-4 text-sm text-palissandre">{error}</p>}</form>{order ? <article className="rounded-[24px] bg-ebene p-6 text-velin md:p-8"><p className="kicker text-laiton">{order.orderNumber}</p><h2 className="display mt-3 text-4xl">Commande {order.status}</h2><p className="mt-2 text-sm text-velin/55">Créée le {new Date(order.createdAt).toLocaleDateString("fr-FR")}</p><ul className="mt-7 divide-y divide-velin/10">{order.items.map((item, i) => <li key={`${item.title}-${i}`} className="flex justify-between gap-4 py-3 text-sm"><span>{item.quantity} × {item.title}</span><span>{prix(item.subtotal)}</span></li>)}</ul><p className="mt-5 flex justify-between border-t border-velin/15 pt-5">Total <b>{prix(order.total)}</b></p></article> : <div className="flex min-h-64 items-center justify-center rounded-[24px] border border-dashed border-ebene/15 p-8 text-center text-sm text-ebene/45">Votre statut et le récapitulatif apparaîtront ici après recherche.</div>}</section>;
}
