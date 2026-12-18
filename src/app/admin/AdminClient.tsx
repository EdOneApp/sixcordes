"use client";
import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { Loader2 } from "lucide-react";

type ProductImage = { url: string; fileId: string | null };
type Category = { _id?: string; id?: string; title: string; description?: string; active?: boolean };
type Price = { label: string; amount: number; promoAmount?: number };
type Product = { id: string; title: string; description: string; categoryId: string; prices: Price[]; images: ProductImage[]; tiktokLinks?: string[]; featured?: boolean; sold?: boolean; active: boolean };
type Order = { id: string; orderNumber: string; customer: { name: string; phone: string; address: string }; items: { title: string; quantity: number; subtotal: number }[]; total: number; status: string; createdAt: string };
type Tab = "orders" | "products" | "categories";

const apiRoot = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");
const statusList = ["nouvelle", "confirmée", "en préparation", "expédiée", "terminée", "annulée"];
const MAX_IMAGES = 4;
const TIKTOK_URL_RE = /^https:\/\/(www\.|vm\.|vt\.)?tiktok\.com\//;
const emptyProductForm = { title: "", description: "", categoryId: "", prices: "Prix standard: 0", tiktok1: "", tiktok2: "", featured: true, sold: false };
function formatPriceLine(p: Price) { return p.promoAmount != null ? `${p.label}: ${p.amount} / ${p.promoAmount}` : `${p.label}: ${p.amount}`; }
function parsePriceLines(text: string): Price[] {
  return text.split("\n").map((line) => {
    const [label, rest] = line.split(":");
    const [amount, promoAmount] = (rest || "").split("/").map((v) => Number(v?.trim()));
    const price: Price = { label: label?.trim() || "", amount };
    if (Number.isFinite(promoAmount) && promoAmount < amount) price.promoAmount = promoAmount;
    return price;
  }).filter((price) => price.label && Number.isFinite(price.amount));
}

