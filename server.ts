import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import {
  UPLOADS_DIR,
  appendAudit,
  createAppointmentRecord,
  getStore,
  hashPassword,
  isValidCity,
  makeDefaultPatientRecords,
  publicUser,
  saveStore,
  signToken,
  verifyPassword,
  verifyToken,
} from './server/store.ts';
import {
  GeminiApiError,
  detectLanguageFromText,
  generateGroundedAnswer,
  synthesizeBilingualSpeech,
  transcribeBilingualAudio,
} from './server/gemini.ts';
import type { ContactMessage, FoodItem, MarketPriceRecord, PakistaniCity, Recipe } from './src/types.ts';

const PORT = 3000;
const app = express();
app.set('trust proxy', true);
app.use((_req, res, next) => {
  res.setHeader('Permissions-Policy', 'microphone=*');
  next();
});
app.use(express.json({ limit: '12mb' }));

// Simple per-IP rate limiter for sensitive endpoints
const rateMap = new Map<string, { count: number; resetAt: number }>();
function rateLimit(maxPerMin: number): express.RequestHandler {
  return (req, res, next) => {
    const key = `${req.ip || 'unknown'}:${req.path}`;
    const now = Date.now();
    const cur = rateMap.get(key);
    if (!cur || cur.resetAt < now) {
      rateMap.set(key, { count: 1, resetAt: now + 60_000 });
      next();
      return;
    }
    if (cur.count >= maxPerMin) {
      res.status(429).json({ error: 'Too many requests. Please wait a moment and try again.' });
      return;
    }
    cur.count += 1;
    next();
  };
}

function extractBearer(req: express.Request): string | undefined {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return undefined;
  return auth.slice(7).trim();
}

function requirePatient(req: express.Request, res: express.Response, next: express.NextFunction) {
  const payload = verifyToken(extractBearer(req));
  if (!payload || (payload.role !== 'patient' && payload.role !== 'admin')) {
    res.status(401).json({ error: 'Authentication required. Please sign in.' });
    return;
  }
  (req as express.Request & { authUser?: typeof payload }).authUser = payload;
  next();
}

function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const payload = verifyToken(extractBearer(req));
  if (!payload || payload.role !== 'admin') {
    res.status(403).json({ error: 'Administrator access required.' });
    return;
  }
  next();
}

// Serve uploaded images safely
app.use('/uploads', express.static(UPLOADS_DIR));

// Public catalog endpoint
app.get('/api/catalog', (_req, res) => {
  const store = getStore();
  res.json({
    foods: store.foods,
    prices: store.prices,
    recipes: store.recipes,
    doctors: store.doctors,
    articles: store.articles,
    settings: {
      supportEmail: store.settings.supportEmail,
      aiEnabled: store.settings.aiEnabled,
    },
  });
});

// Patient Registration & Login
app.post('/api/auth/register', rateLimit(20), (req, res) => {
  const { name, email, password, city, age, bloodGroup, allergies } = req.body || {};
  if (typeof name !== 'string' || name.trim().length < 2) {
    res.status(400).json({ error: 'Please provide your full name.' });
    return;
  }
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }
  if (typeof password !== 'string' || password.length < 6) {
    res.status(400).json({ error: 'Password must be at least 6 characters.' });
    return;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const store = getStore();
  if (store.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    res.status(409).json({ error: 'An account with this email already exists.' });
    return;
  }

  const { hash, salt } = hashPassword(password);
  const patientCity: PakistaniCity = typeof city === 'string' && isValidCity(city) ? city : 'Lahore';
  const newUser = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    role: 'patient' as const,
    city: patientCity,
    age: typeof age === 'number' && age > 0 && age < 120 ? age : undefined,
    bloodGroup: typeof bloodGroup === 'string' ? bloodGroup.trim().slice(0, 8) : undefined,
    allergies: typeof allergies === 'string' ? allergies.trim().slice(0, 300) : '',
    medicalHistory: '',
    savedArticles: [],
    savedRecipes: [],
    appointments: [],
    records: makeDefaultPatientRecords(name.trim()),
    passwordHash: hash,
    passwordSalt: salt,
  };

  store.users.push(newUser);
  saveStore(store);

  const token = signToken({ sub: newUser.id, role: 'patient', email: newUser.email });
  res.status(201).json({ token, user: publicUser(newUser) });
});

