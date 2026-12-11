/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import type {
  DoctorProfile,
  EducationArticle,
  FoodItem,
  Language,
  MarketPriceRecord,
  PakistaniCity,
  Recipe,
  UserAccount,
} from './types.ts';
import { UI_TEXT, t } from './i18n.ts';
import { VEGETABLES } from './data/vegetables.ts';
import { FRUITS } from './data/fruits.ts';
import { OTHER_FOODS } from './data/foodsOther.ts';
import { buildInitialPrices } from './data/prices.ts';
import { INITIAL_ARTICLES, INITIAL_DOCTORS, INITIAL_RECIPES } from './data/recipesAndDoctors.ts';
import { HomePage, type PageRoute } from './pages/HomePage.tsx';
import { FoodCenterPage } from './pages/FoodCenterPage.tsx';
import { FoodPricesPage } from './pages/FoodPricesPage.tsx';
import { MedicalPages } from './pages/MedicalPages.tsx';
import { RecipesAndPlannerPage } from './pages/RecipesAndPlannerPage.tsx';
import { AiAssistantPage } from './pages/AiAssistantPage.tsx';
import { PatientPortalPage } from './pages/PatientPortalPage.tsx';
import { AdminCmsPage } from './pages/AdminCmsPage.tsx';
import { InfoAndContactPages } from './pages/InfoAndContactPages.tsx';
import {
  ChevronDown,
  Globe,
  Menu,
  Mic,
  ShieldAlert,
  Stethoscope,
  User,
  X,
} from 'lucide-react';

