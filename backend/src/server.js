import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import nodemailer from 'nodemailer';
import { MongoClient, ObjectId } from 'mongodb';
import { randomBytes, createHash } from 'node:crypto';

const required = ['MONGODB_URI', 'JWT_SECRET', 'ADMIN_EMAIL', 'FRONTEND_ORIGIN', 'EMAIL_HOST_USER', 'EMAIL_HOST_PASSWORD'];
const missing = required.filter((key) => !process.env[key]);
if (missing.length) throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
if (process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters.');

const app = express();
const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
const db = client.db(process.env.MONGODB_DB || 'jiphi_music');
const admins = db.collection('admins');
const categories = db.collection('categories');
const products = db.collection('products');
const orders = db.collection('orders');
const resets = db.collection('password_resets');

await Promise.all([
  admins.createIndex({ email: 1 }, { unique: true }),
  categories.createIndex({ slug: 1 }, { unique: true }),
  products.createIndex({ slug: 1 }, { unique: true }),
  orders.createIndex({ orderNumber: 1 }, { unique: true }),
  orders.createIndex({ createdAt: -1 }),
  resets.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
]);

const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
if (!(await admins.findOne({ email }))) {
  if (!process.env.ADMIN_PASSWORD) throw new Error('ADMIN_PASSWORD is required once to create the initial administrator.');
  if (process.env.ADMIN_PASSWORD.length < 12) throw new Error('ADMIN_PASSWORD must contain at least 12 characters.');
  await admins.insertOne({ email, passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12), createdAt: new Date() });
  console.log(`Initial admin created for ${email}. Remove ADMIN_PASSWORD from the host after first deploy.`);
}

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
const allowedOrigins = (process.env.FRONTEND_ORIGIN || '').split(',').map((value) => value.trim()).filter(Boolean);
app.use(cors({ origin(origin, done) { if (!origin || allowedOrigins.includes(origin)) return done(null, true); done(new Error('Origin not allowed')); } }));
app.use(express.json({ limit: '1mb' }));
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false }));
app.use('/api/orders', rateLimit({ windowMs: 15 * 60 * 1000, limit: 15, standardHeaders: true, legacyHeaders: false }));

