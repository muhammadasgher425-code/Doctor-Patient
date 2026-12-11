import React from 'react';
import { FOOD_PREP_STEPS } from '../data/recipesAndDoctors.ts';
import type { Language } from '../types.ts';
import { t } from '../i18n.ts';
import {
  CheckCircle2,
  Droplets,
  Sparkles,
  Scissors,
  Flame,
  Utensils,
  Refrigerator,
  ShieldCheck,
} from 'lucide-react';

function stepIcon(key: string) {
  switch (key) {
    case 'select':
      return <CheckCircle2 className="w-5 h-5 text-emerald-700" />;
    case 'wash':
      return <Droplets className="w-5 h-5 text-sky-600" />;
    case 'clean':
      return <ShieldCheck className="w-5 h-5 text-emerald-700" />;
    case 'peel':
      return <Sparkles className="w-5 h-5 text-amber-600" />;
    case 'cut':
      return <Scissors className="w-5 h-5 text-slate-700" />;
    case 'cook':
      return <Flame className="w-5 h-5 text-orange-600" />;
    case 'serve':
      return <Utensils className="w-5 h-5 text-sky-700" />;
    default:
      return <Refrigerator className="w-5 h-5 text-slate-700" />;
  }
}

export const PrepStepsGuide: React.FC<{
  lang: Language;
  customCooking?: string;
  customStorage?: string;
}> = ({ lang, customCooking, customStorage }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="mb-5">
        <h3 className="text-lg font-semibold text-slate-900">
          {lang === 'ur'
            ? 'خوراک کی تیاری کے 8 محفوظ مراحل'
            : '8-Step Visual Food Preparation & Safety Guide'}
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          {lang === 'ur'
            ? 'منتخب کرنے، صاف بہتے پانی سے دھونے، کاٹنے، پکانے اور محفوظ کرنے کا معیاری طریقہ۔'
            : 'Standard hygiene workflow from fresh selection and clean running-water washing to balanced serving and refrigeration.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FOOD_PREP_STEPS.map((st) => {
          const summaryText =
            st.step === 6 && customCooking
              ? customCooking
              : st.step === 8 && customStorage
              ? customStorage
              : t(st.summary, lang);
          return (
            <div
              key={st.step}
              className="border border-slate-200 rounded-lg p-4 bg-slate-50/70 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                    0{st.step}
                  </span>
                  {stepIcon(st.svgIcon)}
                </div>
                <h4 className="text-sm font-semibold text-slate-900 mb-1.5">
                  {t(st.title, lang)}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">{summaryText}</p>
              </div>
              <p className="text-[11px] text-emerald-800 mt-3 pt-2 border-t border-slate-200/80">
                {t(st.safetyNote, lang)}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
