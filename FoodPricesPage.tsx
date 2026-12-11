import React, { useMemo, useState } from 'react';
import type { FoodItem, FoodKind, Language, MarketPriceRecord, PakistaniCity } from '../types.ts';
import { UI_TEXT, t } from '../i18n.ts';
import { CITY_MARKETS, PAKISTANI_CITIES } from '../data/prices.ts';
import { PriceTrendChart } from '../components/NutritionCharts.tsx';
import { ArrowLeftRight, MapPin, Search, TrendingUp } from 'lucide-react';

interface FoodPricesPageProps {
  lang: Language;
  city: PakistaniCity;
  onChangeCity: (c: PakistaniCity) => void;
  foods: FoodItem[];
  prices: MarketPriceRecord[];
  onSelectFood: (id: string) => void;
}

export const FoodPricesPage: React.FC<FoodPricesPageProps> = ({
  lang,
  city,
  onChangeCity,
  foods,
  prices,
  onSelectFood,
}) => {
  const [search, setSearch] = useState('');
  const [kindFilter, setKindFilter] = useState<'all' | FoodKind>('all');
  const [compareCityA, setCompareCityA] = useState<PakistaniCity>('Lahore');
  const [compareCityB, setCompareCityB] = useState<PakistaniCity>('Multan');
  const [compareFoodId, setCompareFoodId] = useState<string>('potato');
  const [trendFoodId, setTrendFoodId] = useState<string>('potato');

  const foodMap = useMemo(() => {
    const m = new Map<string, FoodItem>();
    for (const f of foods) m.set(f.id, f);
    return m;
  }, [foods]);

  const cityRecords = useMemo(() => {
    const list = prices.filter((p) => p.city === city);
    return list
      .map((price) => ({ price, food: foodMap.get(price.foodId) }))
      .filter((x): x is { price: MarketPriceRecord; food: FoodItem } => Boolean(x.food))
      .filter(({ food }) => (kindFilter === 'all' ? true : food.kind === kindFilter))
      .filter(({ food }) => {
        if (!search.trim()) return true;
        const q = search.trim().toLowerCase();
        return (
          food.name.en.toLowerCase().includes(q) ||
          food.name.ur.includes(search.trim()) ||
          food.category.toLowerCase().includes(q)
        );
      });
  }, [prices, city, foodMap, kindFilter, search]);

  const compareRecA = prices.find((p) => p.foodId === compareFoodId && p.city === compareCityA);
  const compareRecB = prices.find((p) => p.foodId === compareFoodId && p.city === compareCityB);
  const compareFood = foodMap.get(compareFoodId);
  const trendRecord = prices.find((p) => p.foodId === trendFoodId && p.city === city);
  const trendFood = foodMap.get(trendFoodId);

  const diffPkr =
    compareRecA?.available &&
    compareRecB?.available &&
    compareRecA.pricePerKgPkr !== null &&
    compareRecB.pricePerKgPkr !== null
      ? compareRecA.pricePerKgPkr - compareRecB.pricePerKgPkr
      : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            {t(UI_TEXT.priceLabels.title, lang)}
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {lang === 'ur'
              ? 'پاکستان کے 10 شہروں کی تصدیق شدہ منڈی اور ایڈمن کی اپڈیٹ کردہ قیمتیں (PKR میں)۔ ہر قیمت کے ساتھ آخری اپڈیٹ کی تاریخ اور ماخذ درج ہے۔'
              : 'Verified market committee & administrator-updated Pakistani Rupee (PKR) food prices across 10 major cities, with Last Updated dates and clear Price Source labels.'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-sky-700" />
          <select
            value={city}
            onChange={(e) => onChangeCity(e.target.value as PakistaniCity)}
            aria-label="Select city"
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-900"
          >
            {PAKISTANI_CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* City Market Context */}
      <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
        <div>
          <span className="font-semibold text-slate-900">{city}:</span>{' '}
          <span className="text-slate-700">{CITY_MARKETS[city]}</span>
        </div>
        <div className="text-xs text-slate-600">
          {lang === 'ur'
            ? `کل ${cityRecords.length} اشیاء · دستیاب نہ ہونے پر "قیمت دستیاب نہیں" دکھایا جاتا ہے`
            : `Showing ${cityRecords.length} items · Missing markets explicitly marked Price Unavailable`}
        </div>
      </div>

      {/* City-vs-City Comparison + Price Trend Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <ArrowLeftRight className="w-5 h-5 text-sky-700" />
            <h2 className="text-lg font-bold text-slate-900">
              {lang === 'ur' ? 'شہر بمقابلہ شہر قیمت کا موازنہ' : 'City-vs-City Price Comparison Tool'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-slate-500 mb-1">
                {lang === 'ur' ? 'خوراک' : 'Food Item'}
              </label>
              <select
                value={compareFoodId}
                onChange={(e) => setCompareFoodId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                {foods.map((f) => (
                  <option key={f.id} value={f.id}>
                    {t(f.name, lang)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">
                {lang === 'ur' ? 'پہلا شہر' : 'City A'}
              </label>
              <select
                value={compareCityA}
                onChange={(e) => setCompareCityA(e.target.value as PakistaniCity)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                {PAKISTANI_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">
                {lang === 'ur' ? 'دوسرا شہر' : 'City B'}
              </label>
              <select
                value={compareCityB}
                onChange={(e) => setCompareCityB(e.target.value as PakistaniCity)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                {PAKISTANI_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            {[
              { cityName: compareCityA, rec: compareRecA },
              { cityName: compareCityB, rec: compareRecB },
            ].map((slot) => (
              <div key={slot.cityName} className="border border-slate-200 rounded-xl p-4 bg-slate-50/70">
                <p className="text-xs font-semibold text-slate-500">{slot.cityName}</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                  {slot.rec?.available && slot.rec.pricePerKgPkr !== null
                    ? `PKR ${slot.rec.pricePerKgPkr}`
                    : t(UI_TEXT.priceLabels.unavailable, lang)}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {slot.rec?.available
                    ? `${lang === 'ur' ? 'فی کلو' : 'per kg'} · ${slot.rec.lastUpdated}`
                    : t(UI_TEXT.priceLabels.unavailableNote, lang)}
                </p>
              </div>
            ))}
          </div>

          {compareFood && diffPkr !== null && (
            <p className="text-xs text-slate-600 bg-slate-50 rounded-lg p-3 border border-slate-200">
              {lang === 'ur'
                ? `${t(compareFood.name, lang)}: ${compareCityA} اور ${compareCityB} میں فی کلو قیمت کا فرق ${Math.abs(diffPkr)} روپے ہے۔`
                : `${t(compareFood.name, lang)} differs by PKR ${Math.abs(diffPkr)}/kg between ${compareCityA} and ${compareCityB} (${diffPkr === 0 ? 'identical' : diffPkr > 0 ? `${compareCityB} lower` : `${compareCityA} lower`}).`}
            </p>
          )}
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-700" />
              <h2 className="text-lg font-bold text-slate-900">
                {trendFood ? `${t(trendFood.name, lang)} — ${city}` : t(UI_TEXT.priceLabels.trendTitle, lang)}
              </h2>
            </div>
            <select
              value={trendFoodId}
              onChange={(e) => setTrendFoodId(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium"
            >
              {foods.map((f) => (
                <option key={f.id} value={f.id}>
                  {t(f.name, lang)}
                </option>
              ))}
            </select>
          </div>
          {trendRecord && <PriceTrendChart record={trendRecord} lang={lang} />}
          {trendRecord && (
            <p className="text-xs text-slate-500">
              {t(UI_TEXT.priceLabels.market, lang)}: {trendRecord.marketName} ·{' '}
              {t(UI_TEXT.priceLabels.source, lang)}: {trendRecord.priceSource} ·{' '}
              {t(UI_TEXT.priceLabels.lastUpdated, lang)}: {trendRecord.lastUpdated}
            </p>
          )}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === 'ur' ? 'سبزی، پھل یا خوراک تلاش کریں...' : 'Search item in English or Urdu...'}
            className="w-full ps-9 pe-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>
        <select
          value={kindFilter}
          onChange={(e) => setKindFilter(e.target.value as 'all' | FoodKind)}
          className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
        >
          <option value="all">{lang === 'ur' ? 'تمام اقسام' : 'All Food Categories'}</option>
          <option value="vegetable">{lang === 'ur' ? 'سبزیاں' : 'Vegetables'}</option>
          <option value="fruit">{lang === 'ur' ? 'پھل' : 'Fruits'}</option>
          <option value="protein">{lang === 'ur' ? 'پروٹین' : 'Proteins'}</option>
          <option value="dairy">{lang === 'ur' ? 'ڈیری' : 'Dairy'}</option>
          <option value="grain">{lang === 'ur' ? 'اناج' : 'Grains'}</option>
          <option value="nuts_seeds">{lang === 'ur' ? 'میوہ جات و بیج' : 'Nuts & Seeds'}</option>
        </select>
      </div>

      {/* Main Price Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
              <th className="py-3 px-4 text-start font-semibold">{lang === 'ur' ? 'خوراک' : 'Food Item'}</th>
              <th className="py-3 px-4 text-end font-semibold">{t(UI_TEXT.priceLabels.perKg, lang)}</th>
              <th className="py-3 px-4 text-end font-semibold">{t(UI_TEXT.priceLabels.per500g, lang)}</th>
              <th className="py-3 px-4 text-start font-semibold">{t(UI_TEXT.priceLabels.perUnit, lang)}</th>
              <th className="py-3 px-4 text-start font-semibold">{t(UI_TEXT.priceLabels.source, lang)}</th>
              <th className="py-3 px-4 text-end font-semibold">{t(UI_TEXT.priceLabels.lastUpdated, lang)}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {cityRecords.map(({ food, price }) => (
              <tr key={price.id} className="hover:bg-slate-50">
                <td className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => onSelectFood(food.id)}
                    className="font-semibold text-slate-900 hover:text-sky-700 text-start"
                  >
                    {t(food.name, lang)}
                  </button>
                  <p className="text-xs text-slate-500">
                    {lang === 'ur' ? food.categoryUr : food.category}
                  </p>
                </td>
                <td className="py-3 px-4 text-end font-mono tabular-nums font-bold text-slate-900">
                  {price.available && price.pricePerKgPkr !== null
                    ? `PKR ${price.pricePerKgPkr}`
                    : t(UI_TEXT.priceLabels.unavailable, lang)}
                </td>
                <td className="py-3 px-4 text-end font-mono tabular-nums text-slate-700">
                  {price.available && price.pricePer500gPkr !== null ? `PKR ${price.pricePer500gPkr}` : '—'}
                </td>
                <td className="py-3 px-4 text-xs text-slate-700">
                  {price.available && price.unitPricePkr !== null ? (
                    <span>
                      {t(price.unitLabel, lang)} ·{' '}
                      <strong className="font-mono tabular-nums">PKR {price.unitPricePkr}</strong>
                    </span>
                  ) : (
                    t(UI_TEXT.priceLabels.unavailable, lang)
                  )}
                </td>
                <td className="py-3 px-4 text-xs text-slate-600">{price.priceSource}</td>
                <td className="py-3 px-4 text-end font-mono text-xs text-slate-500">
                  {price.lastUpdated}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
