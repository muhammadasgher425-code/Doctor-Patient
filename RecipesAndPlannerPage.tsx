import React, { useMemo, useState } from 'react';
import type { FoodItem, Language, MarketPriceRecord, PakistaniCity, Recipe } from '../types.ts';
import { UI_TEXT, t } from '../i18n.ts';
import { PAKISTANI_CITIES } from '../data/prices.ts';
import { FoodVisual } from '../components/FoodVisual.tsx';
import { PrepStepsGuide } from '../components/PrepStepsGuide.tsx';
import { Calculator, ChefHat, Clock, Droplets, ShieldAlert, Utensils } from 'lucide-react';

interface RecipesAndPlannerPageProps {
  mode: 'recipes' | 'diet-planner' | 'tools';
  lang: Language;
  city: PakistaniCity;
  onChangeCity: (c: PakistaniCity) => void;
  foods: FoodItem[];
  prices: MarketPriceRecord[];
  recipes: Recipe[];
  selectedRecipeId?: string;
  onNavigateCompare: () => void;
  onNavigatePrices: () => void;
}

function calculateRecipeMetrics(
  recipe: Recipe,
  foods: FoodItem[],
  prices: MarketPriceRecord[],
  city: PakistaniCity
) {
  let kcal = 0;
  let protein = 0;
  let carbs = 0;
  let fat = 0;
  let fiber = 0;
  let vitC = 0;
  let iron = 0;
  let calcium = 0;
  let potassium = 0;
  let totalCostPkr = 0;
  let missingPrices = 0;
  let priceDate = '';

  for (const ing of recipe.ingredients) {
    const f = foods.find((x) => x.id === ing.foodId);
    const mult = ing.grams / 100;
    if (f) {
      kcal += (f.nutrition.caloriesKcal ?? 0) * mult;
      protein += (f.nutrition.proteinG ?? 0) * mult;
      carbs += (f.nutrition.carbsG ?? 0) * mult;
      fat += (f.nutrition.totalFatG ?? 0) * mult;
      fiber += (f.nutrition.dietaryFiberG ?? 0) * mult;
      vitC += (f.nutrition.vitCMg ?? 0) * mult;
      iron += (f.nutrition.ironMg ?? 0) * mult;
      calcium += (f.nutrition.calciumMg ?? 0) * mult;
      potassium += (f.nutrition.potassiumMg ?? 0) * mult;
    }
    const p = prices.find((pr) => pr.foodId === ing.foodId && pr.city === city);
    if (p?.available && p.pricePerKgPkr !== null) {
      totalCostPkr += (p.pricePerKgPkr / 1000) * ing.grams;
      if (!priceDate) priceDate = p.lastUpdated;
    } else {
      missingPrices += 1;
    }
  }

  const s = Math.max(1, recipe.servings);
  return {
    perServing: {
      kcal: Math.round(kcal / s),
      protein: Math.round((protein / s) * 10) / 10,
      carbs: Math.round((carbs / s) * 10) / 10,
      fat: Math.round((fat / s) * 10) / 10,
      fiber: Math.round((fiber / s) * 10) / 10,
      vitC: Math.round((vitC / s) * 10) / 10,
      iron: Math.round((iron / s) * 10) / 10,
      calcium: Math.round(calcium / s),
      potassium: Math.round(potassium / s),
    },
    totalCostPkr: Math.round(totalCostPkr),
    perServingCostPkr: Math.round(totalCostPkr / s),
    missingPrices,
    priceDate: priceDate || '2026-12-09',
  };
}

