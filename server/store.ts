import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { VEGETABLES } from '../src/data/vegetables.ts';
import { FRUITS } from '../src/data/fruits.ts';
import { OTHER_FOODS } from '../src/data/foodsOther.ts';
import { buildInitialPrices } from '../src/data/prices.ts';
import {
  INITIAL_ARTICLES,
  INITIAL_DOCTORS,
  INITIAL_RECIPES,
} from '../src/data/recipesAndDoctors.ts';
import type {
  ContactMessage,
  DoctorProfile,
  EducationArticle,
  FoodItem,
  MarketPriceRecord,
  PakistaniCity,
  PatientAppointment,
  PatientRecord,
  Recipe,
  UserAccount,
} from '../src/types.ts';

export interface StoredUser extends UserAccount {
  passwordHash: string;
  passwordSalt: string;
}

export interface StoreData {
  foods: FoodItem[];
  prices: MarketPriceRecord[];
  recipes: Recipe[];
  doctors: DoctorProfile[];
  articles: EducationArticle[];
  users: StoredUser[];
  contacts: ContactMessage[];
  settings: {
    supportEmail: string;
    aiEnabled: boolean;
    aiModel: string;
  };
  adminCredentialHash?: string;
  adminCredentialSalt?: string;
  auditLog: { id: string; action: string; timestamp: string }[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
export const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');

function ensureDirs() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

function createInitialStore(): StoreData {
  return {
    foods: [...VEGETABLES, ...FRUITS, ...OTHER_FOODS],
    prices: buildInitialPrices(),
    recipes: [...INITIAL_RECIPES],
    doctors: [...INITIAL_DOCTORS],
    articles: [...INITIAL_ARTICLES],
    users: [],
    contacts: [],
    settings: {
      supportEmail: process.env.SUPPORT_EMAIL || 'care@doctorandpatient.pk',
      aiEnabled: true,
      aiModel: 'gemini-4-hydrogen',
    },
    auditLog: [
      {
        id: 'init-1',
        action: 'Initialized verified USDA nutrition & Pakistani PKR market price catalog',
        timestamp: new Date().toISOString(),
      },
    ],
  };
}

let cachedStore: StoreData | null = null;

export function getStore(): StoreData {
  if (cachedStore) return cachedStore;
  ensureDirs();
  if (fs.existsSync(STORE_PATH)) {
    try {
      const raw = fs.readFileSync(STORE_PATH, 'utf8');
      cachedStore = JSON.parse(raw) as StoreData;
      return cachedStore;
    } catch {
      // Fall through to clean re-seed if file is corrupted
    }
  }
  cachedStore = createInitialStore();
  saveStore(cachedStore);
  return cachedStore;
}

export function saveStore(store: StoreData): void {
  ensureDirs();
  cachedStore = store;
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

export function appendAudit(store: StoreData, action: string) {
  store.auditLog.unshift({
    id: crypto.randomUUID(),
    action,
    timestamp: new Date().toISOString(),
  });
  if (store.auditLog.length > 100) {
    store.auditLog.length = 100;
  }
}

export function hashPassword(password: string, existingSalt?: string): { hash: string; salt: string } {
  const salt = existingSalt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { hash, salt };
}

export function verifyPassword(password: string, expectedHash: string, salt: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const expectedBuf = Buffer.from(expectedHash, 'hex');
  if (derived.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(derived, expectedBuf);
}

const EPHEMERAL_SIGNING_KEY = crypto.randomBytes(32);

function getSigningKey(): Buffer {
  const envSecret = process.env.SESSION_SECRET;
  if (envSecret && envSecret.length >= 16) {
    return crypto.createHash('sha256').update(envSecret).digest();
  }
  return EPHEMERAL_SIGNING_KEY;
}

export interface SessionPayload {
  sub: string;
  role: 'patient' | 'admin';
  email: string;
  exp: number;
}

export function signToken(payload: Omit<SessionPayload, 'exp'>): string {
  const full: SessionPayload = {
    ...payload,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
  };
  const encoded = Buffer.from(JSON.stringify(full)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningKey())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyToken(token: string | undefined): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSigningKey())
    .update(encoded)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload;
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function publicUser(u: StoredUser): UserAccount {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    city: u.city,
    age: u.age,
    bloodGroup: u.bloodGroup,
    allergies: u.allergies,
    medicalHistory: u.medicalHistory,
    savedArticles: u.savedArticles,
    savedRecipes: u.savedRecipes,
    appointments: u.appointments,
    records: u.records,
  };
}

export function makeDefaultPatientRecords(name: string): PatientRecord[] {
  return [
    {
      id: crypto.randomUUID(),
      title: 'Initial Wellness & Nutrition Profile',
      type: 'History',
      date: new Date().toISOString().slice(0, 10),
      doctor: 'DOCTOR & PATIENT Intake',
      notes: `Patient portal initialized for ${name}. Use appointment booking to consult verified specialists.`,
    },
  ];
}

export function createAppointmentRecord(
  doctor: DoctorProfile,
  date: string,
  time: string,
  reason: string
): PatientAppointment {
  return {
    id: crypto.randomUUID(),
    doctorId: doctor.id,
    doctorName: doctor.name.en,
    date,
    time,
    reason,
    status: 'Confirmed',
  };
}

export function isValidCity(city: string): city is PakistaniCity {
  return [
    'Lahore',
    'Karachi',
    'Islamabad',
    'Rawalpindi',
    'Multan',
    'Faisalabad',
    'Peshawar',
    'Quetta',
    'Gujranwala',
    'Sialkot',
  ].includes(city);
}