const safeId = (id) => ObjectId.isValid(id) ? new ObjectId(id) : null;
const slugify = (text) => String(text || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
// Pre-migration documents stored plain imageUrls strings; synthesize {url, fileId: null}
// so they still display (fileId: null just means that old photo can't be auto-cleaned).
const imagesOf = (product) => product.images || (product.imageUrls || []).map((url) => ({ url, fileId: null }));
const adminProduct = ({ _id, imageUrls, ...product }) => ({ id: String(_id), ...product, images: imagesOf({ imageUrls, ...product }) });
const publicProduct = ({ _id, images, imageUrls, ...product }) => ({ id: String(_id), ...product, imageUrls: imagesOf({ images, imageUrls }).map((item) => item.url) });
const tokenFor = (admin) => jwt.sign({ sub: String(admin._id), email: admin.email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h', issuer: 'jiphi-music-api', audience: 'jiphi-music-admin' });

function auth(req, res, next) {
  try {
    const value = req.headers.authorization || '';
    if (!value.startsWith('Bearer ')) return res.status(401).json({ error: 'Connexion requise.' });
    req.admin = jwt.verify(value.slice(7), process.env.JWT_SECRET, { issuer: 'jiphi-music-api', audience: 'jiphi-music-admin' });
    next();
  } catch { return res.status(401).json({ error: 'Session invalide ou expirée.' }); }
}

const IMAGEKIT_URL_RE = /^https:\/\/ik\.imagekit\.io\/[a-zA-Z0-9_-]+\//;
const TIKTOK_URL_RE = /^https:\/\/(www\.|vm\.|vt\.)?tiktok\.com\//;
function validatedProduct(body) {
  const title = String(body.title || '').trim().slice(0, 160);
  const description = String(body.description || '').trim().slice(0, 6000);
  const categoryId = safeId(body.categoryId);
  const prices = Array.isArray(body.prices) ? body.prices.map((item) => {
    const amount = Number(item.amount);
    const promoAmount = Number(item.promoAmount);
    const validPromo = Number.isInteger(promoAmount) && promoAmount >= 0 && promoAmount < amount;
    return { label: String(item.label || '').trim().slice(0, 80), amount, ...(validPromo ? { promoAmount } : {}) };
  }).filter((item) => item.label && Number.isFinite(item.amount) && item.amount >= 0 && item.amount <= 100000000).slice(0, 20) : [];
  const images = Array.isArray(body.images) ? body.images.map((item) => ({ url: String(item?.url || ''), fileId: String(item?.fileId || '') })).filter((item) => IMAGEKIT_URL_RE.test(item.url) && item.fileId).slice(0, 4) : [];
  const tiktokLinks = Array.isArray(body.tiktokLinks) ? body.tiktokLinks.map((item) => String(item || '').trim()).filter((url) => TIKTOK_URL_RE.test(url)).slice(0, 2) : [];
  if (!title || !description || !categoryId || !prices.length || prices.some((price) => !Number.isInteger(price.amount))) return null;
  return { title, description, categoryId, prices, images, tiktokLinks, sold: body.sold === true, featured: body.featured === true, active: body.active !== false, updatedAt: new Date() };
}
async function deleteImageKitFile(fileId) {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey || !fileId) return;
  try {
    const authHeader = `Basic ${Buffer.from(`${privateKey}:`).toString('base64')}`;
    await fetch(`https://api.imagekit.io/v1/files/${fileId}`, { method: 'DELETE', headers: { Authorization: authHeader }, signal: AbortSignal.timeout(15000) });
  } catch (e) { console.error('ImageKit delete failed', fileId, e.message); }
}

app.get('/health', (_req, res) => res.json({ ok: true, service: 'jiphi-music-api' }));

// Public catalogue: admin-managed content from MongoDB.
app.get('/api/categories', async (_req, res, next) => { try { res.json(await categories.find({ active: true }).sort({ title: 1 }).toArray()); } catch (e) { next(e); } });
app.get('/api/products', async (req, res, next) => {
  try {
    const filter = { active: true };
    if (req.query.category) filter.categoryId = safeId(req.query.category) || new ObjectId('000000000000000000000000');
    const result = await products.find(filter).sort({ featured: -1, updatedAt: -1 }).limit(200).toArray();
    res.json(result.map(publicProduct));
  } catch (e) { next(e); }
});
app.get('/api/products/:slug', async (req, res, next) => {
  try {
    const product = await products.findOne({ slug: String(req.params.slug || '').trim(), active: true });
    if (!product) return res.sendStatus(404);
    res.json(publicProduct(product));
  } catch (e) { next(e); }
});
const orderLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false });
app.get('/api/orders/track', orderLimiter, async (req, res, next) => {
  try {
    const orderNumber = String(req.query.number || '').trim().toUpperCase().slice(0, 40);
    const phone = String(req.query.phone || '').replace(/[^+\d]/g, '').slice(0, 32);
    if (!orderNumber || !phone) return res.status(400).json({ error: 'Référence et téléphone obligatoires.' });
    const order = await orders.findOne({ orderNumber });
    const storedPhone = String(order?.customer?.phone || '').replace(/[^+\d]/g, '').slice(0, 32);
    if (storedPhone !== phone) return res.status(404).json({ error: 'Commande introuvable. Vérifiez la référence et le téléphone.' });
    if (!order) return res.status(404).json({ error: 'Commande introuvable. Vérifiez la référence et le téléphone.' });
    res.json({ orderNumber: order.orderNumber, status: order.status, createdAt: order.createdAt, items: order.items.map(({ title, quantity, subtotal }) => ({ title, quantity, subtotal })), total: order.total });
  } catch (e) { next(e); }
});

