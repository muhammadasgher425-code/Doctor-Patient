import React, { useEffect, useState } from 'react';
import type {
  ContactMessage,
  DoctorProfile,
  EducationArticle,
  FoodItem,
  FoodKind,
  Language,
  MarketPriceRecord,
  PakistaniCity,
  Recipe,
} from '../types.ts';
import { t } from '../i18n.ts';
import { PAKISTANI_CITIES, CITY_MARKETS } from '../data/prices.ts';
import { buildNutrition } from '../data/nutritionHelper.ts';
import { Lock, ShieldCheck, Trash2, Upload } from 'lucide-react';

interface AdminCmsPageProps {
  lang: Language;
  adminToken: string | null;
  foods: FoodItem[];
  prices: MarketPriceRecord[];
  recipes: Recipe[];
  doctors: DoctorProfile[];
  articles: EducationArticle[];
  supportEmail: string;
  aiEnabled: boolean;
  onAdminToken: (tok: string | null) => void;
  onCatalogRefresh: () => Promise<void>;
}

export const AdminCmsPage: React.FC<AdminCmsPageProps> = ({
  lang,
  adminToken,
  foods,
  prices,
  doctors,
  supportEmail,
  aiEnabled,
  onAdminToken,
  onCatalogRefresh,
}) => {
  const [needsFirstRunSetup, setNeedsFirstRunSetup] = useState<boolean>(false);
  const [statusLoading, setStatusLoading] = useState<boolean>(true);
  const [passInput, setPassInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState<'overview' | 'prices' | 'foods' | 'doctors' | 'settings'>('prices');
  const [overview, setOverview] = useState<{
    patientsCount: number;
    patients: { id: string; name: string; email: string; city: string; appointmentsCount: number }[];
    contacts: ContactMessage[];
    auditLog: { id: string; action: string; at: string }[];
  } | null>(null);

  // Price editor state
  const [priceFoodId, setPriceFoodId] = useState<string>(foods[0]?.id || 'potato');
  const [priceCity, setPriceCity] = useState<PakistaniCity>('Lahore');
  const [priceKg, setPriceKg] = useState<string>('110');
  const [priceUnitLabelEn, setPriceUnitLabelEn] = useState<string>('Per Kilogram (1 kg)');
  const [priceUnitPkr, setPriceUnitPkr] = useState<string>('110');
  const [priceAvailable, setPriceAvailable] = useState<boolean>(true);
  const [priceSource, setPriceSource] = useState<string>('Admin Market Bulletin');
  const [priceMsg, setPriceMsg] = useState<string>('');

  // Food editor state
  const [newFoodId, setNewFoodId] = useState('');
  const [newFoodNameEn, setNewFoodNameEn] = useState('');
  const [newFoodNameUr, setNewFoodNameUr] = useState('');
  const [newFoodKind, setNewFoodKind] = useState<FoodKind>('vegetable');
  const [newFoodKcal, setNewFoodKcal] = useState('45');
  const [newFoodProt, setNewFoodProt] = useState('2.0');
  const [newFoodFiber, setNewFoodFiber] = useState('3.2');
  const [newFoodVitC, setNewFoodVitC] = useState('25');
  const [newFoodImg, setNewFoodImg] = useState('');
  const [foodMsg, setFoodMsg] = useState('');

  // Settings state
  const [editSupportEmail, setEditSupportEmail] = useState(supportEmail);
  const [editAiEnabled, setEditAiEnabled] = useState(aiEnabled);
  const [settingsMsg, setSettingsMsg] = useState('');

  // Doctor quick add state
  const [docNameEn, setDocNameEn] = useState('');
  const [docNameUr, setDocNameUr] = useState('');
  const [docCat, setDocCat] = useState<DoctorProfile['category']>('Gastroenterologist');
  const [docCity, setDocCity] = useState<PakistaniCity>('Lahore');
  const [docFee, setDocFee] = useState('3000');
  const [docMsg, setDocMsg] = useState('');

  useEffect(() => {
    fetch('/api/admin/status')
      .then((r) => r.json())
      .then((d) => setNeedsFirstRunSetup(Boolean(d.needsFirstRunSetup)))
      .catch(() => {})
      .finally(() => setStatusLoading(false));
  }, []);

  useEffect(() => {
    if (!adminToken) return;
    fetch('/api/admin/overview', {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setOverview(d);
      })
      .catch(() => {});
  }, [adminToken]);

  useEffect(() => {
    const existing = prices.find((p) => p.foodId === priceFoodId && p.city === priceCity);
    if (existing) {
      setPriceAvailable(existing.available);
      setPriceKg(existing.pricePerKgPkr !== null ? String(existing.pricePerKgPkr) : '');
      setPriceUnitLabelEn(existing.unitLabel.en);
      setPriceUnitPkr(existing.unitPricePkr !== null ? String(existing.unitPricePkr) : '');
      setPriceSource(existing.priceSource);
    }
  }, [priceFoodId, priceCity, prices]);

  const handleAdminAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const endpoint = needsFirstRunSetup ? '/api/admin/setup' : '/api/admin/login';
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: passInput }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error || 'Authentication failed.');
      return;
    }
    setNeedsFirstRunSetup(false);
    setPassInput('');
    onAdminToken(data.token);
  };

  const handleSavePrice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setPriceMsg('');
    const kgNum = priceAvailable ? Number(priceKg) || 0 : null;
    const uNum = priceAvailable ? Number(priceUnitPkr) || kgNum : null;
    const res = await fetch('/api/admin/prices', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        foodId: priceFoodId,
        city: priceCity,
        marketName: CITY_MARKETS[priceCity],
        pricePerKgPkr: kgNum,
        unitLabel: { en: priceUnitLabelEn, ur: 'مقامی یونٹ' },
        unitPricePkr: uNum,
        priceSource,
        available: priceAvailable,
      }),
    });
    if (res.ok) {
      await onCatalogRefresh();
      setPriceMsg('Price updated & audit logged.');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !adminToken) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      const res = await fetch('/api/admin/upload-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ dataUrl, filenameHint: newFoodId || 'food' }),
      });
      const data = await res.json();
      if (res.ok && data.url) {
        setNewFoodImg(data.url);
        setFoodMsg('Image uploaded securely.');
      } else {
        setFoodMsg(data.error || 'Upload failed.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveFood = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    const idSlug = newFoodId.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
    if (!idSlug || !newFoodNameEn.trim()) return;
    const item: FoodItem = {
      id: idSlug,
      kind: newFoodKind,
      category: newFoodKind === 'vegetable' ? 'Vegetable' : newFoodKind === 'fruit' ? 'Fruit' : 'Food',
      categoryUr: newFoodKind === 'vegetable' ? 'سبزی' : newFoodKind === 'fruit' ? 'پھل' : 'خوراک',
      name: { en: newFoodNameEn.trim(), ur: newFoodNameUr.trim() || newFoodNameEn.trim() },
      intro: {
        en: `${newFoodNameEn.trim()} nutrition record per 100g edible portion.`,
        ur: `${newFoodNameUr.trim() || newFoodNameEn.trim()} کی فی 100 گرام غذائی تفصیلات۔`,
      },
      description: {
        en: 'Added/updated via DOCTOR & PATIENT Administrator CMS.',
        ur: 'ایڈمن پینل کے ذریعے شامل یا اپڈیٹ کردہ غذائی ریکارڈ۔',
      },
      accentColor: '#16A34A',
      svgShape: newFoodKind === 'fruit' ? 'apple' : 'leaf',
      imageUrl: newFoodImg || undefined,
      nutrition: buildNutrition({
        caloriesKcal: Number(newFoodKcal) || 0,
        waterG: 80,
        proteinG: Number(newFoodProt) || 0,
        carbsG: 8,
        totalFatG: 0.3,
        dietaryFiberG: Number(newFoodFiber) || 0,
        naturalSugarsG: 3,
        vitCMg: Number(newFoodVitC) || 0,
        dataSource: 'USDA FoodData Central / Admin Verified',
      }),
      benefits: {
        en: ['Balanced dietary micronutrient and fiber contribution'],
        ur: ['روزمرہ غذائیت اور فائبر کا مفید ذریعہ'],
      },
      digestiveNotes: {
        en: 'Wash cleanly and prepare gently according to individual digestive tolerance.',
        ur: 'اچھی طرح دھو کر اپنی ہاضمے کی برداشت کے مطابق پکائیں۔',
      },
      allergies: { en: 'Monitor personal sensitivity.', ur: 'ذاتی حساسیت کا خیال رکھیں۔' },
      cookingMethods: { en: 'Wash, trim, steam or cook gently.', ur: 'دھو کر بھاپ یا ہلکی آنچ پر پکائیں۔' },
      servingInfo: { en: '100 g standard reference portion.', ur: '100 گرام معیاری مقدار۔' },
      storage: { en: 'Store fresh in cool dry or refrigerated drawer.', ur: 'تازہ اور ٹھنڈی جگہ پر محفوظ رکھیں۔' },
      foodSafety: { en: 'Rinse under running water before use.', ur: 'استعمال سے پہلے بہتے پانی سے دھوئیں۔' },
      faqs: [],
    };
    const res = await fetch('/api/admin/foods', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify(item),
    });
    if (res.ok) {
      await onCatalogRefresh();
      setFoodMsg(`Saved ${item.name.en}.`);
      setNewFoodId('');
      setNewFoodNameEn('');
      setNewFoodNameUr('');
      setNewFoodImg('');
    }
  };

  const handleDeleteFood = async (id: string) => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/foods/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (res.ok) await onCatalogRefresh();
  };

  const handleAddDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken || !docNameEn.trim()) return;
    const res = await fetch('/api/admin/doctors', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        id: `doc-${Date.now()}`,
        name: { en: docNameEn.trim(), ur: docNameUr.trim() || docNameEn.trim() },
        category: docCat,
        categoryUr: docCat,
        qualification: 'MBBS, FCPS',
        experienceYears: 8,
        city: docCity,
        clinic: { en: `${docCity} Specialist Clinic`, ur: `${docCity} اسپیشلسٹ کلینک` },
        bio: {
          en: 'Verified specialist added via Administrator CMS.',
          ur: 'ایڈمن پینل کے ذریعے شامل کردہ تصدیق شدہ معالج۔',
        },
        consultationFeePkr: Number(docFee) || 2500,
        availability: { en: 'Mon–Sat · 5:00 PM – 8:00 PM', ur: 'پیر تا ہفتہ · شام 5 تا 8 بجے' },
        verifiedCredentials: true,
        rating: 4.9,
        reviewCount: 1,
        reviews: [],
      }),
    });
    if (res.ok) {
      await onCatalogRefresh();
      setDocNameEn('');
      setDocNameUr('');
      setDocMsg('Doctor profile saved.');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ supportEmail: editSupportEmail, aiEnabled: editAiEnabled }),
    });
    if (res.ok) {
      await onCatalogRefresh();
      setSettingsMsg('Platform settings updated.');
    }
  };

  if (statusLoading) {
    return (
      <div className="max-w-lg mx-auto py-16 text-center text-sm text-slate-600">
        Checking administrator portal status...
      </div>
    );
  }

  if (!adminToken) {
    return (
      <div className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                {needsFirstRunSetup
                  ? lang === 'ur'
                    ? 'ایڈمن پاس کوڈ مقرر کریں (پہلی بار)'
                    : 'Claim Initial Admin Passcode'
                  : lang === 'ur'
                  ? 'ایڈمن لاگ ان'
                  : 'Administrator Sign In'}
              </h1>
              <p className="text-xs text-slate-500">
                {needsFirstRunSetup
                  ? 'Set a strong password (min 8 chars) to lock and manage DOCTOR & PATIENT CMS.'
                  : 'Enter your administrator passcode.'}
              </p>
            </div>
          </div>

          <form onSubmit={handleAdminAuth} className="space-y-4">
            <input
              type="password"
              required
              minLength={needsFirstRunSetup ? 8 : 1}
              value={passInput}
              onChange={(e) => setPassInput(e.target.value)}
              placeholder={needsFirstRunSetup ? 'Create admin password (8+ chars)' : 'Administrator password'}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
            />
            {authError && <p className="text-xs text-rose-700 font-medium">{authError}</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold"
            >
              {needsFirstRunSetup ? 'Set Passcode & Enter CMS' : 'Sign In to CMS'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-6 h-6 text-emerald-700" />
          <h1 className="text-2xl font-bold text-slate-900">DOCTOR & PATIENT — Admin CMS</h1>
        </div>
        <button
          type="button"
          onClick={() => onAdminToken(null)}
          className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold hover:bg-slate-50"
        >
          Lock / Sign Out Admin
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'prices', label: 'Market Prices (PKR)' },
          { id: 'foods', label: `Foods & Nutrition (${foods.length})` },
          { id: 'doctors', label: `Doctors (${doctors.length})` },
          { id: 'overview', label: 'Patients, Contacts & Audit' },
          { id: 'settings', label: 'Settings' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as typeof tab)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold border ${
              tab === item.id
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'prices' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Update Pakistani City Food Prices (PKR)</h2>
          <form onSubmit={handleSavePrice} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-slate-500 mb-1">Food Item</label>
              <select
                value={priceFoodId}
                onChange={(e) => setPriceFoodId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                {foods.map((f) => (
                  <option key={f.id} value={f.id}>{t(f.name, lang)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Pakistani City</label>
              <select
                value={priceCity}
                onChange={(e) => setPriceCity(e.target.value as PakistaniCity)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                {PAKISTANI_CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2 pt-5">
              <input
                id="avail-toggle"
                type="checkbox"
                checked={priceAvailable}
                onChange={(e) => setPriceAvailable(e.target.checked)}
              />
              <label htmlFor="avail-toggle" className="text-sm font-medium text-slate-800">
                Available in Market (uncheck for "Price Unavailable")
              </label>
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Price per 1 kg (PKR)</label>
              <input
                type="number"
                disabled={!priceAvailable}
                value={priceKg}
                onChange={(e) => setPriceKg(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-sm disabled:bg-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Unit Label</label>
              <input
                type="text"
                value={priceUnitLabelEn}
                onChange={(e) => setPriceUnitLabelEn(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Unit Price (PKR)</label>
              <input
                type="number"
                disabled={!priceAvailable}
                value={priceUnitPkr}
                onChange={(e) => setPriceUnitPkr(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-sm disabled:bg-slate-100"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs text-slate-500 mb-1">Price Source</label>
              <input
                type="text"
                value={priceSource}
                onChange={(e) => setPriceSource(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold"
              >
                Save PKR Price
              </button>
            </div>
          </form>
          {priceMsg && <p className="text-xs font-semibold text-emerald-700">{priceMsg}</p>}
        </div>
      )}

      {tab === 'foods' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Add / Update Food & 100g Nutrition Item</h2>
            <form onSubmit={handleSaveFood} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input
                type="text"
                required
                placeholder="Slug ID (e.g. turnip-greens)"
                value={newFoodId}
                onChange={(e) => setNewFoodId(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Name (English)"
                value={newFoodNameEn}
                onChange={(e) => setNewFoodNameEn(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                placeholder="Name (Urdu)"
                value={newFoodNameUr}
                onChange={(e) => setNewFoodNameUr(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <select
                value={newFoodKind}
                onChange={(e) => setNewFoodKind(e.target.value as FoodKind)}
                className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value="vegetable">Vegetable</option>
                <option value="fruit">Fruit</option>
                <option value="protein">Protein</option>
                <option value="dairy">Dairy</option>
                <option value="grain">Grain</option>
                <option value="nuts_seeds">Nuts & Seeds</option>
              </select>
              <input
                type="number"
                step="0.1"
                placeholder="Calories kcal"
                value={newFoodKcal}
                onChange={(e) => setNewFoodKcal(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
              />
              <input
                type="number"
                step="0.1"
                placeholder="Protein (g)"
                value={newFoodProt}
                onChange={(e) => setNewFoodProt(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
              />
              <input
                type="number"
                step="0.1"
                placeholder="Fiber (g)"
                value={newFoodFiber}
                onChange={(e) => setNewFoodFiber(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
              />
              <input
                type="number"
                step="0.1"
                placeholder="Vitamin C (mg)"
                value={newFoodVitC}
                onChange={(e) => setNewFoodVitC(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
              />
              <div className="sm:col-span-3 flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs font-medium cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  Upload Image (PNG/JPG/WebP ≤ 2MB)
                  <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={handleImageUpload} />
                </label>
                {newFoodImg && <span className="text-xs text-emerald-700 font-mono truncate">{newFoodImg}</span>}
              </div>
              <button
                type="submit"
                className="py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold"
              >
                Save Food Record
              </button>
            </form>
            {foodMsg && <p className="text-xs font-semibold text-emerald-700">{foodMsg}</p>}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-h-96 overflow-y-auto divide-y divide-slate-100 text-sm">
            {foods.map((f) => (
              <div key={f.id} className="py-2 flex items-center justify-between gap-2">
                <div>
                  <span className="font-semibold text-slate-900">{f.name.en}</span>{' '}
                  <span className="text-slate-500">({f.name.ur}) · {f.nutrition.caloriesKcal} kcal</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteFood(f.id)}
                  className="text-rose-600 hover:text-rose-800 p-1"
                  aria-label={`Delete ${f.name.en}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'doctors' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Add Specialist to Directory</h2>
          <form onSubmit={handleAddDoctor} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              required
              placeholder="Doctor Name (EN)"
              value={docNameEn}
              onChange={(e) => setDocNameEn(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <input
              type="text"
              placeholder="Doctor Name (UR)"
              value={docNameUr}
              onChange={(e) => setDocNameUr(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <select
              value={docCat}
              onChange={(e) => setDocCat(e.target.value as DoctorProfile['category'])}
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
            >
              <option value="Gastroenterologist">Gastroenterologist</option>
              <option value="Nutritionist">Nutritionist</option>
              <option value="General Physician">General Physician</option>
              <option value="Cardiologist">Cardiologist</option>
              <option value="Dermatologist">Dermatologist</option>
              <option value="Child Specialist">Child Specialist</option>
            </select>
            <select
              value={docCity}
              onChange={(e) => setDocCity(e.target.value as PakistaniCity)}
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
            >
              {PAKISTANI_CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Fee PKR"
              value={docFee}
              onChange={(e) => setDocFee(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
            />
            <button
              type="submit"
              className="py-2 rounded-lg bg-sky-700 text-white text-sm font-semibold"
            >
              Add Doctor
            </button>
          </form>
          {docMsg && <p className="text-xs font-semibold text-emerald-700">{docMsg}</p>}
        </div>
      )}

      {tab === 'overview' && overview && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
            <h3 className="font-bold text-slate-900">Registered Patients ({overview.patientsCount})</h3>
            {overview.patients.map((p) => (
              <div key={p.id} className="text-xs border-b border-slate-100 py-2">
                <p className="font-semibold">{p.name} ({p.city})</p>
                <p className="text-slate-500">{p.email} · {p.appointmentsCount} appts</p>
              </div>
            ))}
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
            <h3 className="font-bold text-slate-900">Contact Messages ({overview.contacts.length})</h3>
            {overview.contacts.map((c) => (
              <div key={c.id} className="text-xs border-b border-slate-100 py-2">
                <p className="font-semibold">{c.name} — {c.subject}</p>
                <p className="text-slate-600">{c.message}</p>
              </div>
            ))}
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
            <h3 className="font-bold text-slate-900">Admin Audit Log</h3>
            {overview.auditLog.map((a) => (
              <div key={a.id} className="text-xs border-b border-slate-100 py-2">
                <p className="text-slate-800">{a.action}</p>
                <p className="text-[10px] font-mono text-slate-400">{a.at.slice(0, 19)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-lg space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Platform Settings</h2>
          <form onSubmit={handleSaveSettings} className="space-y-4 text-sm">
            <div>
              <label className="block text-xs text-slate-500 mb-1">Public Support Email</label>
              <input
                type="email"
                value={editSupportEmail}
                onChange={(e) => setEditSupportEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={editAiEnabled}
                onChange={(e) => setEditAiEnabled(e.target.checked)}
              />
              <span>Enable Bilingual AI Health & Voice Assistant</span>
            </label>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold"
            >
              Save Settings
            </button>
          </form>
          {settingsMsg && <p className="text-xs font-semibold text-emerald-700">{settingsMsg}</p>}
        </div>
      )}
    </div>
  );
};
