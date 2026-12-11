import React, { useMemo, useState } from 'react';
import type { FoodItem, FoodKind, Language, MarketPriceRecord, PakistaniCity } from '../types.ts';
import { UI_TEXT, t } from '../i18n.ts';
import { PAKISTANI_CITIES } from '../data/prices.ts';
import { FoodVisual } from '../components/FoodVisual.tsx';
import {
  MacroVisualizationBars,
  NutritionFactsTable,
  PriceTrendChart,
} from '../components/NutritionCharts.tsx';
import { PrepStepsGuide } from '../components/PrepStepsGuide.tsx';
import { ArrowLeft, Search, ArrowLeftRight } from 'lucide-react';

interface FoodCenterPageProps {
  mode: 'vegetables' | 'fruits' | 'food-library' | 'food-detail' | 'compare';
  lang: Language;
  city: PakistaniCity;
  onChangeCity: (c: PakistaniCity) => void;
  foods: FoodItem[];
  prices: MarketPriceRecord[];
  selectedFoodId?: string;
  initialSearch?: string;
  onSelectFood: (id: string) => void;
  onNavigateCompare: () => void;
}

export const FoodCenterPage: React.FC<FoodCenterPageProps> = ({
  mode,
  lang,
  city,
  onChangeCity,
  foods,
  prices,
  selectedFoodId,
  initialSearch = '',
  onSelectFood,
  onNavigateCompare,
}) => {
  const [search, setSearch] = useState(initialSearch);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [nutrientFocus, setNutrientFocus] = useState<
    'default' | 'fiber' | 'protein' | 'vitC' | 'iron' | 'potassium' | 'lowCal'
  >('default');
  const [kindFilter, setKindFilter] = useState<'all' | FoodKind>('all');
  const [compareA, setCompareA] = useState<string>('carrot');
  const [compareB, setCompareB] = useState<string>('cucumber');
  const [compareC, setCompareC] = useState<string>('spinach');

  const selectedFood = useMemo(
    () => foods.find((f) => f.id === selectedFoodId) || foods[0],
    [foods, selectedFoodId]
  );

  const filteredList = useMemo(() => {
    let base = foods;
    if (mode === 'vegetables') base = foods.filter((f) => f.kind === 'vegetable');
    else if (mode === 'fruits') base = foods.filter((f) => f.kind === 'fruit');
    else if (mode === 'food-library' && kindFilter !== 'all') {
      base = foods.filter((f) => f.kind === kindFilter);
    }

    if (categoryFilter !== 'all') {
      base = base.filter((f) => f.category === categoryFilter);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      base = base.filter(
        (f) =>
          f.name.en.toLowerCase().includes(q) ||
          f.name.ur.includes(search.trim()) ||
          f.category.toLowerCase().includes(q) ||
          f.intro.en.toLowerCase().includes(q)
      );
    }

    const sorted = [...base];
    if (nutrientFocus === 'fiber') {
      sorted.sort((a, b) => (b.nutrition.dietaryFiberG ?? 0) - (a.nutrition.dietaryFiberG ?? 0));
    } else if (nutrientFocus === 'protein') {
      sorted.sort((a, b) => (b.nutrition.proteinG ?? 0) - (a.nutrition.proteinG ?? 0));
    } else if (nutrientFocus === 'vitC') {
      sorted.sort((a, b) => (b.nutrition.vitCMg ?? 0) - (a.nutrition.vitCMg ?? 0));
    } else if (nutrientFocus === 'iron') {
      sorted.sort((a, b) => (b.nutrition.ironMg ?? 0) - (a.nutrition.ironMg ?? 0));
    } else if (nutrientFocus === 'potassium') {
      sorted.sort((a, b) => (b.nutrition.potassiumMg ?? 0) - (a.nutrition.potassiumMg ?? 0));
    } else if (nutrientFocus === 'lowCal') {
      sorted.sort((a, b) => (a.nutrition.caloriesKcal ?? 0) - (b.nutrition.caloriesKcal ?? 0));
    }
    return sorted;
  }, [foods, mode, kindFilter, categoryFilter, search, nutrientFocus]);

  const categories = useMemo(() => {
    const scope =
      mode === 'vegetables'
        ? foods.filter((f) => f.kind === 'vegetable')
        : mode === 'fruits'
        ? foods.filter((f) => f.kind === 'fruit')
        : foods;
    return Array.from(new Set(scope.map((f) => f.category)));
  }, [foods, mode]);

  if (mode === 'compare') {
    const items = [compareA, compareB, compareC]
      .filter(Boolean)
      .map((id) => foods.find((f) => f.id === id))
      .filter(Boolean) as FoodItem[];

    const compareRows: {
      label: string;
      get: (f: FoodItem) => string;
    }[] = [
      { label: t(UI_TEXT.nutritionLabels.calories, lang), get: (f) => `${f.nutrition.caloriesKcal ?? 'N/A'} kcal` },
      { label: t(UI_TEXT.nutritionLabels.water, lang), get: (f) => `${f.nutrition.waterG ?? 'N/A'} g` },
      { label: t(UI_TEXT.nutritionLabels.protein, lang), get: (f) => `${f.nutrition.proteinG ?? 'N/A'} g` },
      { label: t(UI_TEXT.nutritionLabels.carbs, lang), get: (f) => `${f.nutrition.carbsG ?? 'N/A'} g` },
      { label: t(UI_TEXT.nutritionLabels.totalFat, lang), get: (f) => `${f.nutrition.totalFatG ?? 'N/A'} g` },
      { label: t(UI_TEXT.nutritionLabels.satFat, lang), get: (f) => `${f.nutrition.saturatedFatG ?? 'N/A'} g` },
      { label: t(UI_TEXT.nutritionLabels.fiber, lang), get: (f) => `${f.nutrition.dietaryFiberG ?? 'N/A'} g` },
      { label: t(UI_TEXT.nutritionLabels.sugars, lang), get: (f) => `${f.nutrition.naturalSugarsG ?? 'N/A'} g` },
      { label: lang === 'ur' ? 'وٹامن اے' : 'Vitamin A', get: (f) => `${f.nutrition.vitAUgRae ?? 'N/A'} µg` },
      { label: lang === 'ur' ? 'وٹامن سی' : 'Vitamin C', get: (f) => `${f.nutrition.vitCMg ?? 'N/A'} mg` },
      { label: lang === 'ur' ? 'وٹامن کے' : 'Vitamin K', get: (f) => `${f.nutrition.vitKUg ?? 'N/A'} µg` },
      { label: lang === 'ur' ? 'فولیٹ (B9)' : 'Folate (B9)', get: (f) => `${f.nutrition.vitB9Ug ?? 'N/A'} µg` },
      { label: lang === 'ur' ? 'پوٹاشیم' : 'Potassium', get: (f) => `${f.nutrition.potassiumMg ?? 'N/A'} mg` },
      { label: lang === 'ur' ? 'آئرن' : 'Iron', get: (f) => `${f.nutrition.ironMg ?? 'N/A'} mg` },
      { label: lang === 'ur' ? 'کیلشیم' : 'Calcium', get: (f) => `${f.nutrition.calciumMg ?? 'N/A'} mg` },
      { label: lang === 'ur' ? 'میگنیشیم' : 'Magnesium', get: (f) => `${f.nutrition.magnesiumMg ?? 'N/A'} mg` },
      {
        label: `${t(UI_TEXT.priceLabels.perKg, lang)} (${city})`,
        get: (f) => {
          const p = prices.find((pr) => pr.foodId === f.id && pr.city === city);
          return p?.available ? `PKR ${p.pricePerKgPkr}` : t(UI_TEXT.priceLabels.unavailable, lang);
        },
      },
    ];

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              {lang === 'ur' ? 'غذاؤں کا غذائی و قیمت موازنہ (فی 100 گرام)' : 'Side-by-Side Food Nutrition & Price Comparison'}
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              {lang === 'ur'
                ? 'تمام موازنے فی 100 گرام کھانے کے قابل حصے اور منتخب شہر کی PKR قیمت کی بنیاد پر ہیں۔'
                : 'Compare 2 or 3 foods side-by-side standardized per 100 g edible portion.'}
            </p>
          </div>
          <select
            value={city}
            onChange={(e) => onChangeCity(e.target.value as PakistaniCity)}
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium"
          >
            {PAKISTANI_CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white border border-slate-200 rounded-xl p-5">
          {[
            { label: lang === 'ur' ? 'پہلی غذا' : 'Food 1', val: compareA, set: setCompareA },
            { label: lang === 'ur' ? 'دوسری غذا' : 'Food 2', val: compareB, set: setCompareB },
            { label: lang === 'ur' ? 'تیسری غذا' : 'Food 3 (Optional)', val: compareC, set: setCompareC },
          ].map((slot) => (
            <div key={slot.label}>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">{slot.label}</label>
              <select
                value={slot.val}
                onChange={(e) => slot.set(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                {foods.map((f) => (
                  <option key={f.id} value={f.id}>
                    {t(f.name, lang)}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-3 px-4 text-start text-xs font-semibold text-slate-500">
                  {lang === 'ur' ? 'غذائی جزو (فی 100 گرام)' : 'Nutrient (per 100 g)'}
                </th>
                {items.map((it) => (
                  <th key={it.id} className="py-3 px-4 text-end text-sm font-semibold text-slate-900">
                    {t(it.name, lang)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {compareRows.map((r) => (
                <tr key={r.label} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 text-slate-700">{r.label}</td>
                  {items.map((it) => (
                    <td key={it.id} className="py-2.5 px-4 text-end font-mono tabular-nums font-medium text-slate-900">
                      {r.get(it)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (mode === 'food-detail' && selectedFood) {
    const priceRec = prices.find((p) => p.foodId === selectedFood.id && p.city === city);
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectFood('__back__')}
            className="inline-flex items-center gap-2 text-sm font-medium text-sky-700 hover:text-sky-900"
          >
            <ArrowLeft className="w-4 h-4" />
            {t(UI_TEXT.cta.backToList, lang)}
          </button>
          <div className="flex items-center gap-3">
            <select
              value={city}
              onChange={(e) => onChangeCity(e.target.value as PakistaniCity)}
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
            >
              {PAKISTANI_CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={onNavigateCompare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium"
            >
              <ArrowLeftRight className="w-4 h-4 text-sky-700" />
              {t(UI_TEXT.nav.compare, lang)}
            </button>
          </div>
        </div>

        {/* Hero summary + Pakistani Market Price Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
            <FoodVisual
              shape={selectedFood.svgShape}
              accentColor={selectedFood.accentColor}
              title={t(selectedFood.name, lang)}
              imageUrl={selectedFood.imageUrl}
              className="w-full h-56"
            />
            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-[11px] text-slate-500">{t(UI_TEXT.nutritionLabels.calories, lang)}</p>
                <p className="text-lg font-bold font-mono tabular-nums text-slate-900">
                  {selectedFood.nutrition.caloriesKcal}
                </p>
                <p className="text-[11px] text-slate-400">kcal</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">{t(UI_TEXT.nutritionLabels.protein, lang)}</p>
                <p className="text-lg font-bold font-mono tabular-nums text-sky-700">
                  {selectedFood.nutrition.proteinG}g
                </p>
                <p className="text-[11px] text-slate-400">per 100g</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">{t(UI_TEXT.nutritionLabels.fiber, lang)}</p>
                <p className="text-lg font-bold font-mono tabular-nums text-emerald-700">
                  {selectedFood.nutrition.dietaryFiberG}g
                </p>
                <p className="text-[11px] text-slate-400">per 100g</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <p className="text-xs text-slate-500">
              {lang === 'ur' ? selectedFood.categoryUr : selectedFood.category} ·{' '}
              {selectedFood.name.en} / {selectedFood.name.ur}
            </p>
            <h1 className="text-3xl font-bold text-slate-900">{t(selectedFood.name, lang)}</h1>
            <p className="text-base text-slate-700 leading-relaxed">{t(selectedFood.intro, lang)}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{t(selectedFood.description, lang)}</p>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2">
                {lang === 'ur' ? 'اہم صحت کے فوائد' : 'Key Nutritional Benefits'}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {(lang === 'ur' ? selectedFood.benefits.ur : selectedFood.benefits.en).map((b, i) => (
                  <li key={i}>• {b}</li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1">
              <p>
                <strong className="text-slate-800">
                  {lang === 'ur' ? 'معدے اور ہاضمے کی وضاحت: ' : 'Digestive Health: '}
                </strong>
                {t(selectedFood.digestiveNotes, lang)}
              </p>
              <p>
                <strong className="text-slate-800">
                  {lang === 'ur' ? 'الرجی اور احتیاط: ' : 'Allergies: '}
                </strong>
                {t(selectedFood.allergies, lang)}
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {t(UI_TEXT.priceLabels.title, lang)}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">{city}</p>

              {priceRec?.available ? (
                <div className="mt-4 space-y-2.5">
                  <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                    <p className="text-xs text-emerald-800">{t(UI_TEXT.priceLabels.perKg, lang)}</p>
                    <p className="text-2xl font-bold font-mono tabular-nums text-emerald-950">
                      PKR {priceRec.pricePerKgPkr}
                    </p>
                  </div>
                  <div className="flex justify-between text-xs py-1.5 border-b border-slate-100">
                    <span className="text-slate-600">{t(UI_TEXT.priceLabels.per500g, lang)}</span>
                    <span className="font-mono tabular-nums font-semibold">
                      PKR {priceRec.pricePer500gPkr}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs py-1.5 border-b border-slate-100">
                    <span className="text-slate-600">{t(priceRec.unitLabel, lang)}</span>
                    <span className="font-mono tabular-nums font-semibold">
                      PKR {priceRec.unitPricePkr}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 space-y-1 pt-1">
                    <p>
                      {t(UI_TEXT.priceLabels.market, lang)}: {priceRec.marketName}
                    </p>
                    <p>
                      {t(UI_TEXT.priceLabels.lastUpdated, lang)}: {priceRec.lastUpdated}
                    </p>
                    <p>
                      {t(UI_TEXT.priceLabels.source, lang)}: {priceRec.priceSource}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-4 p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                  <p className="font-semibold text-slate-900">
                    {t(UI_TEXT.priceLabels.unavailable, lang)}
                  </p>
                  <p>{t(UI_TEXT.priceLabels.unavailableNote, lang)}</p>
                </div>
              )}
            </div>

            {priceRec && <PriceTrendChart record={priceRec} lang={lang} />}
          </div>
        </div>

        {/* Complete 39-Nutrient Facts Table */}
        <NutritionFactsTable n={selectedFood.nutrition} lang={lang} />

        {/* Charts */}
        <MacroVisualizationBars n={selectedFood.nutrition} lang={lang} />

        {/* Cooking, Serving, Storage, Safety */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: lang === 'ur' ? 'پکانے کا طریقہ' : 'Cooking Methods', body: t(selectedFood.cookingMethods, lang) },
            { title: lang === 'ur' ? 'مناسب مقدار' : 'Serving Information', body: t(selectedFood.servingInfo, lang) },
            { title: lang === 'ur' ? 'محفوظ رکھنے کا طریقہ' : 'Storage Information', body: t(selectedFood.storage, lang) },
            { title: lang === 'ur' ? 'فوڈ سیفٹی' : 'Food Safety', body: t(selectedFood.foodSafety, lang) },
          ].map((box) => (
            <div key={box.title} className="bg-white border border-slate-200 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">{box.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{box.body}</p>
            </div>
          ))}
        </div>

        {/* 8-Step Preparation Guide */}
        <PrepStepsGuide
          lang={lang}
          customCooking={t(selectedFood.cookingMethods, lang)}
          customStorage={t(selectedFood.storage, lang)}
        />

        {selectedFood.faqs.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-3">
              {lang === 'ur' ? 'سوال و جواب' : 'Frequently Asked Questions'}
            </h3>
            {selectedFood.faqs.map((f, i) => (
              <div key={i} className="py-2">
                <p className="text-sm font-semibold text-slate-900">{t(f.q, lang)}</p>
                <p className="text-sm text-slate-600 mt-1">{t(f.a, lang)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const pageTitle =
    mode === 'vegetables'
      ? lang === 'ur'
        ? 'سبزیاں اور مکمل غذائی حقائق (30 سبزیاں)'
        : 'Vegetables & Complete Nutrition Facts'
      : mode === 'fruits'
      ? lang === 'ur'
        ? 'پھل اور مکمل غذائی حقائق (20 پھل)'
        : 'Fruits & Complete Nutrition Facts'
      : lang === 'ur'
      ? 'مکمل فوڈ اور نیوٹریشن لائبریری'
      : 'Complete Food & Nutrition Library';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{pageTitle}</h1>
          <p className="text-sm text-slate-600 mt-1">
            {lang === 'ur'
              ? 'ہر شے پر کلک کر کے فی 100 گرام 39 غذائی اجزاء، تیاری کے مراحل اور پاکستانی قیمت دیکھیں۔'
              : 'Click any item for full 39-nutrient USDA facts per 100g, preparation steps, and PKR city market price.'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={city}
            onChange={(e) => onChangeCity(e.target.value as PakistaniCity)}
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium"
          >
            {PAKISTANI_CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={onNavigateCompare}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-medium whitespace-nowrap"
          >
            <ArrowLeftRight className="w-4 h-4" />
            {t(UI_TEXT.nav.compare, lang)}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === 'ur' ? 'نام یا قسم سے تلاش کریں...' : 'Search by English or Urdu name...'}
            className="w-full ps-9 pe-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>

        {mode === 'food-library' && (
          <select
            value={kindFilter}
            onChange={(e) => setKindFilter(e.target.value as 'all' | FoodKind)}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
          >
            <option value="all">{lang === 'ur' ? 'تمام اقسام' : 'All Food Groups'}</option>
            <option value="vegetable">{lang === 'ur' ? 'سبزیاں' : 'Vegetables'}</option>
            <option value="fruit">{lang === 'ur' ? 'پھل' : 'Fruits'}</option>
            <option value="protein">{lang === 'ur' ? 'پروٹین والی غذائیں' : 'Protein Foods'}</option>
            <option value="dairy">{lang === 'ur' ? 'ڈیری' : 'Dairy Products'}</option>
            <option value="grain">{lang === 'ur' ? 'اناج' : 'Grains & Cereals'}</option>
            <option value="nuts_seeds">{lang === 'ur' ? 'میوہ جات اور بیج' : 'Nuts & Seeds'}</option>
          </select>
        )}

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
        >
          <option value="all">{lang === 'ur' ? 'تمام ذیلی اقسام' : 'All Categories'}</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          value={nutrientFocus}
          onChange={(e) => setNutrientFocus(e.target.value as typeof nutrientFocus)}
          className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
        >
          <option value="default">{lang === 'ur' ? 'ترتیب: ڈیفالٹ' : 'Sort: Default'}</option>
          <option value="fiber">{lang === 'ur' ? 'زیادہ فائبر' : 'Highest Fiber'}</option>
          <option value="protein">{lang === 'ur' ? 'زیادہ پروٹین' : 'Highest Protein'}</option>
          <option value="vitC">{lang === 'ur' ? 'زیادہ وٹامن سی' : 'Highest Vitamin C'}</option>
          <option value="iron">{lang === 'ur' ? 'زیادہ آئرن' : 'Highest Iron'}</option>
          <option value="potassium">{lang === 'ur' ? 'زیادہ پوٹاشیم' : 'Highest Potassium'}</option>
          <option value="lowCal">{lang === 'ur' ? 'کم ترین کیلوریز' : 'Lowest Calories'}</option>
        </select>
      </div>

      {filteredList.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-600">
          {lang === 'ur' ? 'کوئی غذا نہیں ملی۔ براہ کرم تلاش تبدیل کریں۔' : 'No matching food items found.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredList.map((item) => {
            const p = prices.find((pr) => pr.foodId === item.id && pr.city === city);
            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 hover:border-sky-400 rounded-xl p-4 flex flex-col justify-between transition-colors"
              >
                <div>
                  <FoodVisual
                    shape={item.svgShape}
                    accentColor={item.accentColor}
                    title={t(item.name, lang)}
                    imageUrl={item.imageUrl}
                    className="w-full h-36 mb-3"
                  />
                  <p className="text-xs text-slate-500">
                    {lang === 'ur' ? item.categoryUr : item.category}
                  </p>
                  <h2 className="text-base font-semibold text-slate-900 mt-0.5">
                    {t(item.name, lang)}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{t(item.intro, lang)}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                  <div className="grid grid-cols-3 gap-1 text-center text-[11px] font-mono tabular-nums">
                    <div className="bg-slate-50 rounded p-1">
                      <span className="block text-slate-400">kcal</span>
                      <span className="font-semibold text-slate-900">{item.nutrition.caloriesKcal}</span>
                    </div>
                    <div className="bg-slate-50 rounded p-1">
                      <span className="block text-slate-400">Prot</span>
                      <span className="font-semibold text-slate-900">{item.nutrition.proteinG}g</span>
                    </div>
                    <div className="bg-slate-50 rounded p-1">
                      <span className="block text-slate-400">Fiber</span>
                      <span className="font-semibold text-slate-900">{item.nutrition.dietaryFiberG}g</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs font-mono tabular-nums font-semibold text-emerald-700">
                      {p?.available ? `PKR ${p.pricePerKgPkr}/kg` : t(UI_TEXT.priceLabels.unavailable, lang)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectFood(item.id)}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium whitespace-nowrap"
                    >
                      {t(UI_TEXT.cta.viewDetails, lang)}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