app.post('/api/auth/login', rateLimit(30), (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }
  const store = getStore();
  const user = store.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user || !verifyPassword(password, user.passwordHash, user.passwordSalt)) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }
  const token = signToken({ sub: user.id, role: user.role, email: user.email });
  res.json({ token, user: publicUser(user) });
});

app.get('/api/patient/me', requirePatient, (req, res) => {
  const auth = (req as express.Request & { authUser?: { sub: string } }).authUser!;
  const store = getStore();
  const user = store.users.find((u) => u.id === auth.sub);
  if (!user) {
    res.status(404).json({ error: 'Patient profile not found.' });
    return;
  }
  res.json({ user: publicUser(user) });
});

app.put('/api/patient/profile', requirePatient, (req, res) => {
  const auth = (req as express.Request & { authUser?: { sub: string } }).authUser!;
  const store = getStore();
  const user = store.users.find((u) => u.id === auth.sub);
  if (!user) {
    res.status(404).json({ error: 'Patient profile not found.' });
    return;
  }
  const { name, city, age, bloodGroup, allergies, medicalHistory } = req.body || {};
  if (typeof name === 'string' && name.trim().length >= 2) user.name = name.trim().slice(0, 100);
  if (typeof city === 'string' && isValidCity(city)) user.city = city;
  if (typeof age === 'number' && age > 0 && age < 120) user.age = age;
  if (typeof bloodGroup === 'string') user.bloodGroup = bloodGroup.trim().slice(0, 10);
  if (typeof allergies === 'string') user.allergies = allergies.trim().slice(0, 400);
  if (typeof medicalHistory === 'string') user.medicalHistory = medicalHistory.trim().slice(0, 1000);
  saveStore(store);
  res.json({ user: publicUser(user) });
});

app.post('/api/patient/appointments', requirePatient, (req, res) => {
  const auth = (req as express.Request & { authUser?: { sub: string } }).authUser!;
  const { doctorId, date, time, reason } = req.body || {};
  const store = getStore();
  const user = store.users.find((u) => u.id === auth.sub);
  const doctor = store.doctors.find((d) => d.id === doctorId);
  if (!user || !doctor) {
    res.status(404).json({ error: 'Patient or doctor not found.' });
    return;
  }
  if (typeof date !== 'string' || !date || typeof time !== 'string' || !time) {
    res.status(400).json({ error: 'Please select appointment date and time.' });
    return;
  }
  const appt = createAppointmentRecord(
    doctor,
    date.slice(0, 20),
    time.slice(0, 30),
    typeof reason === 'string' ? reason.trim().slice(0, 300) : 'General Consultation'
  );
  user.appointments.unshift(appt);
  saveStore(store);
  res.status(201).json({ appointment: appt, user: publicUser(user) });
});

app.post('/api/patient/records', requirePatient, (req, res) => {
  const auth = (req as express.Request & { authUser?: { sub: string } }).authUser!;
  const { title, type, doctor, notes } = req.body || {};
  const store = getStore();
  const user = store.users.find((u) => u.id === auth.sub);
  if (!user) {
    res.status(404).json({ error: 'Patient not found.' });
    return;
  }
  if (typeof title !== 'string' || title.trim().length < 2) {
    res.status(400).json({ error: 'Record title is required.' });
    return;
  }
  const validType = type === 'Report' || type === 'Prescription' || type === 'History' ? type : 'Report';
  const rec = {
    id: crypto.randomUUID(),
    title: title.trim().slice(0, 120),
    type: validType as 'Report' | 'Prescription' | 'History',
    date: new Date().toISOString().slice(0, 10),
    doctor: typeof doctor === 'string' ? doctor.trim().slice(0, 80) : 'Self Recorded',
    notes: typeof notes === 'string' ? notes.trim().slice(0, 800) : '',
  };
  user.records.unshift(rec);
  saveStore(store);
  res.status(201).json({ record: rec, user: publicUser(user) });
});

