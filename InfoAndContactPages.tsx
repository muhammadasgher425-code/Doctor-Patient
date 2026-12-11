import React, { useState } from 'react';
import type { Language } from '../types.ts';
import { UI_TEXT, t } from '../i18n.ts';
import { Mail, ShieldAlert, Send } from 'lucide-react';

interface InfoPagesProps {
  mode: 'about' | 'contact' | 'privacy';
  lang: Language;
  supportEmail: string;
}

export const InfoAndContactPages: React.FC<InfoPagesProps> = ({
  mode,
  lang,
  supportEmail,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('');
    setBusy(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setStatus(
        lang === 'ur'
          ? 'آپ کا پیغام موصول ہو گیا ہے، شکریہ۔'
          : 'Your message has been sent to the DOCTOR & PATIENT support desk.'
      );
    } catch (err: unknown) {
      setStatus(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setBusy(false);
    }
  };

  if (mode === 'about') {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="lg:col-span-5">
            <img
              src="/src/assets/images/hero_doctor_nutrition_1796912000687.jpg"
              alt="Medical team reviewing patient nutrition chart with fresh vegetables"
              referrerPolicy="no-referrer"
              className="w-full h-64 object-cover rounded-xl border border-slate-200"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <h1 className="text-3xl font-bold text-slate-900">
              {t(UI_TEXT.nav.about, lang)} — {t(UI_TEXT.brand, lang)}
            </h1>
            <p className="text-base font-medium text-sky-800">{t(UI_TEXT.tagline, lang)}</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {lang === 'ur'
                ? 'ڈاکٹر اینڈ پیشنٹ کا مشن عام شہریوں اور مریضوں کو اردو اور انگریزی دونوں زبانوں میں مستند طبی آگاہی، معدے کی صحت کی رہنمائی، فی 100 گرام سائنسی غذائی چارٹ، پاکستانی شہروں کی PKR قیمتیں اور ذہین دو لسانی وائس اسسٹنٹ فراہم کرنا ہے۔'
                : 'DOCTOR & PATIENT bridges clinical healthcare education and practical daily nutrition. Our platform pairs clear digestive disease education with standardized USDA 100g nutrition tables, Pakistani city market prices in PKR, balanced recipes, and a bilingual Urdu & English Voice Assistant.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'privacy') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <h1 className="text-3xl font-bold text-slate-900">{t(UI_TEXT.nav.privacy, lang)}</h1>
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-2 text-sm text-amber-950">
          <div className="flex items-center gap-2 font-bold">
            <ShieldAlert className="w-5 h-5" />
            {t(UI_TEXT.disclaimer.title, lang)}
          </div>
          <p>{t(UI_TEXT.disclaimer.text, lang)}</p>
          <p className="font-semibold">{t(UI_TEXT.disclaimer.emergency, lang)}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900">
            {lang === 'ur' ? 'رازداری اور ڈیٹا کا تحفظ' : 'Privacy, Microphone Audio & Data Integrity'}
          </h2>
          <p>
            {lang === 'ur'
              ? 'وائس اسسٹنٹ کے لیے مائیکروفون آڈیو صرف آپ کے سوال کو تحریر اور زبان شناخت کرنے کے لیے پروسیس ہوتی ہے اور مستقل محفوظ نہیں کی جاتی۔ مریضوں کے پاس ورڈز محفوظ سکرپٹ ہیشنگ کے ساتھ رکھے جاتے ہیں۔'
              : 'Voice audio captured by the assistant is transmitted strictly for real-time bilingual transcription and answer synthesis and is not stored permanently. Patient passwords are salted and hashed server-side using scrypt.'}
          </p>
          <p>
            {lang === 'ur'
              ? 'غذائی اعدادوشمار USDA FoodData Central کے معیاری 100 گرام پیمانے پر مبنی ہیں اور پاکستانی مارکیٹ کی قیمتیں شہر اور آخری اپڈیٹ کی تاریخ کے ساتھ الگ رکھی جاتی ہیں۔'
              : 'Nutrition records follow USDA FoodData Central per-100g edible portion standards, kept separate from city-specific Pakistani Rupee (PKR) market price records with explicit Last Updated dates and sources.'}
          </p>
        </div>
      </div>
    );
  }

  // CONTACT PAGE
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{t(UI_TEXT.nav.contact, lang)}</h1>
        <p className="text-sm text-slate-600 mt-1 flex items-center gap-2">
          <Mail className="w-4 h-4 text-sky-700" />
          <span>{supportEmail}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-slate-600 mb-1">{lang === 'ur' ? 'نام' : 'Your Name'}</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">{lang === 'ur' ? 'ای میل' : 'Email'}</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">{lang === 'ur' ? 'موضوع' : 'Subject'}</label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">{lang === 'ur' ? 'پیغام' : 'Message'}</label>
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold disabled:opacity-60"
        >
          <Send className="w-4 h-4" />
          {busy ? '...' : lang === 'ur' ? 'پیغام بھیجیں' : 'Send Message'}
        </button>
        {status && <p className="text-sm text-emerald-700 font-medium">{status}</p>}
      </form>
    </div>
  );
};
