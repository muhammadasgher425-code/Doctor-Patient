import React, { useState } from 'react';
import type {
  EducationArticle,
  Language,
  PakistaniCity,
  Recipe,
  UserAccount,
} from '../types.ts';
import { UI_TEXT, t } from '../i18n.ts';
import { PAKISTANI_CITIES } from '../data/prices.ts';
import {
  Bookmark,
  CalendarCheck,
  FileText,
  LogOut,
  Plus,
  UserCheck,
} from 'lucide-react';

interface PatientPortalPageProps {
  lang: Language;
  token: string | null;
  user: UserAccount | null;
  recipes: Recipe[];
  articles: EducationArticle[];
  onAuthSuccess: (token: string, user: UserAccount) => void;
  onUserUpdated: (user: UserAccount) => void;
  onLogout: () => void;
  onNavigateDoctors: () => void;
  onNavigateRecipe: (id: string) => void;
}

export const PatientPortalPage: React.FC<PatientPortalPageProps> = ({
  lang,
  token,
  user,
  recipes,
  articles,
  onAuthSuccess,
  onUserUpdated,
  onLogout,
  onNavigateDoctors,
  onNavigateRecipe,
}) => {
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState<PakistaniCity>('Lahore');
  const [age, setAge] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [allergies, setAllergies] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  // Profile & Records state
  const [editName, setEditName] = useState(user?.name || '');
  const [editCity, setEditCity] = useState<PakistaniCity>(user?.city || 'Lahore');
  const [editAllergies, setEditAllergies] = useState(user?.allergies || '');
  const [editHistory, setEditHistory] = useState(user?.medicalHistory || '');
  const [profileMsg, setProfileMsg] = useState('');

  const [recTitle, setRecTitle] = useState('');
  const [recType, setRecType] = useState<'Report' | 'Prescription' | 'History'>('Report');
  const [recDoctor, setRecDoctor] = useState('');
  const [recNotes, setRecNotes] = useState('');
  const [recMsg, setRecMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      onAuthSuccess(data.token, data.user);
      setEditName(data.user.name);
      setEditCity(data.user.city);
      setEditAllergies(data.user.allergies || '');
      setEditHistory(data.user.medicalHistory || '');
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          password,
          city,
          age: age ? Number(age) : undefined,
          bloodGroup,
          allergies,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');
      onAuthSuccess(data.token, data.user);
      setEditName(data.user.name);
      setEditCity(data.user.city);
      setEditAllergies(data.user.allergies || '');
      setEditHistory(data.user.medicalHistory || '');
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : 'Unable to register');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setProfileMsg('');
    const res = await fetch('/api/patient/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: editName,
        city: editCity,
        allergies: editAllergies,
        medicalHistory: editHistory,
      }),
    });
    const data = await res.json();
    if (res.ok && data.user) {
      onUserUpdated(data.user);
      setProfileMsg(lang === 'ur' ? 'پروفائل محفوظ ہو گیا۔' : 'Profile saved.');
    }
  };

  const handleAddRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setRecMsg('');
    const res = await fetch('/api/patient/records', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title: recTitle,
        type: recType,
        doctor: recDoctor,
        notes: recNotes,
      }),
    });
    const data = await res.json();
    if (res.ok && data.user) {
      onUserUpdated(data.user);
      setRecTitle('');
      setRecDoctor('');
      setRecNotes('');
      setRecMsg(lang === 'ur' ? 'طبی ریکارڈ شامل کر دیا گیا۔' : 'Medical record saved.');
    }
  };

  const handleToggleSave = async (kind: 'recipe' | 'article', itemId: string) => {
    if (!token) return;
    const res = await fetch('/api/patient/saves', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ kind, itemId }),
    });
    const data = await res.json();
    if (res.ok && data.user) onUserUpdated(data.user);
  };

  if (!token || !user) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {lang === 'ur' ? 'مریض پورٹل: لاگ ان یا رجسٹریشن' : 'Patient Portal — Sign In or Register'}
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              {lang === 'ur'
                ? 'اپنی اپائنٹمنٹس، لیب رپورٹس، نسخے، طبی تاریخ اور پسندیدہ پکوان محفوظ رکھیں۔'
                : 'Manage appointments, lab reports, prescriptions, allergies, medical history, and saved guides.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setAuthTab('login');
                setAuthError('');
              }}
              className={`py-2 rounded-lg text-sm font-semibold ${
                authTab === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {t(UI_TEXT.nav.login, lang)}
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab('register');
                setAuthError('');
              }}
              className={`py-2 rounded-lg text-sm font-semibold ${
                authTab === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {t(UI_TEXT.nav.register, lang)}
            </button>
          </div>

          {authTab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-600 mb-1">
                  {lang === 'ur' ? 'ای میل' : 'Email Address'}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">
                  {lang === 'ur' ? 'پاس ورڈ' : 'Password'}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              {authError && <p className="text-xs text-rose-700 font-medium">{authError}</p>}
              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold disabled:opacity-60"
              >
                {authBusy ? '...' : t(UI_TEXT.nav.login, lang)}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-600 mb-1">
                  {lang === 'ur' ? 'مکمل نام' : 'Full Name'}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-600 mb-1">
                    {lang === 'ur' ? 'ای میل' : 'Email'}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600 mb-1">
                    {lang === 'ur' ? 'پاس ورڈ (کم از کم 6 حروف)' : 'Password (min 6 chars)'}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-slate-600 mb-1">{lang === 'ur' ? 'شہر' : 'City'}</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value as PakistaniCity)}
                    className="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  >
                    {PAKISTANI_CITIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-600 mb-1">{lang === 'ur' ? 'عمر' : 'Age'}</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600 mb-1">
                    {lang === 'ur' ? 'بلڈ گروپ' : 'Blood Group'}
                  </label>
                  <input
                    type="text"
                    placeholder="O+"
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">
                  {lang === 'ur' ? 'الرجی (اختیاری)' : 'Known Allergies (Optional)'}
                </label>
                <input
                  type="text"
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              {authError && <p className="text-xs text-rose-700 font-medium">{authError}</p>}
              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold disabled:opacity-60"
              >
                {authBusy ? '...' : t(UI_TEXT.nav.register, lang)}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-800 flex items-center justify-center">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
            <p className="text-xs text-slate-500">
              {user.email} · {user.city} {user.bloodGroup ? `· ${user.bloodGroup}` : ''}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onNavigateDoctors}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-700 text-white text-xs font-semibold"
          >
            <CalendarCheck className="w-4 h-4" />
            {t(UI_TEXT.cta.bookAppointment, lang)}
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50"
          >
            <LogOut className="w-4 h-4" />
            {t(UI_TEXT.nav.logout, lang)}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile & Medical History */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            {lang === 'ur' ? 'مریض پروفائل اور طبی تاریخ' : 'Patient Profile & Medical History'}
          </h2>
          <form onSubmit={handleSaveProfile} className="space-y-3 text-sm">
            <div>
              <label className="block text-xs text-slate-500 mb-1">{lang === 'ur' ? 'نام' : 'Name'}</label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">{lang === 'ur' ? 'شہر' : 'City'}</label>
              <select
                value={editCity}
                onChange={(e) => setEditCity(e.target.value as PakistaniCity)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
              >
                {PAKISTANI_CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">
                {lang === 'ur' ? 'الرجی / حساسیت' : 'Allergies'}
              </label>
              <input
                type="text"
                value={editAllergies}
                onChange={(e) => setEditAllergies(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">
                {lang === 'ur' ? 'طبی تاریخ / علامات' : 'Medical History Notes'}
              </label>
              <textarea
                rows={3}
                value={editHistory}
                onChange={(e) => setEditHistory(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold"
            >
              {lang === 'ur' ? 'پروفائل محفوظ کریں' : 'Save Profile'}
            </button>
            {profileMsg && <p className="text-xs text-emerald-700 font-medium">{profileMsg}</p>}
          </form>
        </div>

        {/* Appointments & Records */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-lg font-bold text-slate-900">
              {lang === 'ur' ? 'اپائنٹمنٹس' : 'Booked & Previous Appointments'}
            </h2>
            {user.appointments.length === 0 ? (
              <p className="text-sm text-slate-500">
                {lang === 'ur' ? 'ابھی تک کوئی اپائنٹمنٹ بک نہیں ہے۔' : 'No appointments scheduled yet.'}
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {user.appointments.map((a) => (
                  <div key={a.id} className="py-3 flex flex-wrap justify-between gap-2 text-sm">
                    <div>
                      <p className="font-semibold text-slate-900">{a.doctorName}</p>
                      <p className="text-xs text-slate-500">{a.reason}</p>
                    </div>
                    <div className="text-end font-mono text-xs">
                      <p className="font-semibold text-slate-800">
                        {a.date} · {a.time}
                      </p>
                      <p className="text-emerald-700">{a.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-sky-700" />
              {lang === 'ur' ? 'طبی رپورٹس اور نسخے' : 'Medical Reports & Prescriptions'}
            </h2>

            <form onSubmit={handleAddRecord} className="grid grid-cols-1 sm:grid-cols-4 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <input
                type="text"
                required
                placeholder={lang === 'ur' ? 'رپورٹ کا عنوان' : 'Record title'}
                value={recTitle}
                onChange={(e) => setRecTitle(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:col-span-2"
              />
              <select
                value={recType}
                onChange={(e) => setRecType(e.target.value as 'Report' | 'Prescription' | 'History')}
                className="px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs"
              >
                <option value="Report">Report</option>
                <option value="Prescription">Prescription</option>
                <option value="History">History</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" />
                {lang === 'ur' ? 'شامل کریں' : 'Add'}
              </button>
              <input
                type="text"
                placeholder={lang === 'ur' ? 'ڈاکٹر / لیب کا نام' : 'Doctor / Lab'}
                value={recDoctor}
                onChange={(e) => setRecDoctor(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
              />
              <input
                type="text"
                placeholder={lang === 'ur' ? 'تفصیل یا نوٹس' : 'Notes'}
                value={recNotes}
                onChange={(e) => setRecNotes(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:col-span-3"
              />
            </form>
            {recMsg && <p className="text-xs text-emerald-700 font-medium">{recMsg}</p>}

            <div className="divide-y divide-slate-100">
              {user.records.map((r) => (
                <div key={r.id} className="py-3 text-sm">
                  <div className="flex justify-between gap-2">
                    <span className="font-semibold text-slate-900">
                      {r.title} · <span className="text-xs text-sky-700">{r.type}</span>
                    </span>
                    <span className="text-xs font-mono text-slate-500">{r.date}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {r.doctor} — {r.notes}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Saved Recipes & Articles */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-emerald-700" />
              {lang === 'ur' ? 'محفوظ کردہ پکوان اور مضامین' : 'Saved Recipes & Educational Articles'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-semibold text-slate-700 mb-2">{t(UI_TEXT.nav.recipes, lang)}</p>
                <div className="space-y-1.5">
                  {recipes.slice(0, 4).map((r) => {
                    const saved = user.savedRecipes.includes(r.id);
                    return (
                      <div key={r.id} className="flex items-center justify-between gap-2 border border-slate-200 rounded-lg p-2">
                        <button
                          type="button"
                          onClick={() => onNavigateRecipe(r.id)}
                          className="text-start font-medium text-slate-900 hover:text-sky-700"
                        >
                          {t(r.name, lang)}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleSave('recipe', r.id)}
                          className={`px-2 py-1 rounded font-semibold ${
                            saved ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {saved ? (lang === 'ur' ? 'محفوظ' : 'Saved') : lang === 'ur' ? 'محفوظ کریں' : 'Save'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div>
                <p className="font-semibold text-slate-700 mb-2">{lang === 'ur' ? 'مضامین' : 'Articles'}</p>
                <div className="space-y-1.5">
                  {articles.map((art) => {
                    const saved = user.savedArticles.includes(art.id);
                    return (
                      <div key={art.id} className="flex items-center justify-between gap-2 border border-slate-200 rounded-lg p-2">
                        <span className="font-medium text-slate-900 truncate">{t(art.title, lang)}</span>
                        <button
                          type="button"
                          onClick={() => handleToggleSave('article', art.id)}
                          className={`px-2 py-1 rounded font-semibold shrink-0 ${
                            saved ? 'bg-sky-700 text-white' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {saved ? (lang === 'ur' ? 'محفوظ' : 'Saved') : lang === 'ur' ? 'محفوظ کریں' : 'Save'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