app.post('/api/patient/saves', requirePatient, (req, res) => {
  const auth = (req as express.Request & { authUser?: { sub: string } }).authUser!;
  const { kind, itemId } = req.body || {};
  const store = getStore();
  const user = store.users.find((u) => u.id === auth.sub);
  if (!user || typeof itemId !== 'string') {
    res.status(400).json({ error: 'Invalid save request.' });
    return;
  }
  if (kind === 'recipe') {
    user.savedRecipes = user.savedRecipes.includes(itemId)
      ? user.savedRecipes.filter((id) => id !== itemId)
      : [...user.savedRecipes, itemId];
  } else if (kind === 'article') {
    user.savedArticles = user.savedArticles.includes(itemId)
      ? user.savedArticles.filter((id) => id !== itemId)
      : [...user.savedArticles, itemId];
  }
  saveStore(store);
  res.json({ user: publicUser(user) });
});

// Admin Auth (env ADMIN_PASSCODE overrides claimed hash; otherwise one-time first-run claim)
app.get('/api/admin/status', (_req, res) => {
  const store = getStore();
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  const hasClaimed = Boolean(store.adminCredentialHash && store.adminCredentialSalt);
  res.json({
    configured: Boolean(envPass) || hasClaimed,
    needsFirstRunSetup: !envPass && !hasClaimed,
  });
});

app.post('/api/admin/setup', rateLimit(10), (req, res) => {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  const store = getStore();
  if (envPass || (store.adminCredentialHash && store.adminCredentialSalt)) {
    res.status(409).json({ error: 'Admin password is already configured.' });
    return;
  }
  const { password } = req.body || {};
  if (typeof password !== 'string' || password.length < 8) {
    res.status(400).json({ error: 'Admin password must be at least 8 characters.' });
    return;
  }
  const { hash, salt } = hashPassword(password);
  store.adminCredentialHash = hash;
  store.adminCredentialSalt = salt;
  appendAudit(store, 'Claimed initial administrator passcode');
  saveStore(store);
  const token = signToken({ sub: 'admin-root', role: 'admin', email: store.settings.supportEmail });
  res.status(201).json({ token });
});

app.post('/api/admin/login', rateLimit(20), (req, res) => {
  const { password } = req.body || {};
  if (typeof password !== 'string' || !password) {
    res.status(400).json({ error: 'Password is required.' });
    return;
  }
  const store = getStore();
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  let ok = false;
  if (envPass) {
    const a = Buffer.from(password);
    const b = Buffer.from(envPass);
    ok = a.length === b.length && crypto.timingSafeEqual(a, b);
  } else if (store.adminCredentialHash && store.adminCredentialSalt) {
    ok = verifyPassword(password, store.adminCredentialHash, store.adminCredentialSalt);
  }
  if (!ok) {
    res.status(401).json({ error: 'Invalid administrator credentials.' });
    return;
  }
  const token = signToken({ sub: 'admin-root', role: 'admin', email: store.settings.supportEmail });
  res.json({ token });
});

app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  const store = getStore();
  res.json({
    patientsCount: store.users.length,
    patients: store.users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      city: u.city,
      appointmentsCount: u.appointments.length,
    })),
    contacts: store.contacts,
    settings: store.settings,
    auditLog: store.auditLog,
  });
});