const SEED_FOODS: FoodItem[] = [...VEGETABLES, ...FRUITS, ...OTHER_FOODS];

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [city, setCity] = useState<PakistaniCity>('Lahore');
  const [page, setPage] = useState<PageRoute>('home');
  const [previousFoodListPage, setPreviousFoodListPage] = useState<PageRoute>('vegetables');
  const [selectedFoodId, setSelectedFoodId] = useState<string>('spinach');
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string>('gastritis');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | undefined>(undefined);
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [exploreDropdownOpen, setExploreDropdownOpen] = useState(false);

  // Catalog state (instant seed + live sync from Express backend)
  const [foods, setFoods] = useState<FoodItem[]>(SEED_FOODS);
  const [prices, setPrices] = useState<MarketPriceRecord[]>(() => buildInitialPrices());
  const [recipes, setRecipes] = useState<Recipe[]>(INITIAL_RECIPES);
  const [doctors, setDoctors] = useState<DoctorProfile[]>(INITIAL_DOCTORS);
  const [articles, setArticles] = useState<EducationArticle[]>(INITIAL_ARTICLES);
  const [supportEmail, setSupportEmail] = useState<string>('care@doctorandpatient.pk');
  const [aiEnabled, setAiEnabled] = useState<boolean>(true);

  // Auth tokens strictly kept in React JS memory (never localStorage/sessionStorage)
  const [patientToken, setPatientToken] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const loadCatalog = useCallback(async () => {
    try {
      const res = await fetch('/api/catalog');
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.foods) && data.foods.length > 0) setFoods(data.foods);
      if (Array.isArray(data.prices) && data.prices.length > 0) setPrices(data.prices);
      if (Array.isArray(data.recipes) && data.recipes.length > 0) setRecipes(data.recipes);
      if (Array.isArray(data.doctors) && data.doctors.length > 0) setDoctors(data.doctors);
      if (Array.isArray(data.articles) && data.articles.length > 0) setArticles(data.articles);
      if (data.settings?.supportEmail) setSupportEmail(data.settings.supportEmail);
      if (typeof data.settings?.aiEnabled === 'boolean') setAiEnabled(data.settings.aiEnabled);
    } catch {
      // Keep bundled seed data active
    }
  }, []);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  useEffect(() => {
    document.documentElement.lang = lang === 'ur' ? 'ur' : 'en';
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  const navigate = (nextPage: PageRoute, id?: string) => {
    if (nextPage === 'vegetables' || nextPage === 'fruits' || nextPage === 'food-library') {
      setPreviousFoodListPage(nextPage);
    }
    if (nextPage === 'food-detail' && id) {
      setSelectedFoodId(id);
    } else if (nextPage === 'diseases' && id) {
      setSelectedDiseaseId(id);
    } else if (nextPage === 'recipes' && id) {
      setSelectedRecipeId(id);
    } else if (nextPage !== 'food-library') {
      setGlobalSearchQuery('');
    }
    setPage(nextPage);
    setMobileMenuOpen(false);
    setExploreDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGlobalSearch = (q: string) => {
    setGlobalSearchQuery(q);
    setPage('food-library');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookAppointment = async (payload: {
    doctorId: string;
    date: string;
    time: string;
    reason: string;
  }): Promise<boolean> => {
    if (!patientToken) return false;
    const res = await fetch('/api/patient/appointments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${patientToken}`,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return false;
    const data = await res.json();
    if (data.user) setCurrentUser(data.user);
    return true;
  };

  // Primary bar stays concise & single-line; full 16+ sections live in Explore All dropdown + Mobile Drawer
  const primaryNav: { route: PageRoute; label: string }[] = [
    { route: 'home', label: t(UI_TEXT.nav.home, lang) },
    { route: 'doctors', label: t(UI_TEXT.nav.doctors, lang) },
    { route: 'stomach', label: t(UI_TEXT.nav.stomach, lang) },
    { route: 'nutrition', label: t(UI_TEXT.nav.nutrition, lang) },
    { route: 'vegetables', label: t(UI_TEXT.nav.vegetables, lang) },
    { route: 'fruits', label: t(UI_TEXT.nav.fruits, lang) },
    { route: 'food-prices', label: t(UI_TEXT.nav.foodPrices, lang) },
    { route: 'ai-assistant', label: t(UI_TEXT.nav.aiAssistant, lang) },
  ];

  const allExploreRoutes: { route: PageRoute; label: string }[] = [
    { route: 'home', label: t(UI_TEXT.nav.home, lang) },
    { route: 'doctors', label: t(UI_TEXT.nav.doctors, lang) },
    { route: 'patients', label: t(UI_TEXT.nav.patients, lang) },
    { route: 'stomach', label: t(UI_TEXT.nav.stomach, lang) },
    { route: 'diseases', label: t(UI_TEXT.nav.diseases, lang) },
    { route: 'nutrition', label: t(UI_TEXT.nav.nutrition, lang) },
    { route: 'vegetables', label: t(UI_TEXT.nav.vegetables, lang) },
    { route: 'fruits', label: t(UI_TEXT.nav.fruits, lang) },
    { route: 'food-library', label: t(UI_TEXT.nav.foodLibrary, lang) },
    { route: 'food-prices', label: t(UI_TEXT.nav.foodPrices, lang) },
    { route: 'recipes', label: t(UI_TEXT.nav.recipes, lang) },
    { route: 'diet-planner', label: t(UI_TEXT.nav.dietPlanner, lang) },
    { route: 'ai-assistant', label: t(UI_TEXT.nav.aiAssistant, lang) },
    { route: 'tools', label: t(UI_TEXT.nav.tools, lang) },
    { route: 'compare', label: t(UI_TEXT.nav.compare, lang) },
    { route: 'about', label: t(UI_TEXT.nav.about, lang) },
    { route: 'contact', label: t(UI_TEXT.nav.contact, lang) },
    { route: 'privacy', label: t(UI_TEXT.nav.privacy, lang) },
    { route: 'admin', label: t(UI_TEXT.nav.admin, lang) },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* STICKY 3-ZONE TOP HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left Zone: Brand */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 text-start shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-sky-700 text-white flex items-center justify-center shrink-0">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <span className="block text-sm sm:text-base font-bold text-slate-900 whitespace-nowrap">
                {t(UI_TEXT.brand, lang)}
              </span>
              <span className="hidden sm:block text-[10px] text-emerald-700 font-medium whitespace-nowrap">
                {lang === 'ur' ? 'صحت، غذائیت، بہتر زندگی' : 'Health · Nutrition · Better Life'}
              </span>
            </div>
          </button>

          {/* Center Zone: Concise single-line desktop nav + Explore All dropdown */}
          <nav className="hidden xl:flex items-center gap-1">
            {primaryNav.map((item) => {
              const active = page === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => navigate(item.route)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-sky-700 text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="relative">
              <button
                type="button"
                onClick={() => setExploreDropdownOpen((o) => !o)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                {t(UI_TEXT.nav.more, lang)}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {exploreDropdownOpen && (
                <div className="absolute end-0 mt-2 w-60 bg-white border border-slate-200 rounded-xl shadow-lg p-2 grid grid-cols-1 gap-0.5 z-50">
                  {allExploreRoutes.map((r) => (
                    <button
                      key={r.route}
                      type="button"
                      onClick={() => navigate(r.route)}
                      className={`text-start px-3 py-2 rounded-lg text-xs font-medium ${
                        page === r.route ? 'bg-sky-50 text-sky-800 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Zone: Language Switcher + Voice shortcut + Patient Portal + Mobile Hamburger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'en' ? 'ur' : 'en'))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-sky-700" />
              {lang === 'en' ? 'اردو' : 'English'}
            </button>

            <button
              type="button"
              onClick={() => navigate('ai-assistant')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold whitespace-nowrap shrink-0"
            >
              <Mic className="w-3.5 h-3.5" />
              {lang === 'ur' ? 'وائس AI' : 'Voice AI'}
            </button>

            <button
              type="button"
              onClick={() => navigate('patients')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold whitespace-nowrap shrink-0"
            >
              <User className="w-3.5 h-3.5" />
              {currentUser ? currentUser.name.split(' ')[0] : t(UI_TEXT.nav.login, lang)}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((m) => !m)}
              className="xl:hidden p-2 rounded-lg border border-slate-300 text-slate-700"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
            {allExploreRoutes.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => navigate(item.route)}
                className={`text-start px-3 py-2 rounded-lg text-xs font-medium ${
                  page === item.route ? 'bg-sky-700 text-white' : 'bg-slate-50 text-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* MAIN PAGE CONTENT */}
      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            lang={lang}
            onToggleLang={() => setLang((l) => (l === 'en' ? 'ur' : 'en'))}
            city={city}
            onChangeCity={setCity}
            foods={foods}
            prices={prices}
            recipes={recipes}
            doctors={doctors}
            articles={articles}
            supportEmail={supportEmail}
            onNavigate={navigate}
            onGlobalSearch={handleGlobalSearch}
          />
        )}

        {(page === 'vegetables' ||
          page === 'fruits' ||
          page === 'food-library' ||
          page === 'food-detail' ||
          page === 'compare') && (
          <FoodCenterPage
            mode={page}
            lang={lang}
            city={city}
            onChangeCity={setCity}
            foods={foods}
            prices={prices}
            selectedFoodId={selectedFoodId}
            initialSearch={globalSearchQuery}
            onSelectFood={(id) => {
              if (id === '__back__') {
                navigate(previousFoodListPage);
              } else {
                navigate('food-detail', id);
              }
            }}
            onNavigateCompare={() => navigate('compare')}
          />
        )}

        {page === 'food-prices' && (
          <FoodPricesPage
            lang={lang}
            city={city}
            onChangeCity={setCity}
            foods={foods}
            prices={prices}
            onSelectFood={(id) => navigate('food-detail', id)}
          />
        )}

        {(page === 'stomach' ||
          page === 'diseases' ||
          page === 'nutrition' ||
          page === 'doctors') && (
          <MedicalPages
            mode={page}
            lang={lang}
            selectedDiseaseId={selectedDiseaseId}
            onSelectDisease={(id) => setSelectedDiseaseId(id)}
            onSelectFood={(id) => navigate('food-detail', id)}
            doctors={doctors}
            patientToken={patientToken}
            currentUser={currentUser}
            onOpenPatientPortal={() => navigate('patients')}
            onBookAppointment={handleBookAppointment}
          />
        )}

        {(page === 'recipes' || page === 'diet-planner' || page === 'tools') && (
          <RecipesAndPlannerPage
            mode={page}
            lang={lang}
            city={city}
            onChangeCity={setCity}
            foods={foods}
            prices={prices}
            recipes={recipes}
            selectedRecipeId={selectedRecipeId}
            onNavigateCompare={() => navigate('compare')}
            onNavigatePrices={() => navigate('food-prices')}
          />
        )}

        {page === 'ai-assistant' && (
          <AiAssistantPage lang={lang} city={city} onChangeCity={setCity} />
        )}

        {page === 'patients' && (
          <PatientPortalPage
            lang={lang}
            token={patientToken}
            user={currentUser}
            recipes={recipes}
            articles={articles}
            onAuthSuccess={(tok, usr) => {
              setPatientToken(tok);
              setCurrentUser(usr);
            }}
            onUserUpdated={setCurrentUser}
            onLogout={() => {
              setPatientToken(null);
              setCurrentUser(null);
            }}
            onNavigateDoctors={() => navigate('doctors')}
            onNavigateRecipe={(id) => navigate('recipes', id)}
          />
        )}

        {page === 'admin' && (
          <AdminCmsPage
            lang={lang}
            adminToken={adminToken}
            foods={foods}
            prices={prices}
            recipes={recipes}
            doctors={doctors}
            articles={articles}
            supportEmail={supportEmail}
            aiEnabled={aiEnabled}
            onAdminToken={setAdminToken}
            onCatalogRefresh={loadCatalog}
          />
        )}

        {(page === 'about' || page === 'contact' || page === 'privacy') && (
          <InfoAndContactPages mode={page} lang={lang} supportEmail={supportEmail} />
        )}
      </main>

      {/* PROFESSIONAL HEALTHCARE FOOTER */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <p className="text-base font-bold text-white">{t(UI_TEXT.brand, lang)}</p>
              <p className="text-xs text-sky-300">{t(UI_TEXT.tagline, lang)}</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                {lang === 'ur'
                  ? 'مستند طبی تعلیم، فی 100 گرام غذائی حقائق، پاکستانی مارکیٹ قیمتیں اور دو لسانی وائس اسسٹنٹ۔'
                  : 'Educational healthcare guides, verified 100g nutrition data, Pakistani PKR prices, and bilingual voice guidance.'}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold text-white mb-3">
                {lang === 'ur' ? 'صحت اور ڈاکٹرز' : 'Medical & Care'}
              </p>
              <ul className="space-y-2 text-xs">
                <li><button type="button" onClick={() => navigate('doctors')} className="hover:text-white">{t(UI_TEXT.nav.doctors, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('patients')} className="hover:text-white">{t(UI_TEXT.nav.patients, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('stomach')} className="hover:text-white">{t(UI_TEXT.nav.stomach, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('diseases')} className="hover:text-white">{t(UI_TEXT.nav.diseases, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('ai-assistant')} className="hover:text-white">{t(UI_TEXT.nav.aiAssistant, lang)}</button></li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold text-white mb-3">
                {lang === 'ur' ? 'غذائیت اور قیمتیں' : 'Nutrition & Markets'}
              </p>
              <ul className="space-y-2 text-xs">
                <li><button type="button" onClick={() => navigate('nutrition')} className="hover:text-white">{t(UI_TEXT.nav.nutrition, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('vegetables')} className="hover:text-white">{t(UI_TEXT.nav.vegetables, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('fruits')} className="hover:text-white">{t(UI_TEXT.nav.fruits, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('food-prices')} className="hover:text-white">{t(UI_TEXT.nav.foodPrices, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('recipes')} className="hover:text-white">{t(UI_TEXT.nav.recipes, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('diet-planner')} className="hover:text-white">{t(UI_TEXT.nav.dietPlanner, lang)}</button></li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold text-white mb-3">
                {lang === 'ur' ? 'ٹولز اور انتظام' : 'Tools & Platform'}
              </p>
              <ul className="space-y-2 text-xs">
                <li><button type="button" onClick={() => navigate('tools')} className="hover:text-white">{t(UI_TEXT.nav.tools, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('compare')} className="hover:text-white">{t(UI_TEXT.nav.compare, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('about')} className="hover:text-white">{t(UI_TEXT.nav.about, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('contact')} className="hover:text-white">{t(UI_TEXT.nav.contact, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('privacy')} className="hover:text-white">{t(UI_TEXT.nav.privacy, lang)}</button></li>
                <li><button type="button" onClick={() => navigate('admin')} className="hover:text-white">{t(UI_TEXT.nav.admin, lang)}</button></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-6 flex flex-col gap-3 text-xs text-slate-400">
            <div className="flex items-start gap-2 text-amber-300">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <p>{t(UI_TEXT.disclaimer.text, lang)} {t(UI_TEXT.disclaimer.emergency, lang)}</p>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <span>© 2026 DOCTOR & PATIENT · {supportEmail}</span>
              <span>{lang === 'ur' ? 'غذائی ماخذ: USDA FoodData Central' : 'Nutrition Source: USDA FoodData Central'}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