export default function AdminClient() {
  const [token, setToken] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [forgot, setForgot] = useState(false);
  const [reset, setReset] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("orders");
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [productForm, setProductForm] = useState(emptyProductForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [categoryTitle, setCategoryTitle] = useState("");
  const [images, setImages] = useState<ProductImage[]>([]);
  const [busy, setBusy] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ current: "", next: "" });
  const [productSearch, setProductSearch] = useState("");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("");
  const [categorySearch, setCategorySearch] = useState("");

  const request = useCallback(async (path: string, init: RequestInit = {}) => {
    if (!apiRoot) throw new Error("L’API n’est pas configurée. Ajoutez NEXT_PUBLIC_API_URL dans les variables du build GitHub Pages.");
    const headers = new Headers(init.headers);
    if (token) headers.set("Authorization", `Bearer ${token}`);
    if (init.body && !(init.body instanceof FormData)) headers.set("Content-Type", "application/json");
    const response = await fetch(`${apiRoot}${path}`, { ...init, headers });
    const data = response.status === 204 ? null : await response.json();
    if (!response.ok) throw new Error(data?.error || "La requête a échoué.");
    return data;
  }, [token]);

  const load = useCallback(async () => {
    const [c, p, o] = await Promise.all([request("/api/admin/categories"), request("/api/admin/products"), request("/api/admin/orders")]);
    setCategories(c); setProducts(p); setOrders(o);
  }, [request]);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setReset(params.has("token"));
    setEmail(params.get("email") || "");
  }, []);
  useEffect(() => { if (!token) return; load().catch((e) => { setError(e.message); if (/Session invalide/.test(e.message)) setToken(""); }); }, [load, token]);

  async function submit(event: FormEvent<HTMLFormElement>, action: () => Promise<unknown>) {
    event.preventDefault(); setBusy(true); setError(""); setNotice("");
    try { const result = await action(); if (typeof result === "string") setNotice(result); }
    catch (e) { setError(e instanceof Error ? e.message : "Une erreur est survenue."); }
    finally { setBusy(false); }
  }

  async function login() {
    const data = await request("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    setToken(data.token); setEmail(data.email); setPassword(""); setNotice("");
  }
  async function sendReset() {
    const data = await request("/api/auth/forgot-password", { method: "POST", body: JSON.stringify({ email }) });
    return data.message;
  }
  async function changePassword(form: FormData) {
    const params = new URLSearchParams(window.location.search);
    const data = await request("/api/auth/reset-password", { method: "POST", body: JSON.stringify({ email, token: params.get("token"), password: form.get("password") }) });
    history.replaceState(null, "", "/admin"); setReset(false); return data.message;
  }
  async function createCategory() {
    await request("/api/admin/categories", { method: "POST", body: JSON.stringify({ title: categoryTitle }) });
    setCategoryTitle(""); await load(); return "Catégorie ajoutée.";
  }
  async function toggleCategory(category: Category) {
    await request(`/api/admin/categories/${category.id || category._id}`, { method: "PATCH", body: JSON.stringify({ active: !category.active }) });
    await load();
  }
  async function uploadImage(file?: File) {
    if (!file) return;
    if (images.length >= MAX_IMAGES) throw new Error(`4 photos maximum par produit.`);
    const form = new FormData(); form.append("image", file);
    const data = await request("/api/admin/media", { method: "POST", body: form });
    setImages((list) => [...list, { url: data.url, fileId: data.fileId }]);
  }
  async function handleImageUpload(fileList?: FileList | null) {
    if (!fileList?.length) return;
    setBusy(true); setUploadingImages(true); setError(""); setNotice("");
    try { for (const file of Array.from(fileList).slice(0, MAX_IMAGES - images.length)) await uploadImage(file); setNotice("Photo(s) téléversée(s)."); }
    catch (e) { setError(e instanceof Error ? e.message : "Échec du téléversement."); }
    finally { setBusy(false); setUploadingImages(false); }
  }
  function removeImage(index: number) { setImages((list) => list.filter((_, i) => i !== index)); }
  function startEdit(product: Product) {
    setEditingId(product.id);
    setProductForm({ title: product.title, description: product.description, categoryId: product.categoryId, prices: product.prices.map(formatPriceLine).join("\n"), tiktok1: product.tiktokLinks?.[0] || "", tiktok2: product.tiktokLinks?.[1] || "", featured: product.featured !== false, sold: product.sold === true });
    setImages(product.images || []);
    setTab("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function cancelEdit() { setEditingId(null); setProductForm(emptyProductForm); setImages([]); }
  async function saveProduct() {
    const prices = parsePriceLines(productForm.prices);
    const tiktokLinks = [productForm.tiktok1, productForm.tiktok2].map((v) => v.trim()).filter((url) => TIKTOK_URL_RE.test(url));
    const body = JSON.stringify({ title: productForm.title, description: productForm.description, categoryId: productForm.categoryId, prices, images, tiktokLinks, featured: productForm.featured, sold: productForm.sold });
    if (editingId) await request(`/api/admin/products/${editingId}`, { method: "PATCH", body });
    else await request("/api/admin/products", { method: "POST", body });
    cancelEdit(); await load(); return editingId ? "Produit mis à jour." : "Produit ajouté.";
  }
  async function deleteProduct(product: Product) {
    if (!confirm(`Supprimer définitivement "${product.title}" et ses photos ? Cette action est irréversible.`)) return;
    setBusy(true); setError(""); setNotice("");
    try { await request(`/api/admin/products/${product.id}`, { method: "DELETE" }); if (editingId === product.id) cancelEdit(); await load(); setNotice("Produit supprimé définitivement."); }
    catch (e) { setError(e instanceof Error ? e.message : "Échec de la suppression."); }
    finally { setBusy(false); }
  }
  async function setOrderStatus(order: Order, status: string) {
    await request(`/api/admin/orders/${order.id}`, { method: "PATCH", body: JSON.stringify({ status }) }); await load();
  }
  async function changeOrderStatus(order: Order, status: string) {
    setBusy(true); setError(""); setNotice("");
    try { await setOrderStatus(order, status); setNotice(`Statut ${order.orderNumber} mis à jour.`); }
    catch (e) { setError(e instanceof Error ? e.message : "Échec de la mise à jour."); }
    finally { setBusy(false); }
  }
  async function changeAdminPassword() {
    const result = await request("/api/admin/password", { method: "POST", body: JSON.stringify({ currentPassword: passwordForm.current, newPassword: passwordForm.next }) });
    setPasswordForm({ current: "", next: "" }); return result.message;
  }

  const categoryTitleOf = useCallback((id: string) => categories.find((c) => (c.id || c._id) === id)?.title || "Produit", [categories]);
  const filteredProducts = useMemo(() => { const q = productSearch.trim().toLowerCase(); if (!q) return products; return products.filter((p) => p.title.toLowerCase().includes(q) || categoryTitleOf(p.categoryId).toLowerCase().includes(q)); }, [products, productSearch, categoryTitleOf]);
  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders.filter((o) => (!orderStatusFilter || o.status === orderStatusFilter) && (!q || o.orderNumber.toLowerCase().includes(q) || o.customer.name.toLowerCase().includes(q) || o.customer.phone.includes(q)));
  }, [orders, orderSearch, orderStatusFilter]);
  const filteredCategories = useMemo(() => { const q = categorySearch.trim().toLowerCase(); if (!q) return categories; return categories.filter((c) => c.title.toLowerCase().includes(q)); }, [categories, categorySearch]);
  const stats = useMemo(() => {
    const revenue = orders.filter((o) => o.status !== "annulée").reduce((sum, o) => sum + o.total, 0);
    const pending = orders.filter((o) => o.status === "nouvelle").length;
    return { revenue, pending, orders: orders.length, products: products.filter((p) => p.active).length, categories: categories.length };
  }, [orders, products, categories]);

  const input = "w-full rounded-xl border border-ebene/15 bg-white px-4 py-3 text-sm outline-none focus:border-laiton-fonce";
  const search = "w-full max-w-sm rounded-full border border-ebene/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-laiton-fonce";

  if (reset) return <section className="mx-auto max-w-lg rounded-[24px] bg-papier p-7 md:p-10"><p className="kicker text-laiton-fonce">Sécurité du compte</p><h1 className="display mt-3 text-4xl">Nouveau mot de passe</h1><form onSubmit={(e) => { e.preventDefault(); const form = new FormData(e.currentTarget); void submit(e, () => changePassword(form)); }} className="mt-8 grid gap-4"><label className="grid gap-2 text-sm">Nouveau mot de passe (12 caractères minimum)<input required minLength={12} type="password" name="password" autoComplete="new-password" className={input} /></label><button disabled={busy} className="rounded-full bg-ebene px-5 py-3 text-sm text-velin">Changer le mot de passe</button></form><Messages error={error} notice={notice} /></section>;
  if (!token) return <section className="mx-auto max-w-lg rounded-[24px] bg-papier p-7 md:p-10"><p className="kicker text-laiton-fonce">Jiphi Music</p><h1 className="display mt-3 text-4xl">Administration</h1>{!forgot ? <form onSubmit={(e) => void submit(e, login)} className="mt-8 grid gap-4"><label className="grid gap-2 text-sm">E-mail<input required type="email" autoComplete="username" className={input} value={email} onChange={(e) => setEmail(e.target.value)} /></label><label className="grid gap-2 text-sm">Mot de passe<input required type="password" autoComplete="current-password" className={input} value={password} onChange={(e) => setPassword(e.target.value)} /></label><button disabled={busy} className="rounded-full bg-ebene px-5 py-3 text-sm text-velin">Se connecter</button><button type="button" onClick={() => { setForgot(true); setError(""); }} className="text-sm underline underline-offset-4">Mot de passe oublié ?</button></form> : <form onSubmit={(e) => void submit(e, sendReset)} className="mt-8 grid gap-4"><p className="text-sm text-ebene/60">Un lien temporaire sera envoyé si cette adresse est liée au compte admin.</p><label className="grid gap-2 text-sm">E-mail du compte<input required type="email" className={input} value={email} onChange={(e) => setEmail(e.target.value)} /></label><button disabled={busy} className="rounded-full bg-ebene px-5 py-3 text-sm text-velin">Envoyer le lien</button><button type="button" onClick={() => setForgot(false)} className="text-sm underline underline-offset-4">Retour à la connexion</button></form>}<Messages error={error} notice={notice} /></section>;

  return <section className="mx-auto max-w-[1400px]">
    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="kicker text-laiton-fonce">Jiphi Music</p><h1 className="display mt-2 text-5xl">Tableau de bord</h1><p className="mt-2 text-sm text-ebene/55">Connecté : {email}</p></div><button onClick={() => setToken("")} className="self-start rounded-full border border-ebene/20 px-5 py-2 text-sm">Se déconnecter</button></div>

    <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      <StatCard label="Chiffre d’affaires" value={`${stats.revenue.toLocaleString("fr-FR")} FCFA`} />
      <StatCard label="Commandes" value={String(stats.orders)} />
      <StatCard label="Nouvelles commandes" value={String(stats.pending)} accent={stats.pending > 0} />
      <StatCard label="Produits actifs" value={String(stats.products)} />
      <StatCard label="Catégories" value={String(stats.categories)} />
    </div>

    <nav className="mt-8 flex flex-wrap gap-2">{(["orders", "products", "categories"] as Tab[]).map((value) => <button key={value} onClick={() => setTab(value)} className={`rounded-full px-5 py-2.5 text-sm transition ${tab === value ? "bg-ebene text-velin" : "bg-papier hover:bg-velin-2"}`}>{value === "orders" ? `Commandes (${orders.length})` : value === "products" ? `Produits (${products.length})` : `Catégories (${categories.length})`}</button>)}</nav>
    <Messages error={error} notice={notice} />

    {tab === "categories" && <div className="mt-6 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
      <form onSubmit={(e) => void submit(e, createCategory)} className="h-fit rounded-[24px] bg-papier p-6"><h2 className="display text-3xl">Nouvelle catégorie</h2><input required maxLength={100} value={categoryTitle} onChange={(e) => setCategoryTitle(e.target.value)} placeholder="Ex. Guitares" className={`${input} mt-5`} /><button disabled={busy} className="mt-4 rounded-full bg-ebene px-5 py-3 text-sm text-velin">Créer la catégorie</button></form>
      <div>
        <input value={categorySearch} onChange={(e) => setCategorySearch(e.target.value)} placeholder="Rechercher une catégorie…" className={search} />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">{filteredCategories.map((c) => <article key={c.id || c._id} className="rounded-2xl bg-papier p-5"><div className="flex items-start justify-between gap-3"><h3 className="font-serif text-2xl">{c.title}</h3><button onClick={() => void toggleCategory(c)} className={`shrink-0 rounded-full px-3 py-1 text-xs ${c.active === false ? "bg-ebene/10 text-ebene/50" : "bg-[#dfe7d6] text-[#2f4a24]"}`}>{c.active === false ? "Masquée" : "Visible"}</button></div><p className="mt-1 text-xs text-ebene/50">{c.description || "Catégorie boutique"}</p></article>)}{!filteredCategories.length && <p className="text-sm text-ebene/50">Aucune catégorie ne correspond.</p>}</div>
      </div>
    </div>}

    {tab === "products" && <div className="mt-6 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
      <form onSubmit={(e) => void submit(e, saveProduct)} className="grid h-fit gap-4 rounded-[24px] bg-papier p-6">
        <div className="flex items-center justify-between"><h2 className="display text-3xl">{editingId ? "Modifier le produit" : "Ajouter un produit"}</h2>{editingId && <button type="button" onClick={cancelEdit} className="text-xs underline underline-offset-4">Annuler</button>}</div>
        <input required maxLength={160} value={productForm.title} onChange={(e) => setProductForm({ ...productForm, title: e.target.value })} placeholder="Titre du produit" className={input} />
        <textarea required maxLength={6000} rows={4} value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} placeholder="Description" className={input} />
        <select required value={productForm.categoryId} onChange={(e) => setProductForm({ ...productForm, categoryId: e.target.value })} className={input}><option value="">Choisir une catégorie</option>{categories.map((c) => <option key={c.id || c._id} value={c.id || c._id}>{c.title}</option>)}</select>
        <label className="grid gap-2 text-sm">Prix et variantes (une ligne par prix — ajoutez « / prix promo » pour une promotion)<textarea required rows={3} value={productForm.prices} onChange={(e) => setProductForm({ ...productForm, prices: e.target.value })} placeholder={'Standard: 25000\nPack: 40000 / 32000'} className={input} /></label>
        <div className="grid gap-2">
          <p className="text-sm">Vidéos TikTok (facultatif — affichées et lues automatiquement sur la fiche produit)</p>
          <input type="url" value={productForm.tiktok1} onChange={(e) => setProductForm({ ...productForm, tiktok1: e.target.value })} placeholder="https://www.tiktok.com/@jiphi01/video/…" className={input} />
          <input type="url" value={productForm.tiktok2} onChange={(e) => setProductForm({ ...productForm, tiktok2: e.target.value })} placeholder="https://www.tiktok.com/@jiphi01/video/… (2ᵉ lien, facultatif)" className={input} />
        </div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={productForm.featured} onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })} />Afficher en tête sur l’accueil</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={productForm.sold} onChange={(e) => setProductForm({ ...productForm, sold: e.target.checked })} />Marquer comme vendu</label>
        <div>
          <p className="text-sm">Photos — {images.length}/{MAX_IMAGES}</p>
          {(images.length > 0 || uploadingImages) && <div className="mt-2 flex flex-wrap gap-3">
            {images.map((img, i) => <div key={img.fileId || img.url} className="relative h-20 w-20 overflow-hidden rounded-xl bg-velin-2"><img src={img.url} alt="" className="h-full w-full object-cover" /><button type="button" onClick={() => removeImage(i)} aria-label="Retirer la photo" className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-ebene/80 text-xs text-velin">×</button></div>)}
            {uploadingImages && <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-velin-2"><Loader2 className="h-5 w-5 animate-spin text-ebene/40" /></div>}
          </div>}
          {images.length < MAX_IMAGES && <input type="file" multiple accept="image/jpeg,image/png,image/webp" disabled={uploadingImages} onChange={(e) => void handleImageUpload(e.currentTarget.files)} className="mt-3 text-sm" />}
          <p className="mt-1 text-xs text-ebene/55">JPG, PNG ou WebP · 5 Mo chacune · 4 photos maximum.</p>
        </div>
        <button disabled={busy || !categories.length} className="rounded-full bg-ebene px-5 py-3 text-sm text-velin">{editingId ? "Enregistrer les modifications" : "Enregistrer le produit"}</button>
      </form>
      <div>
        <input value={productSearch} onChange={(e) => setProductSearch(e.target.value)} placeholder="Rechercher un produit…" className={search} />
        <div className="mt-4 grid content-start gap-3 sm:grid-cols-2">
          {filteredProducts.map((p) => <article key={p.id} className="rounded-2xl bg-papier p-5">
            {p.images?.[0]?.url && <div className="mb-3 aspect-video overflow-hidden rounded-xl bg-velin-2"><img src={p.images[0].url} alt="" className="h-full w-full object-cover" /></div>}
            <div className="flex items-start justify-between gap-2"><p className="kicker text-laiton-fonce">{categoryTitleOf(p.categoryId)}</p><div className="flex gap-1.5">{!!p.tiktokLinks?.length && <span className="kicker rounded-full bg-[#010101] px-2.5 py-1 !text-[0.55rem] text-velin">TikTok · {p.tiktokLinks.length}</span>}{p.sold && <span className="kicker rounded-full bg-ebene px-2.5 py-1 !text-[0.55rem] text-velin">Vendu</span>}</div></div>
            <h3 className="mt-2 font-serif text-2xl">{p.title}</h3>
            <p className="mt-2 line-clamp-3 text-sm text-ebene/55">{p.description}</p>
            <p className="mt-4 text-xs">{p.prices.map((price) => price.promoAmount != null ? `${price.label} · ${price.amount.toLocaleString("fr-FR")} → ${price.promoAmount.toLocaleString("fr-FR")} FCFA (promo)` : `${price.label} · ${price.amount.toLocaleString("fr-FR")} FCFA`).join(" / ")}</p>
            <div className="mt-4 flex gap-2"><button type="button" onClick={() => startEdit(p)} className="rounded-full border border-ebene/20 px-4 py-2 text-xs">Modifier</button><button type="button" onClick={() => void deleteProduct(p)} className="rounded-full border border-red-200 px-4 py-2 text-xs text-red-700">Supprimer</button></div>
          </article>)}
          {!filteredProducts.length && <p className="text-sm text-ebene/50">Aucun produit ne correspond.</p>}
        </div>
      </div>
    </div>}

    {tab === "orders" && <div className="mt-6">
      <div className="flex flex-wrap gap-3"><input value={orderSearch} onChange={(e) => setOrderSearch(e.target.value)} placeholder="Rechercher par référence, nom, téléphone…" className={search} /><select value={orderStatusFilter} onChange={(e) => setOrderStatusFilter(e.target.value)} className={`${input} !w-auto`}><option value="">Tous les statuts</option>{statusList.map((s) => <option key={s}>{s}</option>)}</select></div>
      <div className="mt-4 grid gap-4">{filteredOrders.length ? filteredOrders.map((order) => <article key={order.id} className="rounded-[22px] bg-papier p-5 md:p-7"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="kicker text-laiton-fonce">{order.orderNumber} · {new Date(order.createdAt).toLocaleString("fr-FR")}</p><h2 className="mt-2 font-serif text-2xl">{order.customer.name}</h2><p className="mt-1 text-sm text-ebene/60">{order.customer.phone} · {order.customer.address}</p></div><select aria-label={`Statut ${order.orderNumber}`} value={order.status} onChange={(e) => void changeOrderStatus(order, e.target.value)} className={input + " !w-auto"}>{statusList.map((status) => <option key={status}>{status}</option>)}</select></div><ul className="mt-4 grid gap-1 border-t border-ebene/10 pt-4 text-sm">{order.items.map((item, i) => <li key={`${item.title}-${i}`}>{item.quantity} × {item.title} · {item.subtotal.toLocaleString("fr-FR")} FCFA</li>)}</ul><p className="mt-4 text-right font-medium">Total {order.total.toLocaleString("fr-FR")} FCFA</p></article>) : <div className="rounded-[22px] bg-papier p-10 text-center text-sm text-ebene/55">{orders.length ? "Aucune commande ne correspond à la recherche." : "Les commandes reçues apparaîtront ici."}</div>}</div>
    </div>}

    <form onSubmit={(e) => void submit(e, changeAdminPassword)} className="mt-12 grid max-w-2xl gap-4 rounded-[24px] border border-ebene/10 bg-papier p-6 md:grid-cols-2"><h2 className="display text-3xl md:col-span-2">Changer le mot de passe</h2><input required type="password" minLength={12} autoComplete="current-password" placeholder="Mot de passe actuel" value={passwordForm.current} onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })} className={input} /><input required type="password" minLength={12} autoComplete="new-password" placeholder="Nouveau mot de passe (12 caractères min.)" value={passwordForm.next} onChange={(e) => setPasswordForm({ ...passwordForm, next: e.target.value })} className={input} /><button disabled={busy} className="rounded-full bg-ebene px-5 py-3 text-sm text-velin md:col-span-2 md:justify-self-start">Mettre à jour le mot de passe</button></form>
  </section>;
}

function StatCard({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return <div className={`rounded-2xl p-4 ${accent ? "bg-laiton text-ebene" : "bg-papier"}`}><p className="kicker !text-[0.6rem] text-ebene/55">{label}</p><p className="mt-1 font-serif text-2xl leading-tight">{value}</p></div>;
}

function Messages({ error, notice }: { error: string; notice: string }) { return <>{error && <p role="alert" className="mt-4 rounded-xl bg-red-100 px-4 py-3 text-sm text-red-900">{error}</p>}{notice && <p role="status" className="mt-4 rounded-xl bg-green-100 px-4 py-3 text-sm text-green-900">{notice}</p>}</>; }