app.post('/api/admin/upload-image', requireAdmin, (req, res) => {
  const { dataUrl, filenameHint } = req.body || {};
  if (typeof dataUrl !== 'string') {
    res.status(400).json({ error: 'Image dataUrl is required.' });
    return;
  }
  const match = dataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    res.status(400).json({ error: 'Only JPEG, PNG, or WebP images are allowed.' });
    return;
  }
  const mime = match[1];
  const buf = Buffer.from(match[2], 'base64');
  if (buf.length > 2 * 1024 * 1024) {
    res.status(400).json({ error: 'Image must be 2 MB or smaller.' });
    return;
  }
  const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
  const safeBase = (typeof filenameHint === 'string' ? filenameHint : 'upload')
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '')
    .slice(0, 32) || 'upload';
  const fileName = `${safeBase}-${Date.now()}.${ext}`;
  const resolved = path.resolve(UPLOADS_DIR, fileName);
  if (!resolved.startsWith(UPLOADS_DIR + path.sep)) {
    res.status(400).json({ error: 'Invalid upload path.' });
    return;
  }
  fs.writeFileSync(resolved, buf);
  res.json({ url: `/uploads/${fileName}` });
});

app.post('/api/admin/foods', requireAdmin, (req, res) => {
  const item = req.body as FoodItem;
  if (!item || !item.id || !item.name?.en || !item.kind) {
    res.status(400).json({ error: 'Valid food id, kind, and name are required.' });
    return;
  }
  const store = getStore();
  const idx = store.foods.findIndex((f) => f.id === item.id);
  if (idx >= 0) {
    store.foods[idx] = item;
    appendAudit(store, `Updated food nutrition record: ${item.name.en}`);
  } else {
    store.foods.unshift(item);
    appendAudit(store, `Added new food item: ${item.name.en}`);
  }
  saveStore(store);
  res.json({ food: item, foods: store.foods });
});

app.delete('/api/admin/foods/:id', requireAdmin, (req, res) => {
  const store = getStore();
  const target = store.foods.find((f) => f.id === req.params.id);
  if (!target) {
    res.status(404).json({ error: 'Food item not found.' });
    return;
  }
  store.foods = store.foods.filter((f) => f.id !== req.params.id);
  appendAudit(store, `Removed food item: ${target.name.en}`);
  saveStore(store);
  res.json({ foods: store.foods });
});

app.post('/api/admin/prices', requireAdmin, (req, res) => {
  const rec = req.body as MarketPriceRecord;
  if (!rec || !rec.foodId || !isValidCity(rec.city)) {
    res.status(400).json({ error: 'Valid foodId and Pakistani city are required.' });
    return;
  }
  const store = getStore();
  const id = `${rec.foodId}_${rec.city.toLowerCase()}`;
  const today = new Date().toISOString().slice(0, 10);
  const existingIdx = store.prices.findIndex((p) => p.id === id);
  const existingHistory = existingIdx >= 0 ? store.prices[existingIdx].history : [];
  const nextHistory =
    rec.available && rec.pricePerKgPkr !== null
      ? [...existingHistory.slice(-7), { date: today, pricePerKgPkr: rec.pricePerKgPkr }]
      : existingHistory;

  const updated: MarketPriceRecord = {
    ...rec,
    id,
    lastUpdated: today,
    pricePer500gPkr:
      rec.available && rec.pricePerKgPkr !== null ? Math.round(rec.pricePerKgPkr / 2) : null,
    history: nextHistory,
  };
  if (existingIdx >= 0) {
    store.prices[existingIdx] = updated;
  } else {
    store.prices.unshift(updated);
  }
  appendAudit(
    store,
    `Updated ${rec.foodId} price in ${rec.city}: ${updated.available ? `PKR ${updated.pricePerKgPkr}/kg` : 'Unavailable'}`
  );
  saveStore(store);
  res.json({ price: updated, prices: store.prices });
});

app.post('/api/admin/recipes', requireAdmin, (req, res) => {
  const recipe = req.body as Recipe;
  if (!recipe || !recipe.id || !recipe.name?.en) {
    res.status(400).json({ error: 'Valid recipe id and name are required.' });
    return;
  }
  const store = getStore();
  const idx = store.recipes.findIndex((r) => r.id === recipe.id);
  if (idx >= 0) store.recipes[idx] = recipe;
  else store.recipes.unshift(recipe);
  appendAudit(store, `Saved recipe: ${recipe.name.en}`);
  saveStore(store);
  res.json({ recipe, recipes: store.recipes });
});