// Customers submit orders; no payment details are collected or stored.
app.post('/api/orders', async (req, res, next) => {
  try {
    const { customer = {}, items = [], paymentMethod } = req.body || {};
    const name = String(customer.name || '').trim().slice(0, 120);
    const phone = String(customer.phone || '').trim().slice(0, 32);
    const address = String(customer.address || '').trim().slice(0, 400);
    if (!name || !phone || !address || !Array.isArray(items) || !items.length || items.length > 30) return res.status(400).json({ error: 'Coordonnées ou panier incomplets.' });
    if (paymentMethod !== 'delivery') return res.status(400).json({ error: 'Le paiement en ligne sera bientôt disponible.' });
    const normalized = [];
    let total = 0;
    for (const line of items) {
      const id = safeId(line.productId);
      const quantity = Math.floor(Number(line.quantity));
      const product = id ? await products.findOne({ _id: id, active: true }) : await products.findOne({ slug: String(line.slug || ''), active: true });
      const price = product?.prices.find((candidate) => candidate.label === line.priceLabel);
      if (!product || !price || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) return res.status(400).json({ error: 'Un article ou son prix a changé. Actualisez le panier.' });
      normalized.push({ productId: product._id, title: product.title, priceLabel: price.label, unitPrice: price.amount, quantity, subtotal: price.amount * quantity });
      total += price.amount * quantity;
    }
    const orderNumber = `JM-${Date.now().toString(36).toUpperCase()}-${randomBytes(2).toString('hex').toUpperCase()}`;
    const order = { orderNumber, customer: { name, phone, address }, items: normalized, total, currency: 'XOF', paymentMethod, status: 'nouvelle', createdAt: new Date(), updatedAt: new Date() };
    await orders.insertOne(order);
    res.status(201).json({ orderNumber, total, status: order.status });
  } catch (e) { next(e); }
});

// Admin authentication and email password reset. Reset tokens are stored hashed and expire.
app.post('/api/auth/login', async (req, res, next) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const admin = await admins.findOne({ email });
    if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) return res.status(401).json({ error: 'Identifiants incorrects.' });
    res.json({ token: tokenFor(admin), email: admin.email });
  } catch (e) { next(e); }
});
app.post('/api/auth/forgot-password', async (req, res, next) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const admin = await admins.findOne({ email });
    if (admin && process.env.EMAIL_HOST_USER && process.env.EMAIL_HOST_PASSWORD) {
      const token = randomBytes(32).toString('base64url');
      await resets.deleteMany({ adminId: admin._id });
      await resets.insertOne({ adminId: admin._id, tokenHash: createHash('sha256').update(token).digest('hex'), expiresAt: new Date(Date.now() + 30 * 60 * 1000) });
      const origin = allowedOrigins[0];
      const link = `${origin}/admin?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;
      const port = Number(process.env.EMAIL_PORT || 587);
      const useSsl = ['1', 'true', 'yes'].includes(String(process.env.EMAIL_USE_SSL || '').toLowerCase());
      const useTls = ['1', 'true', 'yes'].includes(String(process.env.EMAIL_USE_TLS || '').toLowerCase());
      const transport = nodemailer.createTransport({ host: process.env.MAIL_HOST || 'smtp.gmail.com', port, secure: useSsl || port === 465, requireTLS: useTls && !useSsl, auth: { user: process.env.EMAIL_HOST_USER, pass: process.env.EMAIL_HOST_PASSWORD } });
      await transport.sendMail({ from: process.env.SERVER_EMAIL || process.env.EMAIL_HOST_USER, to: email, subject: 'Réinitialisation du mot de passe · Jiphi Music', text: `Pour choisir un nouveau mot de passe dans les 30 minutes, ouvrez ce lien : ${link}\nSi vous n'avez pas demandé cette réinitialisation, ignorez ce message.` });
    }
    res.json({ message: 'Si cette adresse correspond au compte administrateur, un lien de réinitialisation va être envoyé.' });
  } catch (e) { next(e); }
});
app.post('/api/auth/reset-password', async (req, res, next) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const tokenHash = createHash('sha256').update(String(req.body?.token || '')).digest('hex');
    const password = String(req.body?.password || '');
    if (password.length < 12) return res.status(400).json({ error: 'Choisissez au moins 12 caractères.' });
    const admin = await admins.findOne({ email });
    const reset = admin && await resets.findOne({ adminId: admin._id, tokenHash, expiresAt: { $gt: new Date() } });
    if (!admin || !reset) return res.status(400).json({ error: 'Lien invalide ou expiré. Demandez-en un nouveau.' });
    await admins.updateOne({ _id: admin._id }, { $set: { passwordHash: await bcrypt.hash(password, 12), updatedAt: new Date() } });
    await resets.deleteMany({ adminId: admin._id });
    res.json({ message: 'Mot de passe mis à jour. Vous pouvez vous connecter.' });
  } catch (e) { next(e); }
});

