import React, { useState } from 'react';
import type {
  DoctorProfile,
  EducationArticle,
  FoodItem,
  Language,
  MarketPriceRecord,
  PakistaniCity,
  Recipe,
} from '../types.ts';
import { UI_TEXT, t } from '../i18n.ts';
import { STOMACH_DISEASES } from '../data/diseases.ts';
import { PAKISTANI_CITIES } from '../data/prices.ts';
import { FoodVisual } from '../components/FoodVisual.tsx';
import { PrepStepsGuide } from '../components/PrepStepsGuide.tsx';
import {
  Stethoscope,
  Apple,
  Leaf,
  Coins,
  Mic,
  Calculator,
  BookOpen,
  CalendarCheck,
  ShieldAlert,
  ArrowRight,
  ChevronDown,
  Search,
} from 'lucide-react';

export type PageRoute =
  | 'home'
  | 'doctors'
  | 'patients'
  | 'stomach'
  | 'diseases'
  | 'nutrition'
  | 'vegetables'
  | 'fruits'
  | 'food-library'
  | 'food-detail'
  | 'food-prices'
  | 'recipes'
  | 'diet-planner'
  | 'ai-assistant'
  | 'tools'
  | 'compare'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'admin';

interface HomePageProps {
  lang: Language;
  onToggleLang: () => void;
  city: PakistaniCity;
  onChangeCity: (c: PakistaniCity) => void;
  foods: FoodItem[];
  prices: MarketPriceRecord[];
  recipes: Recipe[];
  doctors: DoctorProfile[];
  articles: EducationArticle[];
  supportEmail: string;
  onNavigate: (page: PageRoute, id?: string) => void;
  onGlobalSearch: (q: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  onToggleLang,
  city,
  onChangeCity,
  foods,
  prices,
  recipes,
  doctors,
  articles,
  supportEmail,
  onNavigate,
  onGlobalSearch,
}) => {
  const [searchText, setSearchText] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const vegs = foods.filter((f) => f.kind === 'vegetable').slice(0, 6);
  const fruits = foods.filter((f) => f.kind === 'fruit').slice(0, 6);
  const staples = foods
    .filter((f) => ['protein', 'dairy', 'grain', 'nuts_seeds'].includes(f.kind))
    .slice(0, 4);

  const featuredPriceIds = ['potato', 'tomato', 'onion', 'carrot', 'spinach', 'apple', 'banana', 'milk'];
  const cityPrices = featuredPriceIds
    .map((fid) => {
      const food = foods.find((f) => f.id === fid);
      const price = prices.find((p) => p.foodId === fid && p.city === city);
      return food ? { food, price } : null;
    })
    .filter(Boolean) as { food: FoodItem; price?: MarketPriceRecord }[];

  const homeFaqs = [
    {
      q: {
        en: 'Are nutrition facts standardized per 100 grams?',
        ur: 'کیا غذائی حقائق فی 100 گرام کے معیاری پیمانے پر مبنی ہیں؟',
      },
      a: {
        en: 'Yes. Every vegetable, fruit, and food item displays verified USDA FoodData Central nutrients per 100 g edible portion, clearly stating raw or cooked state and marking missing nutrients as Not Available.',
        ur: 'جی ہاں، ہر سبزی، پھل اور خوراک کی غذائی مقدار فی 100 گرام کھانے کے قابل حصے کے مطابق USDA ڈیٹا بیس سے دی گئی ہے اور کچی یا پکی حالت واضح طور پر لکھی گئی ہے۔',
      },
    },
    {
      q: {
        en: 'How does the bilingual Urdu & English AI Voice Assistant work?',
        ur: 'اردو اور انگریزی AI وائس اسسٹنٹ کیسے کام کرتا ہے؟',
      },
      a: {
        en: 'Click the microphone button and ask your question naturally in Urdu or English. When you stop speaking, it submits automatically, answers in the same language using verified database facts, speaks aloud, and automatically resumes listening after finishing.',
        ur: 'مائیک بٹن دبا کر اردو یا انگریزی میں سوال پوچھیں۔ بولنا ختم ہوتے ہی سوال خودکار طریقے سے جمع ہو گا، اسی زبان میں آواز کے ساتھ جواب ملے گا اور جواب مکمل ہونے کے بعد مائیک اگلے سوال کے لیے خود آن ہو جائے گا۔',
      },
    },
    {
      q: {
        en: 'Does DOCTOR & PATIENT replace a real doctor visit?',
        ur: 'کیا ڈاکٹر اینڈ پیشنٹ اصل ڈاکٹر کے معائنے کا متبادل ہے؟',
      },
      a: {
        en: 'No. All health, disease, and nutrition materials are strictly educational. Always consult a qualified physician for personal symptoms, diagnosis, or prescriptions.',
        ur: 'نہیں، تمام طبی اور غذائی معلومات صرف تعلیمی آگاہی کے لیے ہیں۔ تشخیص اور علاج کے لیے ہمیشہ مستند ڈاکٹر سے رجوع کریں۔',
      },
    },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchText.trim()) return;
    onGlobalSearch(searchText.trim());
  };

  return (
    <div className="space-y-16 pb-16">
      {/* HERO SECTION INSPIRED BY REFERENCE IMAGE */}
      <section className="bg-gradient-to-b from-sky-50/90 via-white to-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
          {/* Mandatory Top Urdu-English Switcher + Quick Search Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80">
            <button
              type="button"
              onClick={onToggleLang}
              className="px-4 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              {t(UI_TEXT.langToggleBtn, lang)}
            </button>

            <form onSubmit={handleSearchSubmit} className="flex-1 max-w-xl flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder={t(UI_TEXT.cta.searchPlaceholder, lang)}
                  className="w-full ps-10 pe-4 py-2.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium whitespace-nowrap shrink-0"
              >
                {lang === 'ur' ? 'تلاش کریں' : 'Search'}
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-emerald-700 tracking-wide mb-2">
                {lang === 'ur'
                  ? 'صحت · غذائیت · پاکستانی مارکیٹ قیمتیں · دو لسانی AI اسسٹنٹ'
                  : 'Healthcare Education · Verified 100g Nutrition · PKR Market Prices · Bilingual AI'}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight text-balance">
                {t(UI_TEXT.brand, lang)}
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-sky-800 mt-2 text-balance">
                {t(UI_TEXT.tagline, lang)}
              </p>
              <p className="text-base text-slate-600 mt-4 leading-relaxed max-w-2xl">
                {t(UI_TEXT.heroSub, lang)}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('ai-assistant')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Mic className="w-4 h-4" />
                  {t(UI_TEXT.cta.talkToAi, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('stomach')}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <Stethoscope className="w-4 h-4 text-sky-700" />
                  {t(UI_TEXT.cta.exploreHealthcare, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('nutrition')}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4 text-emerald-700" />
                  {t(UI_TEXT.cta.exploreNutrition, lang)}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5 text-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('vegetables')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-medium whitespace-nowrap"
                >
                  <Leaf className="w-4 h-4" />
                  {t(UI_TEXT.cta.discoverVegetables, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('fruits')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 font-medium whitespace-nowrap"
                >
                  <Apple className="w-4 h-4" />
                  {t(UI_TEXT.cta.discoverFruits, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('food-prices')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 font-medium whitespace-nowrap"
                >
                  <Coins className="w-4 h-4" />
                  {t(UI_TEXT.cta.checkPrices, lang)}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] lg:min-h-[400px] rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                <img
                  src="/src/assets/images/hero_doctor_nutrition_1796912000687.jpg"
                  alt={
                    lang === 'ur'
                      ? 'سفید کوٹ اور سٹیتھواسکوپ پہنے ڈاکٹر حضرات تازہ سبزیوں اور پھلوں کے ساتھ مریض کے غذائی چارٹ کا جائزہ لیتے ہوئے'
                      : 'Medical doctors in white coats with stethoscopes reviewing patient nutrition clipboard with fresh vegetables and fruits'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-column summary strip below hero */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">
                {lang === 'ur' ? 'غذائی ڈیٹا بیس' : 'Verified Nutrition Items'}
              </p>
              <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                {foods.length}+
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                {lang === 'ur' ? 'فی 100 گرام مکمل 39 اجزاء' : '39 nutrients per 100 g'}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">
                {lang === 'ur' ? 'پاکستانی شہر (PKR)' : 'Pakistani Cities Tracked'}
              </p>
              <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                10
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                {lang === 'ur' ? 'لاہور، کراچی، اسلام آباد و دیگر' : 'Lahore, Karachi, Islamabad & more'}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">
                {lang === 'ur' ? 'معدے و غذائیت کے اسباق' : 'Medical & Nutrient Guides'}
              </p>
              <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                40
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                {lang === 'ur' ? '12 بیماریاں + 28 وٹامنز و منرلز' : '12 GI conditions + 28 nutrients'}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">
                {lang === 'ur' ? 'دو لسانی وائس اسسٹنٹ' : 'Bilingual Voice AI'}
              </p>
              <p className="text-2xl font-bold text-sky-700 mt-1">
                {lang === 'ur' ? 'اردو / English' : 'Urdu & English'}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                {lang === 'ur' ? 'خودکار سوال و آواز جواب' : 'Auto-submit & echo-safe speech'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 1. ABOUT & 2. FIND A DOCTOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 bg-white">
            <img
              src="/src/assets/images/doctor_consultation_portrait_1796912002312.jpg"
              alt="Doctor and clinical nutritionist consulting with a patient"
              referrerPolicy="no-referrer"
              className="w-full h-full min-h-[260px] object-cover"
            />
          </div>
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {lang === 'ur'
                  ? 'ڈاکٹر اینڈ پیشنٹ: طبی آگاہی اور غذائی رہنمائی ایک جگہ'
                  : 'Bridging Clinical Care & Everyday Kitchen Nutrition'}
              </h2>
              <p className="text-slate-600 mt-3 leading-relaxed">
                {lang === 'ur'
                  ? 'ہمارا پلیٹ فارم مستند ڈاکٹروں، معدے کی بیماریوں کی تعلیمی رہنمائی، USDA غذائی چارٹس، پاکستانی منڈیوں کی قیمتوں اور اردو انگریزی AI وائس اسسٹنٹ کو یکجا کرتا ہے۔'
                  : 'Explore verified gastroenterology and clinical nutrition education alongside standardized per-100g nutrient tables, Pakistani city PKR prices, and specialist consultations.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                {doctors.slice(0, 3).map((doc) => (
                  <div key={doc.id} className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
                    <p className="text-xs text-sky-700 font-medium">
                      {lang === 'ur' ? doc.categoryUr : doc.category}
                    </p>
                    <h3 className="text-sm font-semibold text-slate-900 mt-1">
                      {t(doc.name, lang)}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{doc.qualification}</p>
                    <p className="text-xs font-mono tabular-nums text-slate-700 mt-2">
                      PKR {doc.consultationFeePkr} · {doc.city}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('doctors')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium"
              >
                <CalendarCheck className="w-4 h-4" />
                {lang === 'ur' ? 'تمام ڈاکٹرز دیکھیں اور وقت لیں' : 'Browse Doctors & Book Appointment'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('patients')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-medium"
              >
                {t(UI_TEXT.nav.patients, lang)}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STOMACH HEALTH & 4. COMMON DISEASES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-sky-50/40">
                <img
                  src="/src/assets/images/stomach_digestive_anatomy_1796912000641.jpg"
                  alt="Human digestive system and stomach anatomy"
                  referrerPolicy="no-referrer"
                  className="w-full h-64 sm:h-72 object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-slate-900">
                {lang === 'ur'
                  ? 'معدے کی صحت اور نظامِ ہاضمہ کی 12 بیماریاں'
                  : 'Stomach Health & Digestive Education Center'}
              </h2>
              <p className="text-slate-600 mt-2">
                {lang === 'ur'
                  ? 'گیسٹرائٹس، السر، تیزابیت، ریفلوکس، ایچ پائلوری اور گیسٹرو کی علامات، وجوہات، غذائی احتیاط اور ہنگامی علامات کے بارے میں سادہ اردو اور انگریزی میں آگاہی۔'
                  : 'Clear educational guides covering symptoms, risk factors, diagnostic tests, trigger foods, soothing meal considerations, and emergency red flags.'}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-5">
                {STOMACH_DISEASES.slice(0, 6).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => onNavigate('diseases', d.id)}
                    className="text-start px-3.5 py-2.5 rounded-lg border border-slate-200 hover:border-sky-400 hover:bg-sky-50/50 transition-colors"
                  >
                    <span className="text-xs font-semibold text-slate-900 block truncate">
                      {t(d.name, lang)}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('stomach')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800"
                >
                  {lang === 'ur'
                    ? 'تمام 12 معدے کی بیماریاں اور ہاضمے کی غذائیں دیکھیں'
                    : 'Explore All 12 Digestive Diseases & Gut-Friendly Foods'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. COMPLETE NUTRITION & 6. VEGETABLES & 7. FRUITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Vegetables Showcase */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {lang === 'ur'
                  ? 'سبزیوں کی مکمل لائبریری اور غذائی مقدار'
                  : 'Vegetable Library & Complete 100g Nutrition Facts'}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {lang === 'ur'
                  ? '30 سبزیوں کے مکمل غذائی چارٹس، وٹامنز، منرلز اور پاکستانی مارکیٹ قیمتیں۔'
                  : '30 vegetables with 39 verified USDA nutrients per 100g, preparation guides, and PKR city prices.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('vegetables')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap"
            >
              {lang === 'ur' ? 'تمام 30 سبزیاں دیکھیں' : 'View All 30 Vegetables'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-4 rounded-xl overflow-hidden border border-slate-200 bg-white">
              <img
                src="/src/assets/images/fresh_vegetables_market_1796912001099.jpg"
                alt="Fresh Pakistani market vegetables including tomatoes, potatoes, onions, carrots, spinach, okra, and bitter gourd"
                referrerPolicy="no-referrer"
                className="w-full h-full min-h-[220px] object-cover"
              />
            </div>
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {vegs.map((v) => {
                const p = prices.find((pr) => pr.foodId === v.id && pr.city === city);
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => onNavigate('food-detail', v.id)}
                    className="text-start bg-white border border-slate-200 hover:border-emerald-400 rounded-xl p-3.5 transition-colors flex flex-col justify-between"
                  >
                    <FoodVisual
                      shape={v.svgShape}
                      accentColor={v.accentColor}
                      title={t(v.name, lang)}
                      imageUrl={v.imageUrl}
                      className="w-full h-24 mb-2.5"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{t(v.name, lang)}</p>
                      <p className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                        {v.nutrition.caloriesKcal} kcal · {v.nutrition.dietaryFiberG}g fiber
                      </p>
                      <p className="text-xs font-mono tabular-nums text-emerald-700 font-medium mt-1">
                        {p?.available ? `PKR ${p.pricePerKgPkr}/kg` : t(UI_TEXT.priceLabels.unavailable, lang)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Fruits Showcase */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {lang === 'ur'
                  ? 'پھلوں کی لائبریری اور غذائی حقائق'
                  : 'Fruit Library & Digestive Nutrition Guide'}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {lang === 'ur'
                  ? '20 تازہ پھلوں کی مکمل غذائی تفصیل، ہاضمے کے فوائد اور مارکیٹ ریٹ۔'
                  : '20 essential fruits with vitamins, natural sugars, fiber, digestive tolerance notes, and PKR prices.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('fruits')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap"
            >
              {lang === 'ur' ? 'تمام 20 پھل دیکھیں' : 'View All 20 Fruits'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-4 rounded-xl overflow-hidden border border-slate-200 bg-white">
              <img
                src="/src/assets/images/fresh_fruits_assortment_1796912001669.jpg"
                alt="Fresh fruits including apples, mangoes, pomegranate, oranges, bananas, kiwi, strawberries, dates, and watermelon"
                referrerPolicy="no-referrer"
                className="w-full h-full min-h-[220px] object-cover"
              />
            </div>
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {fruits.map((f) => {
                const p = prices.find((pr) => pr.foodId === f.id && pr.city === city);
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onNavigate('food-detail', f.id)}
                    className="text-start bg-white border border-slate-200 hover:border-sky-400 rounded-xl p-3.5 transition-colors flex flex-col justify-between"
                  >
                    <FoodVisual
                      shape={f.svgShape}
                      accentColor={f.accentColor}
                      title={t(f.name, lang)}
                      imageUrl={f.imageUrl}
                      className="w-full h-24 mb-2.5"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{t(f.name, lang)}</p>
                      <p className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                        {f.nutrition.caloriesKcal} kcal · Vit C {f.nutrition.vitCMg} mg
                      </p>
                      <p className="text-xs font-mono tabular-nums text-sky-700 font-medium mt-1">
                        {p?.available ? `PKR ${p.pricePerKgPkr}/kg` : t(UI_TEXT.priceLabels.unavailable, lang)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 8. Food Nutrition Library Strip */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {lang === 'ur'
                  ? 'پروٹین، ڈیری، اناج اور خشک میوہ جات'
                  : 'Proteins, Dairy, Whole Grains & Nuts/Seeds'}
              </h2>
              <p className="text-sm text-slate-600">
                {lang === 'ur'
                  ? 'انڈے، مرغی، مچھلی، دالیں، دودھ، دہی، اوٹس، بادام اور بیجوں کا مکمل غذائی ڈیٹا۔'
                  : 'Complete 100g nutrition profiles across animal & plant proteins, dairy, cereals, and seeds.'}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => onNavigate('compare')}
                className="px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-sm font-medium text-slate-800 whitespace-nowrap"
              >
                {t(UI_TEXT.nav.compare, lang)}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('food-library')}
                className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium whitespace-nowrap"
              >
                {t(UI_TEXT.nav.foodLibrary, lang)}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {staples.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('food-detail', item.id)}
                className="text-start border border-slate-200 hover:border-sky-400 rounded-xl p-4 bg-slate-50/50 transition-colors"
              >
                <p className="text-xs text-slate-500">
                  {lang === 'ur' ? item.categoryUr : item.category}
                </p>
                <h3 className="text-sm font-semibold text-slate-900 mt-1">{t(item.name, lang)}</h3>
                <p className="text-xs font-mono tabular-nums text-slate-700 mt-2">
                  {item.nutrition.caloriesKcal} kcal · {item.nutrition.proteinG}g protein ·{' '}
                  {item.nutrition.dietaryFiberG}g fiber
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TODAY'S FOOD PRICES IN PAKISTAN */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {t(UI_TEXT.priceLabels.title, lang)}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {lang === 'ur'
                  ? 'منتخب پاکستانی شہر کی تصدیق شدہ قیمتیں (فی کلو، فی 500 گرام اور آخری اپڈیٹ کی تاریخ کے ساتھ)۔'
                  : 'Verified market committee & admin-updated prices in Pakistani Rupees (PKR) with clear update dates.'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={city}
                onChange={(e) => onChangeCity(e.target.value as PakistaniCity)}
                aria-label="Select Pakistani City"
                className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-900"
              >
                {PAKISTANI_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => onNavigate('food-prices')}
                className="px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-medium whitespace-nowrap"
              >
                {lang === 'ur' ? 'مکمل پرائس بورڈ' : 'Full Price Dashboard'}
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 text-xs">
                  <th className="py-2.5 text-start font-semibold">{lang === 'ur' ? 'خوراک' : 'Item'}</th>
                  <th className="py-2.5 text-end font-semibold">{t(UI_TEXT.priceLabels.perKg, lang)}</th>
                  <th className="py-2.5 text-end font-semibold">{t(UI_TEXT.priceLabels.per500g, lang)}</th>
                  <th className="py-2.5 text-start ps-4 font-semibold">{t(UI_TEXT.priceLabels.market, lang)}</th>
                  <th className="py-2.5 text-end font-semibold">{t(UI_TEXT.priceLabels.lastUpdated, lang)}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cityPrices.map(({ food, price }) => (
                  <tr key={food.id} className="hover:bg-slate-50">
                    <td className="py-2.5 font-medium text-slate-900">
                      <button
                        type="button"
                        onClick={() => onNavigate('food-detail', food.id)}
                        className="hover:text-sky-700 underline-offset-2 hover:underline"
                      >
                        {t(food.name, lang)}
                      </button>
                    </td>
                    <td className="py-2.5 text-end font-mono tabular-nums font-semibold text-slate-900">
                      {price?.available ? `PKR ${price.pricePerKgPkr}` : t(UI_TEXT.priceLabels.unavailable, lang)}
                    </td>
                    <td className="py-2.5 text-end font-mono tabular-nums text-slate-700">
                      {price?.available ? `PKR ${price.pricePer500gPkr}` : '—'}
                    </td>
                    <td className="py-2.5 ps-4 text-xs text-slate-600">{price?.marketName ?? '—'}</td>
                    <td className="py-2.5 text-end font-mono text-xs text-slate-500">
                      {price?.lastUpdated ?? '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 10. HEALTHY RECIPES & 11. PREPARATION PROCESSES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <img
                src="/src/assets/images/healthy_pakistani_meal_1796912001352.jpg"
                alt="Healthy balanced Pakistani meal bowl with grilled chicken, brown rice, spinach, lentils, salad, and yogurt"
                referrerPolicy="no-referrer"
                className="w-full h-64 sm:h-72 object-cover rounded-xl border border-slate-200"
              />
            </div>
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-slate-900">
                {lang === 'ur'
                  ? 'صحت مند پکوان، غذائی حساب کتاب اور ڈائٹ پلانر'
                  : 'Healthy Recipes, PKR Meal Cost & Diet Planner'}
              </h2>
              <p className="text-slate-600 mt-2">
                {lang === 'ur'
                  ? 'ہر ترکیب میں اجزاء کی مقدار، کیلوریز، پروٹین، فائبر اور آپ کے شہر کی تصدیق شدہ قیمتوں کے مطابق تخمینی لاگت شامل ہے۔'
                  : 'Every recipe calculates nutritional totals from ingredient quantities and estimates cost using verified local PKR market prices.'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                {recipes.slice(0, 4).map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onNavigate('recipes', r.id)}
                    className="text-start border border-slate-200 hover:border-emerald-400 rounded-xl p-3.5 bg-slate-50/70"
                  >
                    <p className="text-sm font-semibold text-slate-900">{t(r.name, lang)}</p>
                    <p className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
                      {r.prepMinutes + r.cookMinutes} min · {r.servings}{' '}
                      {lang === 'ur' ? 'افراد' : 'servings'}
                    </p>
                  </button>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('recipes')}
                  className="px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium"
                >
                  {t(UI_TEXT.nav.recipes, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('diet-planner')}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-medium"
                >
                  {t(UI_TEXT.nav.dietPlanner, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tools')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-medium"
                >
                  <Calculator className="w-4 h-4 text-sky-700" />
                  {t(UI_TEXT.nav.tools, lang)}
                </button>
              </div>
            </div>
          </div>
        </div>

        <PrepStepsGuide lang={lang} />
      </section>

      {/* 13 & 14. AI VOICE ASSISTANT SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-sky-300 tracking-wide">
              {lang === 'ur' ? 'اردو ↔ انگریزی خودکار وائس اسسٹنٹ' : 'Automatic Bilingual Voice Assistant'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2">
              {t(UI_TEXT.voice.title, lang)}
            </h2>
            <p className="text-slate-300 mt-3 leading-relaxed">
              {t(UI_TEXT.voice.subtitle, lang)}
            </p>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-200">
              <li>• {lang === 'ur' ? 'اردو سوال = اردو آواز میں جواب' : 'Urdu Question = Spoken Urdu Answer'}</li>
              <li>• {lang === 'ur' ? 'انگریزی سوال = انگریزی آواز میں جواب' : 'English Question = Spoken English Answer'}</li>
              <li>• {lang === 'ur' ? 'جواب کے دوران مائیکروفون مکمل بند' : 'Echo-safe mic pause during AI speech'}</li>
              <li>• {lang === 'ur' ? 'تصدیق شدہ غذائی و قیمت ریکارڈز' : 'Grounded in verified 100g & PKR data'}</li>
            </ul>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('ai-assistant')}
            className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-base transition-colors shrink-0"
          >
            <Mic className="w-5 h-5" />
            {t(UI_TEXT.cta.talkToAi, lang)}
          </button>
        </div>
      </section>

      {/* 15, 16, 17. HEALTH TIPS, ARTICLES & FAQS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {lang === 'ur' ? 'مقبول غذائی اور صحت کے مضامین' : 'Popular Nutrition & Digestive Articles'}
          </h2>
          <div className="space-y-4">
            {articles.map((art) => (
              <div key={art.id} className="bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-xs text-slate-500">
                  {t(art.category, lang)} · {art.readMinutes} {lang === 'ur' ? 'منٹ مطالعہ' : 'min read'} ·{' '}
                  {art.publishedAt}
                </p>
                <h3 className="text-base font-semibold text-slate-900 mt-1">{t(art.title, lang)}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{t(art.body, lang)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {lang === 'ur' ? 'اکثر پوچھے جانے والے سوالات' : 'Frequently Asked Questions'}
          </h2>
          <div className="space-y-3">
            {homeFaqs.map((item, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-5 py-4 text-start flex items-center justify-between gap-3 font-medium text-slate-900 text-sm"
                >
                  <span>{t(item.q, lang)}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {t(item.a, lang)}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mt-4">
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-950 space-y-1.5 leading-relaxed">
                <p className="font-semibold">{t(UI_TEXT.disclaimer.title, lang)}</p>
                <p>{t(UI_TEXT.disclaimer.text, lang)}</p>
                <p className="text-slate-700">
                  {lang === 'ur' ? 'سپورٹ ای میل:' : 'Support:'} {supportEmail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