app.post('/api/admin/doctors', requireAdmin, (req, res) => {
  const doc = req.body;
  if (!doc || !doc.id || !doc.name?.en) {
    res.status(400).json({ error: 'Valid doctor profile required.' });
    return;
  }
  const store = getStore();
  const idx = store.doctors.findIndex((d) => d.id === doc.id);
  if (idx >= 0) store.doctors[idx] = doc;
  else store.doctors.unshift(doc);
  appendAudit(store, `Updated doctor directory: ${doc.name.en}`);
  saveStore(store);
  res.json({ doctors: store.doctors });
});

app.post('/api/admin/articles', requireAdmin, (req, res) => {
  const art = req.body;
  if (!art || !art.id || !art.title?.en) {
    res.status(400).json({ error: 'Valid article required.' });
    return;
  }
  const store = getStore();
  const idx = store.articles.findIndex((a) => a.id === art.id);
  if (idx >= 0) store.articles[idx] = art;
  else store.articles.unshift(art);
  appendAudit(store, `Updated article: ${art.title.en}`);
  saveStore(store);
  res.json({ articles: store.articles });
});

app.put('/api/admin/settings', requireAdmin, (req, res) => {
  const { supportEmail, aiEnabled } = req.body || {};
  const store = getStore();
  if (typeof supportEmail === 'string' && supportEmail.includes('@')) {
    store.settings.supportEmail = supportEmail.trim().slice(0, 120);
  }
  if (typeof aiEnabled === 'boolean') {
    store.settings.aiEnabled = aiEnabled;
  }
  appendAudit(store, 'Updated platform settings');
  saveStore(store);
  res.json({ settings: store.settings });
});

// Contact Form
app.post('/api/contact', rateLimit(10), (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (
    typeof name !== 'string' ||
    name.trim().length < 2 ||
    typeof email !== 'string' ||
    !email.includes('@') ||
    typeof message !== 'string' ||
    message.trim().length < 5
  ) {
    res.status(400).json({ error: 'Please complete your name, email, and message.' });
    return;
  }
  const store = getStore();
  const entry: ContactMessage = {
    id: crypto.randomUUID(),
    name: name.trim().slice(0, 80),
    email: email.trim().slice(0, 120),
    subject: typeof subject === 'string' ? subject.trim().slice(0, 120) : 'General Inquiry',
    message: message.trim().slice(0, 1500),
    createdAt: new Date().toISOString(),
  };
  store.contacts.unshift(entry);
  saveStore(store);
  res.status(201).json({ ok: true, entry });
});

// AI Health & Nutrition Assistant (Text + Bilingual Voice)
app.post('/api/ai/chat', rateLimit(60), async (req, res) => {
  try {
    const store = getStore();
    if (!store.settings.aiEnabled) {
      res.status(503).json({ error: 'AI Assistant is temporarily paused by the administrator.', code: 'AI_PAUSED' });
      return;
    }
    const { message, lang, city, history } = req.body || {};
    if (typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Message text is required.', code: 'EMPTY_MESSAGE' });
      return;
    }
    const result = await generateGroundedAnswer({
      question: message.trim().slice(0, 1500),
      forcedLang: lang === 'ur' || lang === 'en' ? lang : 'auto',
      city: typeof city === 'string' && isValidCity(city) ? city : 'Lahore',
      history: Array.isArray(history) ? history : [],
      store,
    });
    res.json(result);
  } catch (err: unknown) {
    if (err instanceof GeminiApiError) {
      res.status(err.status).json({ error: err.message, code: err.code });
      return;
    }
    const msg = err instanceof Error ? err.message : 'AI service error';
    res.status(500).json({ error: msg, code: 'INTERNAL_ERROR' });
  }
});