app.use('/api/admin', auth);
app.get('/api/admin/me', (req, res) => res.json({ email: req.admin.email }));
app.post('/api/admin/password', async (req, res, next) => {
  try {
    const id = safeId(req.admin.sub);
    const admin = id && await admins.findOne({ _id: id });
    if (!admin || !(await bcrypt.compare(String(req.body?.currentPassword || ''), admin.passwordHash))) return res.status(401).json({ error: 'Mot de passe actuel incorrect.' });
    const nextPassword = String(req.body?.newPassword || '');
    if (nextPassword.length < 12) return res.status(400).json({ error: 'Choisissez au moins 12 caractères.' });
    await admins.updateOne({ _id: id }, { $set: { passwordHash: await bcrypt.hash(nextPassword, 12), updatedAt: new Date() } });
    res.json({ message: 'Mot de passe mis à jour.' });
  } catch (e) { next(e); }
});

app.get('/api/admin/categories', async (_req, res, next) => { try { res.json(await categories.find({}).sort({ title: 1 }).toArray()); } catch (e) { next(e); } });
app.post('/api/admin/categories', async (req, res, next) => {
  try {
    const title = String(req.body?.title || '').trim().slice(0, 100);
    if (!title) return res.status(400).json({ error: 'Le nom de la catégorie est obligatoire.' });
    const category = { title, slug: slugify(title), description: String(req.body?.description || '').trim().slice(0, 400), active: true, createdAt: new Date() };
    const result = await categories.insertOne(category);
    res.status(201).json({ ...category, id: String(result.insertedId) });
  } catch (e) { if (e?.code === 11000) return res.status(409).json({ error: 'Cette catégorie existe déjà.' }); next(e); }
});
app.patch('/api/admin/categories/:id', async (req, res, next) => {
  try {
    const id = safeId(req.params.id);
    if (!id) return res.sendStatus(404);
    const update = {};
    if (req.body?.title) { update.title = String(req.body.title).trim().slice(0, 100); update.slug = slugify(update.title); }
    if (typeof req.body?.description === 'string') update.description = req.body.description.trim().slice(0, 400);
    if (typeof req.body?.active === 'boolean') update.active = req.body.active;
    await categories.updateOne({ _id: id }, { $set: { ...update, updatedAt: new Date() } });
    res.json({ ok: true });
  } catch (e) { next(e); }
});