export const RecipesAndPlannerPage: React.FC<RecipesAndPlannerPageProps> = ({
  mode,
  lang,
  city,
  onChangeCity,
  foods,
  prices,
  recipes,
  selectedRecipeId,
  onNavigateCompare,
  onNavigatePrices,
}) => {
  // Recipes state
  const [recipeCat, setRecipeCat] = useState<string>('all');
  const [activeRecipeId, setActiveRecipeId] = useState<string>(
    selectedRecipeId || recipes[0]?.id || ''
  );

  // Diet Planner state
  const [dietStyle, setDietStyle] = useState<'balanced' | 'veg' | 'stomach'>('balanced');
  const [planView, setPlanView] = useState<'daily' | 'weekly'>('daily');
  const [breakfastId, setBreakfastId] = useState<string>('oats-banana-chia-porridge');
  const [lunchId, setLunchId] = useState<string>('palak-chicken-brown-rice');
  const [dinnerId, setDinnerId] = useState<string>('grilled-fish-broccoli-carrots');
  const [snackId, setSnackId] = useState<string>('walnut-apple-cottage-snack');
  const [waterGlasses, setWaterGlasses] = useState<number>(8);

  // Health Tools state
  const [heightCm, setHeightCm] = useState<number>(170);
  const [weightKg, setWeightKg] = useState<number>(68);
  const [ageYrs, setAgeYrs] = useState<number>(30);
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [activity, setActivity] = useState<number>(1.375);
  const [scalerFoodId, setScalerFoodId] = useState<string>('spinach');
  const [scalerGrams, setScalerGrams] = useState<number>(150);

  const filteredRecipes = useMemo(() => {
    if (recipeCat === 'all') return recipes;
    return recipes.filter((r) => r.category === recipeCat);
  }, [recipes, recipeCat]);

  const activeRecipe = useMemo(
    () => recipes.find((r) => r.id === (selectedRecipeId || activeRecipeId)) || recipes[0],
    [recipes, selectedRecipeId, activeRecipeId]
  );

  if (mode === 'recipes' && activeRecipe) {
    const metrics = calculateRecipeMetrics(activeRecipe, foods, prices, city);
    const categories: { id: Recipe['category'] | 'all'; en: string; ur: string }[] = [
      { id: 'all', en: 'All Recipes', ur: 'تمام پکوان' },
      { id: 'breakfast', en: 'Breakfast', ur: 'ناشتہ' },
      { id: 'lunch', en: 'Lunch', ur: 'دوپہر کا کھانا' },
      { id: 'dinner', en: 'Dinner', ur: 'رات کا کھانا' },
      { id: 'snacks', en: 'Healthy Snacks', ur: 'صحت مند اسنیکس' },
      { id: 'vegetable', en: 'Vegetable Meals', ur: 'سبزی پکوان' },
      { id: 'fruit', en: 'Fruit Bowls', ur: 'پھلوں کے باؤل' },
      { id: 'protein', en: 'High-Protein', ur: 'ہائی پروٹین' },
      { id: 'fiber', en: 'High-Fiber', ur: 'زیادہ فائبر' },
      { id: 'pakistani', en: 'Pakistani Dishes', ur: 'پاکستانی پکوان' },
      { id: 'balanced', en: 'Balanced Bowls', ur: 'متوازن باؤل' },
    ];

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              {t(UI_TEXT.nav.recipes, lang)}
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              {lang === 'ur'
                ? 'ہر ترکیب کے غذائی اجزاء اور آپ کے منتخب شہر کی تصدیق شدہ PKR قیمت کے مطابق لاگت خودکار طور پر شمار ہوتی ہے۔'
                : 'Every recipe dynamically sums calories, macros, vitamins & minerals from its ingredients and estimates PKR cost from verified city prices.'}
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

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setRecipeCat(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                recipeCat === cat.id
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {lang === 'ur' ? cat.ur : cat.en}
            </button>
          ))}
        </div>

        {/* Recipe Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {filteredRecipes.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setActiveRecipeId(r.id)}
              className={`text-start p-3.5 rounded-xl border transition-colors ${
                activeRecipe.id === r.id
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-sky-400'
              }`}
            >
              <p className="text-xs font-bold">{t(r.name, lang)}</p>
              <p className="text-[11px] opacity-80 mt-1 font-mono tabular-nums">
                {r.prepMinutes + r.cookMinutes} min · {r.servings} srv
              </p>
            </button>
          ))}
        </div>

        {/* Active Recipe Detail */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4">
              <FoodVisual
                shape="bowl"
                accentColor={activeRecipe.accentColor}
                title={t(activeRecipe.name, lang)}
                imageUrl={activeRecipe.imageUrl}
                className="w-full h-56"
              />
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span>{activeRecipe.category.toUpperCase()}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {lang === 'ur' ? 'تیاری' : 'Prep'} {activeRecipe.prepMinutes}m +{' '}
                  {lang === 'ur' ? 'پکائی' : 'Cook'} {activeRecipe.cookMinutes}m
                </span>
                <span>·</span>
                <span>
                  {activeRecipe.servings} {lang === 'ur' ? 'افراد' : 'servings'} ({t(activeRecipe.servingSize, lang)})
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {t(activeRecipe.name, lang)}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{t(activeRecipe.intro, lang)}</p>

              {/* Calculated Per-Serving Nutrition & PKR Cost */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                  <p className="text-[11px] text-slate-500">{t(UI_TEXT.nutritionLabels.calories, lang)}</p>
                  <p className="text-lg font-bold font-mono tabular-nums text-slate-900">
                    {metrics.perServing.kcal} kcal
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                  <p className="text-[11px] text-slate-500">{t(UI_TEXT.nutritionLabels.protein, lang)}</p>
                  <p className="text-lg font-bold font-mono tabular-nums text-sky-700">
                    {metrics.perServing.protein} g
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                  <p className="text-[11px] text-slate-500">{t(UI_TEXT.nutritionLabels.fiber, lang)}</p>
                  <p className="text-lg font-bold font-mono tabular-nums text-emerald-700">
                    {metrics.perServing.fiber} g
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                  <p className="text-[11px] text-slate-500">Vit C / Iron</p>
                  <p className="text-sm font-bold font-mono tabular-nums text-slate-900 mt-1">
                    {metrics.perServing.vitC}mg / {metrics.perServing.iron}mg
                  </p>
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                  <p className="text-[11px] text-emerald-800">
                    {lang === 'ur' ? `تخمینی لاگت (${city})` : `Est. Cost (${city})`}
                  </p>
                  <p className="text-lg font-bold font-mono tabular-nums text-emerald-950">
                    PKR {metrics.perServingCostPkr}
                  </p>
                  <p className="text-[10px] text-emerald-800">
                    {lang === 'ur' ? `فی سرونگ · ${metrics.priceDate}` : `per srv · ${metrics.priceDate}`}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Cooking Flow Strip */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-semibold text-slate-600 mb-3">
              {lang === 'ur'
                ? 'پکانے کا بصری تسلسل: اجزاء → دھونا → کٹائی → تیاری → پکائی → تیار ڈش'
                : 'Visual Cooking Flow: Ingredients → Washing → Cutting → Preparation → Cooking → Final Dish'}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-xs">
              {[
                { en: '1. Ingredients', ur: '1. اجزاء' },
                { en: '2. Washing', ur: '2. دھونا' },
                { en: '3. Cutting', ur: '3. کٹائی' },
                { en: '4. Preparation', ur: '4. تیاری' },
                { en: '5. Cooking', ur: '5. پکائی' },
                { en: '6. Final Dish', ur: '6. تیار ڈش' },
              ].map((st) => (
                <div key={st.en} className="bg-white border border-slate-200 rounded-lg py-2 px-2 font-medium text-slate-800">
                  {lang === 'ur' ? st.ur : st.en}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-slate-200 rounded-xl p-5">
              <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                <Utensils className="w-4 h-4 text-emerald-700" />
                {lang === 'ur' ? 'اجزاء اور مقدار' : 'Ingredients & Quantities'}
              </h3>
              <ul className="divide-y divide-slate-100 text-sm">
                {activeRecipe.ingredients.map((ing, i) => (
                  <li key={i} className="py-2 flex justify-between gap-2">
                    <span className="text-slate-800">{t(ing.name, lang)}</span>
                    <span className="font-mono tabular-nums text-slate-600">{t(ing.displayQty, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ChefHat className="w-4 h-4 text-sky-700" />
                {lang === 'ur' ? 'تیاری کے مراحل' : 'Step-by-Step Instructions'}
              </h3>
              <ol className="space-y-2 text-sm text-slate-700">
                {(lang === 'ur' ? activeRecipe.steps.ur : activeRecipe.steps.en).map((step, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="font-mono font-bold text-sky-700">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                <strong>{lang === 'ur' ? 'فوڈ سیفٹی:' : 'Food Safety:'}</strong> {t(activeRecipe.foodSafety, lang)}
              </p>
            </div>
          </div>
        </div>

        <PrepStepsGuide lang={lang} />
      </div>
    );
  }

  if (mode === 'diet-planner') {
    const applyPreset = (style: 'balanced' | 'veg' | 'stomach') => {
      setDietStyle(style);
      if (style === 'veg') {
        setBreakfastId('oats-banana-chia-porridge');
        setLunchId('chana-kachumber-fiber-salad');
        setDinnerId('zucchini-lentil-vegetable-stew');
        setSnackId('walnut-apple-cottage-snack');
      } else if (style === 'stomach') {
        setBreakfastId('oats-banana-chia-porridge');
        setLunchId('moong-masoor-dal-tadka');
        setDinnerId('zucchini-lentil-vegetable-stew');
        setSnackId('papaya-yogurt-digestive-bowl');
      } else {
        setBreakfastId('egg-spinach-wholegrain-breakfast');
        setLunchId('palak-chicken-brown-rice');
        setDinnerId('grilled-fish-broccoli-carrots');
        setSnackId('walnut-apple-cottage-snack');
      }
    };

    const chosen = [breakfastId, lunchId, dinnerId, snackId]
      .map((id) => recipes.find((r) => r.id === id))
      .filter(Boolean) as Recipe[];

    const dayTotals = chosen.reduce(
      (acc, r) => {
        const m = calculateRecipeMetrics(r, foods, prices, city);
        return {
          kcal: acc.kcal + m.perServing.kcal,
          protein: Math.round((acc.protein + m.perServing.protein) * 10) / 10,
          fiber: Math.round((acc.fiber + m.perServing.fiber) * 10) / 10,
          costPkr: acc.costPkr + m.perServingCostPkr,
        };
      },
      { kcal: 0, protein: 0, fiber: 0, costPkr: 0 }
    );

    const weekDays = lang === 'ur'
      ? ['پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ', 'اتوار']
      : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{t(UI_TEXT.nav.dietPlanner, lang)}</h1>
            <p className="text-sm text-slate-600 mt-1">
              {lang === 'ur'
                ? 'روزانہ یا ہفتہ وار متوازن کھانے، سبزی خور یا معدے کے موافق پلان اور تخمینی پاکستانی خرچ دیکھیں۔'
                : 'Plan Breakfast, Lunch, Dinner & Snacks with Balanced, Vegetarian, or Stomach-Friendly presets, hydration tracking, and estimated PKR cost.'}
            </p>
          </div>
          <div className="flex gap-2">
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
              onClick={() => setPlanView(planView === 'daily' ? 'weekly' : 'daily')}
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium"
            >
              {planView === 'daily'
                ? lang === 'ur'
                  ? 'ہفتہ وار شیڈول دیکھیں'
                  : 'Switch to Weekly View'
                : lang === 'ur'
                ? 'روزانہ پلان دیکھیں'
                : 'Switch to Daily View'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'balanced' as const, en: 'Balanced Non-Veg Plan', ur: 'متوازن عام پلان' },
            { id: 'veg' as const, en: 'Vegetarian Plan', ur: 'سبزی خور پلان' },
            { id: 'stomach' as const, en: 'Stomach-Friendly / Gentle Plan', ur: 'معدے کے لیے نرم غذا پلان' },
          ].map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border ${
                dietStyle === preset.id
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              {lang === 'ur' ? preset.ur : preset.en}
            </button>
          ))}
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">{lang === 'ur' ? 'روزانہ کل کیلوریز' : 'Planned Daily Calories'}</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">{dayTotals.kcal} kcal</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">{t(UI_TEXT.nutritionLabels.protein, lang)}</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-sky-700 mt-1">{dayTotals.protein} g</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">{t(UI_TEXT.nutritionLabels.fiber, lang)}</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-emerald-700 mt-1">{dayTotals.fiber} g</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <p className="text-xs text-emerald-800">{lang === 'ur' ? `تخمینی یومیہ لاگت (${city})` : `Est. Daily Cost (${city})`}</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-emerald-950 mt-1">
              PKR {dayTotals.costPkr}
            </p>
          </div>
        </div>

        {planView === 'daily' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { label: lang === 'ur' ? 'ناشتہ (Breakfast)' : 'Breakfast', val: breakfastId, set: setBreakfastId },
              { label: lang === 'ur' ? 'دوپہر کا کھانا (Lunch)' : 'Lunch', val: lunchId, set: setLunchId },
              { label: lang === 'ur' ? 'رات کا کھانا (Dinner)' : 'Dinner', val: dinnerId, set: setDinnerId },
              { label: lang === 'ur' ? 'درمیانی اسنیک (Snack)' : 'Healthy Snack', val: snackId, set: setSnackId },
            ].map((slot) => {
              const rec = recipes.find((r) => r.id === slot.val);
              const met = rec ? calculateRecipeMetrics(rec, foods, prices, city) : null;
              return (
                <div key={slot.label} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-slate-900">{slot.label}</h2>
                    {met && (
                      <span className="text-xs font-mono tabular-nums text-emerald-700 font-semibold">
                        {met.perServing.kcal} kcal · PKR {met.perServingCostPkr}
                      </span>
                    )}
                  </div>
                  <select
                    value={slot.val}
                    onChange={(e) => slot.set(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  >
                    {recipes.map((r) => (
                      <option key={r.id} value={r.id}>
                        {t(r.name, lang)}
                      </option>
                    ))}
                  </select>
                  {rec && <p className="text-xs text-slate-600">{t(rec.intro, lang)}</p>}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3 px-4 text-start">{lang === 'ur' ? 'دن' : 'Day'}</th>
                  <th className="py-3 px-4 text-start">{lang === 'ur' ? 'ناشتہ' : 'Breakfast'}</th>
                  <th className="py-3 px-4 text-start">{lang === 'ur' ? 'دوپہر' : 'Lunch'}</th>
                  <th className="py-3 px-4 text-start">{lang === 'ur' ? 'رات' : 'Dinner'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {weekDays.map((day, idx) => {
                  const b = recipes[idx % recipes.length];
                  const l = recipes[(idx + 2) % recipes.length];
                  const d = recipes[(idx + 4) % recipes.length];
                  return (
                    <tr key={day} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-semibold text-slate-900">{day}</td>
                      <td className="py-3 px-4 text-slate-700">{b ? t(b.name, lang) : ''}</td>
                      <td className="py-3 px-4 text-slate-700">{l ? t(l.name, lang) : ''}</td>
                      <td className="py-3 px-4 text-slate-700">{d ? t(d.name, lang) : ''}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Daily Hydration Tracker */}
        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Droplets className="w-6 h-6 text-sky-700" />
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {lang === 'ur' ? 'روزانہ پانی پینے کی رہنمائی' : 'Daily Hydration Guide'}
              </h3>
              <p className="text-xs text-slate-600">
                {lang === 'ur'
                  ? 'صاف پانی فائبر کو ہضم کرنے اور گردوں و معدے کی کارکردگی کے لیے ناگزیر ہے۔'
                  : 'Adequate plain water supports fiber digestion, electrolyte transport, and bowel regularity.'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setWaterGlasses((g) => Math.max(1, g - 1))}
              className="w-8 h-8 rounded-lg border border-sky-300 bg-white font-bold"
            >
              -
            </button>
            <span className="font-mono tabular-nums font-bold text-slate-900">
              {waterGlasses} {lang === 'ur' ? 'گلاس' : 'glasses'} ({waterGlasses * 250} ml)
            </span>
            <button
              type="button"
              onClick={() => setWaterGlasses((g) => Math.min(16, g + 1))}
              className="w-8 h-8 rounded-lg border border-sky-300 bg-white font-bold"
            >
              +
            </button>
          </div>
        </div>
      </div>
    );
  }

  // HEALTH TOOLS & 10 CALCULATORS
  const hM = Math.max(1.2, heightCm / 100);
  const bmi = Math.round((weightKg / (hM * hM)) * 10) / 10;
  const bmiCat =
    bmi < 18.5
      ? lang === 'ur'
        ? 'کم وزن'
        : 'Underweight'
      : bmi < 25
      ? lang === 'ur'
        ? 'نارمل صحت مند'
        : 'Normal range'
      : bmi < 30
      ? lang === 'ur'
        ? 'زیادہ وزن'
        : 'Overweight'
      : lang === 'ur'
      ? 'موٹاپا'
      : 'Obese range';
  const bmr =
    sex === 'male'
      ? 10 * weightKg + 6.25 * heightCm - 5 * ageYrs + 5
      : 10 * weightKg + 6.25 * heightCm - 5 * ageYrs - 161;
  const dailyCalories = Math.round(bmr * activity);
  const waterMl = Math.round(weightKg * 33);
  const proteinMinG = Math.round(weightKg * 0.8);
  const proteinActiveG = Math.round(weightKg * 1.2);
  const fiberRecG = Math.max(22, Math.round((dailyCalories / 1000) * 14));

  const scalerFood = foods.find((f) => f.id === scalerFoodId) || foods[0];
  const scaleFactor = Math.max(0, scalerGrams) / 100;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          {lang === 'ur' ? 'صحت اور غذائیت کے 10 کیلکولیٹر و ٹولز' : '10 Health & Nutrition Calculators'}
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {lang === 'ur'
            ? 'بی ایم آئی، یومیہ پانی، کیلوریز، پروٹین، فائبر اور خوراک کی مقدار کے مطابق غذائی حساب کتاب۔'
            : 'Educational body & nutrition calculators using clear standard units and verified 100g food records.'}
        </p>
      </div>

      {/* Shared Body Inputs */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 grid grid-cols-2 sm:grid-cols-5 gap-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">{lang === 'ur' ? 'قد (cm)' : 'Height (cm)'}</label>
          <input
            type="number"
            value={heightCm}
            onChange={(e) => setHeightCm(Number(e.target.value) || 160)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">{lang === 'ur' ? 'وزن (kg)' : 'Weight (kg)'}</label>
          <input
            type="number"
            value={weightKg}
            onChange={(e) => setWeightKg(Number(e.target.value) || 60)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">{lang === 'ur' ? 'عمر (سال)' : 'Age (years)'}</label>
          <input
            type="number"
            value={ageYrs}
            onChange={(e) => setAgeYrs(Number(e.target.value) || 25)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">{lang === 'ur' ? 'جنس' : 'Sex'}</label>
          <select
            value={sex}
            onChange={(e) => setSex(e.target.value as 'male' | 'female')}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
          >
            <option value="male">{lang === 'ur' ? 'مرد' : 'Male'}</option>
            <option value="female">{lang === 'ur' ? 'عورت' : 'Female'}</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">{lang === 'ur' ? 'سرگرمی' : 'Activity'}</label>
          <select
            value={activity}
            onChange={(e) => setActivity(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
          >
            <option value={1.2}>Sedentary (1.2×)</option>
            <option value={1.375}>Light (1.375×)</option>
            <option value={1.55}>Moderate (1.55×)</option>
            <option value={1.725}>Active (1.725×)</option>
          </select>
        </div>
      </div>

      {/* Calculators 1 to 5 */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">1. BMI Calculator</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">{bmi} kg/m²</p>
          <p className="text-xs text-sky-700 font-medium mt-1">{bmiCat}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">2. Water Intake</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-sky-700 mt-1">
            {(waterMl / 1000).toFixed(1)} L/day
          </p>
          <p className="text-xs text-slate-600 mt-1">{waterMl} ml (~{Math.round(waterMl / 250)} glasses)</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">3. Daily Calories</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">{dailyCalories} kcal</p>
          <p className="text-xs text-slate-600 mt-1">Mifflin-St Jeor estimate</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">4. Protein Range</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-emerald-700 mt-1">
            {proteinMinG}–{proteinActiveG} g
          </p>
          <p className="text-xs text-slate-600 mt-1">0.8 to 1.2 g/kg body weight</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">5. Fiber Target</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-amber-700 mt-1">{fiberRecG} g/day</p>
          <p className="text-xs text-slate-600 mt-1">14 g per 1,000 kcal</p>
        </div>
      </div>

      {/* Calculator 6: Dynamic Gram Scaler & Tools 7-10 Links */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-sky-700" />
            <h2 className="text-lg font-bold text-slate-900">
              {lang === 'ur' ? '6. مقدار کے مطابق غذائی کیلکولیٹر (Gram Scaler)' : '6. Food Nutrition Scaler (Custom Grams)'}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={scalerFoodId}
              onChange={(e) => setScalerFoodId(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
            >
              {foods.map((f) => (
                <option key={f.id} value={f.id}>{t(f.name, lang)}</option>
              ))}
            </select>
            <input
              type="number"
              min={10}
              max={2000}
              value={scalerGrams}
              onChange={(e) => setScalerGrams(Number(e.target.value) || 100)}
              className="px-3 py-2 rounded-lg border border-slate-300 font-mono text-sm"
            />
          </div>
          {scalerFood && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm font-mono tabular-nums">
              <div className="bg-slate-50 p-3 rounded-lg">
                <span className="text-xs text-slate-500 block font-sans">Calories</span>
                <strong>{Math.round((scalerFood.nutrition.caloriesKcal ?? 0) * scaleFactor)} kcal</strong>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg">
                <span className="text-xs text-slate-500 block font-sans">Protein</span>
                <strong>{((scalerFood.nutrition.proteinG ?? 0) * scaleFactor).toFixed(1)} g</strong>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg">
                <span className="text-xs text-slate-500 block font-sans">Fiber</span>
                <strong>{((scalerFood.nutrition.dietaryFiberG ?? 0) * scaleFactor).toFixed(1)} g</strong>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg">
                <span className="text-xs text-slate-500 block font-sans">Vitamin C</span>
                <strong>{((scalerFood.nutrition.vitCMg ?? 0) * scaleFactor).toFixed(1)} mg</strong>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            {lang === 'ur' ? '7–10. اضافی موازنہ اور لاگت کے ٹولز' : '7–10. Comparison, Cost & Meal Calculators'}
          </h2>
          <p className="text-xs text-slate-600">
            {lang === 'ur'
              ? 'غذاؤں کا موازنہ، شہروں کی قیمتوں کا موازنہ، ترکیب کی لاگت اور مکمل ڈائٹ خلاصہ استعمال کریں۔'
              : 'Jump directly into food nutrition comparison, Pakistani city price comparison, recipe PKR estimator, and daily meal summary.'}
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={onNavigateCompare}
              className="px-4 py-2 rounded-lg bg-sky-700 text-white text-xs font-semibold"
            >
              7. {t(UI_TEXT.nav.compare, lang)}
            </button>
            <button
              type="button"
              onClick={onNavigatePrices}
              className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold"
            >
              8. {lang === 'ur' ? 'شہروں کی قیمت موازنہ' : 'City Price Comparison'}
            </button>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-[11px] text-amber-950 flex gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{t(UI_TEXT.disclaimer.text, lang)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