app.post('/api/ai/voice-turn', rateLimit(60), async (req, res) => {
  try {
    const store = getStore();
    if (!store.settings.aiEnabled) {
      res.status(503).json({ error: 'AI Voice Assistant is paused by the administrator.', code: 'AI_PAUSED' });
      return;
    }
    const {
      audioBase64,
      mimeType,
      transcript,
      fallbackTranscript,
      preferredLang,
      city,
      history,
    } = req.body || {};
    let finalTranscript = typeof transcript === 'string' ? transcript.trim() : '';
    const backupText = typeof fallbackTranscript === 'string' ? fallbackTranscript.trim() : '';
    let detectedLang: 'ur' | 'en' =
      preferredLang === 'ur' || preferredLang === 'en'
        ? preferredLang
        : finalTranscript
        ? detectLanguageFromText(finalTranscript)
        : 'en';

    if (!finalTranscript && typeof audioBase64 === 'string' && audioBase64.length > 20) {
      if (audioBase64.length > 8 * 1024 * 1024) {
        res.status(400).json({ error: 'Audio clip is too large. Please keep questions concise.', code: 'AUDIO_TOO_LARGE' });
        return;
      }
      try {
        const tr = await transcribeBilingualAudio(
          audioBase64,
          typeof mimeType === 'string' ? mimeType : 'audio/webm'
        );
        finalTranscript = tr.transcript;
        detectedLang =
          preferredLang === 'ur' || preferredLang === 'en' ? preferredLang : tr.detectedLang;
      } catch (sttErr) {
        if (backupText) {
          finalTranscript = backupText;
          detectedLang =
            preferredLang === 'ur' || preferredLang === 'en'
              ? preferredLang
              : detectLanguageFromText(backupText);
        } else {
          throw sttErr;
        }
      }
    }

    if (!finalTranscript && backupText) {
      finalTranscript = backupText;
      detectedLang =
        preferredLang === 'ur' || preferredLang === 'en'
          ? preferredLang
          : detectLanguageFromText(backupText);
    }

    if (!finalTranscript) {
      res.status(400).json({ error: 'No clear speech was detected. Please speak clearly and try again.', code: 'NO_SPEECH' });
      return;
    }

    const answer = await generateGroundedAnswer({
      question: finalTranscript,
      forcedLang: preferredLang === 'ur' || preferredLang === 'en' ? preferredLang : detectedLang,
      city: typeof city === 'string' && isValidCity(city) ? city : 'Lahore',
      history: Array.isArray(history) ? history : [],
      store,
    });

    res.json({
      transcript: finalTranscript,
      detectedLang: answer.detectedLang,
      reply: answer.reply,
      sources: answer.sources,
    });
  } catch (err: unknown) {
    if (err instanceof GeminiApiError) {
      res.status(err.status).json({ error: err.message, code: err.code });
      return;
    }
    const msg = err instanceof Error ? err.message : 'Voice processing failed.';
    res.status(500).json({ error: msg, code: 'INTERNAL_ERROR' });
  }
});

app.post('/api/ai/tts', rateLimit(60), async (req, res) => {
  try {
    const { text, lang } = req.body || {};
    if (typeof text !== 'string' || !text.trim()) {
      res.status(400).json({ error: 'Text is required for speech output.', code: 'EMPTY_TEXT' });
      return;
    }
    const out = await synthesizeBilingualSpeech(
      text.trim(),
      lang === 'ur' ? 'ur' : 'en'
    );
    res.json(out);
  } catch (err: unknown) {
    if (err instanceof GeminiApiError) {
      res.status(err.status).json({ error: err.message, code: err.code });
      return;
    }
    const msg = err instanceof Error ? err.message : 'Speech synthesis unavailable.';
    res.status(500).json({ error: msg, code: 'INTERNAL_ERROR' });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DOCTOR & PATIENT server listening on http://localhost:${PORT}`);
  });
}

startServer();