app.get('/api/admin/products', async (_req, res, next) => { try { res.json((await products.find({}).sort({ updatedAt: -1 }).toArray()).map(adminProduct)); } catch (e) { next(e); } });
app.post('/api/admin/products', async (req, res, next) => {
  try {
    const product = validatedProduct(req.body);
    if (!product || !(await categories.findOne({ _id: product.categoryId }))) return res.status(400).json({ error: 'Renseignez un titre, une description, une catégorie valide et au moins un prix.' });
    const slug = slugify(req.body.slug || product.title);
    const document = { ...product, slug, createdAt: new Date() };
    const result = await products.insertOne(document);
    res.status(201).json(adminProduct({ _id: result.insertedId, ...document }));
  } catch (e) { if (e?.code === 11000) return res.status(409).json({ error: 'Un produit utilise déjà ce titre ou cet identifiant.' }); next(e); }
});
app.patch('/api/admin/products/:id', async (req, res, next) => {
  try {
    const id = safeId(req.params.id);
    if (!id) return res.sendStatus(404);
    const current = await products.findOne({ _id: id });
    if (!current) return res.sendStatus(404);
    const merged = validatedProduct({ ...current, ...req.body });
    if (!merged || !(await categories.findOne({ _id: merged.categoryId }))) return res.status(400).json({ error: 'Produit incomplet ou catégorie invalide.' });
    if (req.body.slug) merged.slug = slugify(req.body.slug);
    await products.updateOne({ _id: id }, { $set: merged });
    const keptFileIds = new Set(merged.images.map((img) => img.fileId));
    const removed = (current.images || []).filter((img) => !keptFileIds.has(img.fileId));
    await Promise.all(removed.map((img) => deleteImageKitFile(img.fileId)));
    res.json(adminProduct({ _id: id, ...merged }));
  } catch (e) { if (e?.code === 11000) return res.status(409).json({ error: 'Cet identifiant de produit existe déjà.' }); next(e); }
});
app.delete('/api/admin/products/:id', async (req, res, next) => {
  try {
    const id = safeId(req.params.id);
    if (!id) return res.sendStatus(404);
    const current = await products.findOne({ _id: id });
    if (!current) return res.sendStatus(404);
    await products.deleteOne({ _id: id });
    await Promise.all((current.images || []).map((img) => deleteImageKitFile(img.fileId)));
    res.sendStatus(204);
  } catch (e) { next(e); }
});

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 1 }, fileFilter(_req, file, done) { if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) return done(new Error('Formats acceptés : JPG, PNG ou WebP.')); done(null, true); } });
app.post('/api/admin/media', upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Sélectionnez une image JPG, PNG ou WebP (5 Mo maximum).' });
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    if (!privateKey) return res.status(503).json({ error: 'Le stockage photo ImageKit n’est pas configuré.' });
    const form = new FormData();
    form.append('file', new Blob([req.file.buffer], { type: req.file.mimetype }), req.file.originalname);
    form.append('fileName', req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, '-'));
    form.append('folder', '/jiphi-products');
    form.append('useUniqueFileName', 'true');
    const authHeader = `Basic ${Buffer.from(`${privateKey}:`).toString('base64')}`;
    const response = await fetch('https://upload.imagekit.io/api/v1/files/upload', { method: 'POST', headers: { Authorization: authHeader }, body: form, signal: AbortSignal.timeout(30000) });
    const result = await response.json();
    if (!response.ok || !result.url) {
      console.error('ImageKit upload failed', response.status, result.message || result.help || 'Unknown error');
      return res.status(502).json({ error: 'ImageKit n’a pas pu enregistrer cette photo. Vérifiez la configuration et le quota.' });
    }
    res.status(201).json({ url: result.url, fileId: result.fileId });
  } catch (e) { next(e); }
});

app.get('/api/admin/orders', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = String(req.query.status);
    const result = await orders.find(filter).sort({ createdAt: -1 }).limit(500).toArray();
    res.json(result.map(({ _id, ...order }) => ({ id: String(_id), ...order })));
  } catch (e) { next(e); }
});
app.patch('/api/admin/orders/:id', async (req, res, next) => {
  try {
    const id = safeId(req.params.id);
    const statuses = ['nouvelle', 'confirmée', 'en préparation', 'expédiée', 'terminée', 'annulée'];
    if (!id || !statuses.includes(req.body?.status)) return res.status(400).json({ error: 'Statut de commande invalide.' });
    const result = await orders.updateOne({ _id: id }, { $set: { status: req.body.status, updatedAt: new Date() } });
    if (!result.matchedCount) return res.sendStatus(404);
    res.json({ ok: true });
  } catch (e) { next(e); }
});

app.use((err, _req, res, _next) => {
  if (err?.message === 'Origin not allowed') return res.status(403).json({ error: 'Origine non autorisée.' });
  if (err?.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: 'Image trop volumineuse (5 Mo maximum).' });
  console.error(err);
  res.status(500).json({ error: 'Une erreur est survenue. Réessayez plus tard.' });
});

const port = Number(process.env.PORT || 8080);
const server = app.listen(port, () => console.log(`Jiphi Music API listening on ${port}`));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close(async () => { await client.close(); process.exit(0); }));
