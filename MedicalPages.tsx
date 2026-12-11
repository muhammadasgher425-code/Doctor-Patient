import React, { useMemo, useState } from 'react';
import type { DoctorProfile, Language, NutrientArticle, PakistaniCity, UserAccount } from '../types.ts';
import { UI_TEXT, t } from '../i18n.ts';
import { STOMACH_DISEASES } from '../data/diseases.ts';
import { NUTRIENT_ARTICLES } from '../data/nutrients.ts';
import { DIGESTIVE_FOODS_GUIDE } from '../data/recipesAndDoctors.ts';
import { PAKISTANI_CITIES } from '../data/prices.ts';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  HeartPulse,
  ShieldAlert,
  Star,
  Stethoscope,
} from 'lucide-react';

interface MedicalPagesProps {
  mode: 'stomach' | 'diseases' | 'nutrition' | 'doctors';
  lang: Language;
  selectedDiseaseId?: string;
  onSelectDisease: (id: string) => void;
  onSelectFood: (id: string) => void;
  doctors: DoctorProfile[];
  patientToken: string | null;
  currentUser: UserAccount | null;
  onOpenPatientPortal: () => void;
  onBookAppointment: (payload: {
    doctorId: string;
    date: string;
    time: string;
    reason: string;
  }) => Promise<boolean>;
}

export const MedicalPages: React.FC<MedicalPagesProps> = ({
  mode,
  lang,
  selectedDiseaseId,
  onSelectDisease,
  onSelectFood,
  doctors,
  patientToken,
  currentUser,
  onOpenPatientPortal,
  onBookAppointment,
}) => {
  const [activeDiseaseId, setActiveDiseaseId] = useState<string>(
    selectedDiseaseId || STOMACH_DISEASES[0].id
  );
  const [activeOrganFilter, setActiveOrganFilter] = useState<string>('all');
  const [nutrientGroup, setNutrientGroup] = useState<'all' | NutrientArticle['group']>('all');
  const [activeNutrientId, setActiveNutrientId] = useState<string>(NUTRIENT_ARTICLES[0].id);

  // Doctor Filters & Booking
  const [docCategory, setDocCategory] = useState<string>('all');
  const [docCity, setDocCity] = useState<string>('all');
  const [bookingDoc, setBookingDoc] = useState<DoctorProfile | null>(null);
  const [apptDate, setApptDate] = useState<string>('2026-12-15');
  const [apptTime, setApptTime] = useState<string>('5:00 PM');
  const [apptReason, setApptReason] = useState<string>('');
  const [bookingMsg, setBookingMsg] = useState<string>('');
  const [bookingBusy, setBookingBusy] = useState<boolean>(false);

  const selectedDisease = useMemo(() => {
    const id = selectedDiseaseId || activeDiseaseId;
    return STOMACH_DISEASES.find((d) => d.id === id) || STOMACH_DISEASES[0];
  }, [selectedDiseaseId, activeDiseaseId]);

  const filteredDiseases = useMemo(() => {
    if (activeOrganFilter === 'all') return STOMACH_DISEASES;
    return STOMACH_DISEASES.filter((d) => d.organFocus === activeOrganFilter);
  }, [activeOrganFilter]);

  const filteredNutrients = useMemo(() => {
    if (nutrientGroup === 'all') return NUTRIENT_ARTICLES;
    return NUTRIENT_ARTICLES.filter((n) => n.group === nutrientGroup);
  }, [nutrientGroup]);

  const activeNutrient = useMemo(
    () => NUTRIENT_ARTICLES.find((n) => n.id === activeNutrientId) || NUTRIENT_ARTICLES[0],
    [activeNutrientId]
  );

  const filteredDoctors = useMemo(() => {
    return doctors.filter((d) => {
      if (docCategory !== 'all' && d.category !== docCategory) return false;
      if (docCity !== 'all' && d.city !== docCity) return false;
      return true;
    });
  }, [doctors, docCategory, docCity]);

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDoc) return;
    setBookingBusy(true);
    setBookingMsg('');
    const ok = await onBookAppointment({
      doctorId: bookingDoc.id,
      date: apptDate,
      time: apptTime,
      reason: apptReason || 'Digestive & Nutritional Consultation',
    });
    setBookingBusy(false);
    if (ok) {
      setBookingMsg(
        lang === 'ur'
          ? 'آپ کی اپائنٹمنٹ کامیابی سے بک ہو گئی ہے۔ مریض پورٹل میں تفصیل موجود ہے۔'
          : 'Appointment booked successfully and saved to your Patient Portal.'
      );
    } else {
      setBookingMsg(
        lang === 'ur'
          ? 'اپائنٹمنٹ بک کرنے کے لیے پہلے مریض اکاؤنٹ میں لاگ ان کریں۔'
          : 'Please sign in as a patient first to book an appointment.'
      );
    }
  };

  if (mode === 'stomach' || mode === 'diseases') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Educational & Non-Diagnostic Notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-950 space-y-1">
            <p className="font-semibold">{t(UI_TEXT.disclaimer.title, lang)}</p>
            <p>{t(UI_TEXT.disclaimer.text, lang)}</p>
          </div>
        </div>

        {/* Interactive Stomach & Digestive System Diagram */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <img
              src="/src/assets/images/stomach_digestive_anatomy_1796912000641.jpg"
              alt="Digestive system and stomach educational diagram"
              referrerPolicy="no-referrer"
              className="w-full h-56 object-cover rounded-xl border border-slate-200"
            />
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-slate-600 mb-2">
                {lang === 'ur' ? 'حصہ منتخب کر کے بیماریاں فلٹر کریں:' : 'Interactive Digestive Region Filter:'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                {[
                  { id: 'all', en: 'All 12', ur: 'تمام 12' },
                  { id: 'esophagus', en: 'Esophagus', ur: 'غذا کی نالی' },
                  { id: 'stomach', en: 'Stomach', ur: 'معدہ' },
                  { id: 'intestines', en: 'Intestines', ur: 'آنتیں' },
                ].map((org) => (
                  <button
                    key={org.id}
                    type="button"
                    onClick={() => setActiveOrganFilter(org.id)}
                    className={`px-3 py-2 rounded-lg font-medium border transition-colors ${
                      activeOrganFilter === org.id
                        ? 'bg-sky-700 text-white border-sky-700'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {lang === 'ur' ? org.ur : org.en}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h1 className="text-3xl font-bold text-slate-900">
              {lang === 'ur'
                ? 'معدے کی صحت اور نظامِ ہاضمہ کی بیماریاں'
                : 'Stomach Health & 12 Digestive Conditions'}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {lang === 'ur'
                ? 'نیچے دی گئی کسی بھی بیماری پر کلک کر کے علامات، وجوہات، تشخیص، علاج، غذائی احتیاط اور ہنگامی علامات کا مکمل مطالعہ کریں۔'
                : 'Select any digestive condition below to read clear medical education covering symptoms, causes, diagnostic evaluation, treatment options, trigger vs gentle foods, and urgent warning signs.'}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {filteredDiseases.map((d) => {
                const isSelected = selectedDisease.id === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      setActiveDiseaseId(d.id);
                      onSelectDisease(d.id);
                    }}
                    className={`text-start px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-sky-700 text-white border-sky-700'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-sky-400'
                    }`}
                  >
                    {t(d.name, lang)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Disease Comprehensive Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs text-sky-700 font-semibold">
              {selectedDisease.organFocus.toUpperCase()} · {lang === 'ur' ? 'تعلیمی طبی گائیڈ' : 'Educational Clinical Guide'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              {t(selectedDisease.name, lang)}
            </h2>
            <p className="text-base text-slate-700 mt-2">{t(selectedDisease.intro, lang)}</p>
            <p className="text-sm text-slate-600 mt-2">{t(selectedDisease.definition, lang)}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <h3 className="text-sm font-bold text-slate-900 mb-2">
                {lang === 'ur' ? 'عام علامات' : 'Common Symptoms'}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {(lang === 'ur' ? selectedDisease.symptoms.ur : selectedDisease.symptoms.en).map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <h3 className="text-sm font-bold text-slate-900 mb-2">
                {lang === 'ur' ? 'اہم وجوہات' : 'Primary Causes'}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {(lang === 'ur' ? selectedDisease.causes.ur : selectedDisease.causes.en).map((c, i) => (
                  <li key={i}>• {c}</li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <h3 className="text-sm font-bold text-slate-900 mb-2">
                {lang === 'ur' ? 'خطرے کے عوامل' : 'Risk Factors'}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {(lang === 'ur' ? selectedDisease.riskFactors.ur : selectedDisease.riskFactors.en).map((r, i) => (
                  <li key={i}>• {r}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="border border-slate-200 rounded-xl p-5 space-y-2">
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'ur' ? 'ڈاکٹر کی تشخیص کا طریقہ' : 'Medical Diagnosis & Evaluation'}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">{t(selectedDisease.diagnosis, lang)}</p>
              <h3 className="text-sm font-bold text-slate-900 pt-2">
                {lang === 'ur' ? 'علاج کے عمومی اصول' : 'Standard Medical Management'}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">{t(selectedDisease.treatment, lang)}</p>
            </div>

            <div className="border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'ur' ? 'غذائی احتیاط اور معاون غذائیں' : 'Nutrition & Symptom Comfort Guide'}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {t(selectedDisease.nutritionConsiderations, lang)}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                <div className="bg-rose-50 border border-rose-200 rounded-lg p-3">
                  <p className="font-semibold text-rose-900 mb-1">
                    {lang === 'ur' ? 'تکلیف بڑھانے والی غذائیں' : 'Common Trigger Foods'}
                  </p>
                  <ul className="space-y-1 text-rose-900">
                    {(lang === 'ur' ? selectedDisease.triggerFoods.ur : selectedDisease.triggerFoods.en).map((x, i) => (
                      <li key={i}>• {x}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                  <p className="font-semibold text-emerald-900 mb-1">
                    {lang === 'ur' ? 'موزوں نرم غذائیں' : 'Generally Soothing Foods'}
                  </p>
                  <ul className="space-y-1 text-emerald-900">
                    {(lang === 'ur' ? selectedDisease.suitableFoods.ur : selectedDisease.suitableFoods.en).map((x, i) => (
                      <li key={i}>• {x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="border border-slate-200 rounded-xl p-5 space-y-2 text-sm text-slate-700">
              <h3 className="font-bold text-slate-900">
                {lang === 'ur' ? 'طرزِ زندگی اور بچاؤ' : 'Lifestyle & Prevention'}
              </h3>
              <ul className="space-y-1.5">
                <li>• {t(selectedDisease.lifestyle, lang)}</li>
                <li>• {t(selectedDisease.prevention, lang)}</li>
              </ul>
            </div>

            <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
                <AlertTriangle className="w-4 h-4" />
                {lang === 'ur' ? 'فوری ایمرجنسی کی علامات' : 'Emergency Red Flags — Seek Urgent Care'}
              </div>
              <ul className="space-y-1 text-sm text-rose-950">
                {(lang === 'ur' ? selectedDisease.emergencySigns.ur : selectedDisease.emergencySigns.en).map((e, i) => (
                  <li key={i}>• {e}</li>
                ))}
              </ul>
              <p className="text-xs text-rose-800 pt-1">
                {lang === 'ur' ? 'ڈاکٹر سے رجوع کب کریں: ' : 'When to see a doctor: '}
                {(lang === 'ur' ? selectedDisease.whenToSeeDoctor.ur : selectedDisease.whenToSeeDoctor.en).join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Best Foods for Digestion & Stomach Comfort */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {lang === 'ur' ? 'معدے اور ہاضمے کے لیے بہترین غذائیں' : 'Gentle Foods That Support Digestion'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {lang === 'ur'
                ? 'ہر غذا کے فوائد، تیاری، مناسب مقدار اور احتیاطی حدود — غذائیں طبی علاج کا متبادل نہیں ہوتیں۔'
                : 'Preparation, serving sizes, and limitations—foods support digestive comfort but do not cure medical conditions.'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DIGESTIVE_FOODS_GUIDE.map((item) => (
              <div key={item.foodId} className="border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-slate-900 text-sm">{t(item.title, lang)}</h3>
                  <button
                    type="button"
                    onClick={() => onSelectFood(item.foodId)}
                    className="text-xs text-sky-700 hover:underline font-medium"
                  >
                    {lang === 'ur' ? '100g چارٹ' : '100g Facts'}
                  </button>
                </div>
                <p className="text-xs text-slate-700">{t(item.benefits, lang)}</p>
                <p className="text-xs text-slate-600">
                  <strong>{lang === 'ur' ? 'تیاری:' : 'Prep:'}</strong> {t(item.prep, lang)}
                </p>
                <p className="text-xs text-slate-600">
                  <strong>{lang === 'ur' ? 'مقدار:' : 'Serving:'}</strong> {t(item.serving, lang)}
                </p>
                <p className="text-[11px] text-amber-800 bg-amber-50 rounded p-2">
                  {t(item.limitations, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'nutrition') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            {lang === 'ur'
              ? 'مکمل علمِ غذائیت: میکرو نیوٹرینٹس، 13 وٹامنز اور 9 منرلز'
              : 'Complete Nutrition Education Center (28 Nutrient Guides)'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {lang === 'ur'
              ? 'تعریف، جسمانی افعال، اہمیت، غذائی ذرائع، کمی و زیادتی کے اثرات اور روزانہ کی مجوزہ مقدار۔'
              : 'Evidence-based guides covering Macronutrients, all 13 Vitamins (A–K), and 9 Essential Minerals.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', en: 'All (28)', ur: 'تمام (28)' },
            { id: 'intro', en: 'Nutrition Basics', ur: 'بنیادی تعارف' },
            { id: 'macronutrient', en: 'Macronutrients (5)', ur: 'بنیادی اجزاء (5)' },
            { id: 'vitamin', en: 'Vitamins (13)', ur: 'وٹامنز (13)' },
            { id: 'mineral', en: 'Minerals (9)', ur: 'معدنیات (9)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setNutrientGroup(tab.id as typeof nutrientGroup);
                const first = NUTRIENT_ARTICLES.find((n) => tab.id === 'all' || n.group === tab.id);
                if (first) setActiveNutrientId(first.id);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium border ${
                nutrientGroup === tab.id
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {lang === 'ur' ? tab.ur : tab.en}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-3 space-y-1 max-h-[680px] overflow-y-auto">
            {filteredNutrients.map((nut) => (
              <button
                key={nut.id}
                type="button"
                onClick={() => setActiveNutrientId(nut.id)}
                className={`w-full text-start px-3.5 py-2.5 rounded-lg text-sm flex items-center justify-between gap-2 transition-colors ${
                  activeNutrient.id === nut.id
                    ? 'bg-sky-700 text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{t(nut.name, lang)}</span>
                <span className="text-xs font-mono opacity-80">{nut.symbolOrUnit}</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="border-b border-slate-200 pb-4">
              <p className="text-xs font-semibold text-emerald-700">
                {activeNutrient.group.toUpperCase()} · {activeNutrient.symbolOrUnit}
              </p>
              <h2 className="text-2xl font-bold text-slate-900 mt-1">
                {t(activeNutrient.name, lang)}
              </h2>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                {t(activeNutrient.definition, lang)}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <h3 className="text-sm font-bold text-slate-900 mb-2">
                  {lang === 'ur' ? 'جسم میں افعال' : 'Body Functions'}
                </h3>
                <ul className="space-y-1 text-sm text-slate-700">
                  {(lang === 'ur' ? activeNutrient.functions.ur : activeNutrient.functions.en).map((f, i) => (
                    <li key={i}>• {f}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <h3 className="text-sm font-bold text-slate-900 mb-2">
                  {lang === 'ur' ? 'صحت کے فوائد' : 'Health Benefits'}
                </h3>
                <ul className="space-y-1 text-sm text-slate-700">
                  {(lang === 'ur' ? activeNutrient.benefits.ur : activeNutrient.benefits.en).map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-4 space-y-2">
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'ur' ? 'اہمیت اور روزانہ کی مجوزہ مقدار' : 'Why It Matters & Recommended Daily Intake'}
              </h3>
              <p className="text-sm text-slate-700">{t(activeNutrient.importance, lang)}</p>
              <p className="text-sm font-medium text-sky-800 bg-sky-50 rounded-lg p-3">
                {t(activeNutrient.recommendedIntake, lang)}
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-4 space-y-2">
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'ur' ? 'قدرتی غذائی ذرائع' : 'Whole Food Sources'}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-slate-700">
                {(lang === 'ur' ? activeNutrient.foodSources.ur : activeNutrient.foodSources.en).map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
              {activeNutrient.subtypes && (
                <div className="pt-2 space-y-1.5 border-t border-slate-100">
                  {activeNutrient.subtypes.map((sub, i) => (
                    <p key={i} className="text-xs text-slate-600">
                      <strong className="text-slate-900">{t(sub.title, lang)}:</strong> {t(sub.detail, lang)}
                    </p>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <h3 className="font-bold text-amber-950 mb-1">
                  {lang === 'ur' ? 'کمی کی علامات اور اثرات' : 'Deficiency Symptoms & Effects'}
                </h3>
                <p className="text-amber-950">{t(activeNutrient.deficiency, lang)}</p>
              </div>
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-4">
                <h3 className="font-bold text-rose-950 mb-1">
                  {lang === 'ur' ? 'زیادتی کے خطرات' : 'Excess Intake Risks'}
                </h3>
                <p className="text-rose-950">{t(activeNutrient.excessIntake, lang)}</p>
              </div>
            </div>

            {activeNutrient.faqs.length > 0 && (
              <div className="border-t border-slate-200 pt-4">
                {activeNutrient.faqs.map((fq, i) => (
                  <div key={i}>
                    <p className="text-sm font-semibold text-slate-900">{t(fq.q, lang)}</p>
                    <p className="text-sm text-slate-600 mt-1">{t(fq.a, lang)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // DOCTORS DIRECTORY & APPOINTMENT BOOKING
  const categories: DoctorProfile['category'][] = [
    'General Physician',
    'Gastroenterologist',
    'Nutritionist',
    'Cardiologist',
    'Dermatologist',
    'Child Specialist',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            {lang === 'ur' ? 'مستند ڈاکٹرز اور کلینیکل نیوٹریشنسٹ' : 'Doctors & Clinical Nutritionists Directory'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {lang === 'ur'
              ? 'شعبے اور شہر کے مطابق ڈاکٹر منتخب کریں اور آن لائن اپائنٹمنٹ بک کریں۔'
              : 'Filter verified specialists across Pakistan by field and city, read patient reviews, and schedule a consultation.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <select
            value={docCategory}
            onChange={(e) => setDocCategory(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
          >
            <option value="all">{lang === 'ur' ? 'تمام شعبے' : 'All Specializations'}</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={docCity}
            onChange={(e) => setDocCity(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
          >
            <option value="all">{lang === 'ur' ? 'تمام شہر' : 'All Cities'}</option>
            {PAKISTANI_CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doc) => (
          <div key={doc.id} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-sky-700">
                    {lang === 'ur' ? doc.categoryUr : doc.category}
                  </p>
                  <h2 className="text-lg font-bold text-slate-900 mt-0.5">{t(doc.name, lang)}</h2>
                  <p className="text-xs text-slate-500">{doc.qualification}</p>
                </div>
                {doc.verifiedCredentials && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-medium shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {lang === 'ur' ? 'تصدیق شدہ' : 'Verified'}
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{t(doc.bio, lang)}</p>

              <div className="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-100">
                <p>
                  <strong className="text-slate-800">{lang === 'ur' ? 'کلینک:' : 'Clinic:'}</strong>{' '}
                  {t(doc.clinic, lang)}
                </p>
                <p>
                  <strong className="text-slate-800">{lang === 'ur' ? 'تجربہ:' : 'Experience:'}</strong>{' '}
                  {doc.experienceYears} {lang === 'ur' ? 'سال' : 'years'} · {doc.city}
                </p>
                <p>
                  <strong className="text-slate-800">{lang === 'ur' ? 'اوقات:' : 'Hours:'}</strong>{' '}
                  {t(doc.availability, lang)}
                </p>
              </div>

              {doc.reviews.length > 0 && (
                <div className="bg-slate-50 rounded-lg p-3 text-xs text-slate-600">
                  <div className="flex items-center gap-1 text-amber-600 font-semibold mb-1">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <span className="font-mono">{doc.rating}</span>
                    <span className="text-slate-400">({doc.reviewCount})</span>
                  </div>
                  <p>“{t(doc.reviews[0].comment, lang)}” — {doc.reviews[0].author}</p>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] text-slate-500">{lang === 'ur' ? 'فیس' : 'Consultation Fee'}</p>
                <p className="text-base font-bold font-mono tabular-nums text-slate-900">
                  PKR {doc.consultationFeePkr}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setBookingDoc(doc);
                  setBookingMsg('');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold"
              >
                <Calendar className="w-3.5 h-3.5" />
                {t(UI_TEXT.cta.bookAppointment, lang)}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Appointment Booking Drawer/Panel */}
      {bookingDoc && (
        <div className="bg-white border-2 border-sky-600 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-sky-700" />
              <h2 className="text-lg font-bold text-slate-900">
                {t(UI_TEXT.cta.bookAppointment, lang)}: {t(bookingDoc.name, lang)}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setBookingDoc(null)}
              className="text-xs text-slate-500 hover:text-slate-900 font-medium"
            >
              {lang === 'ur' ? 'بند کریں' : 'Close'}
            </button>
          </div>

          {!patientToken || !currentUser ? (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-700">
                {lang === 'ur'
                  ? 'اپائنٹمنٹ محفوظ کرنے کے لیے براہ کرم مریض پورٹل میں لاگ ان یا رجسٹر کریں۔'
                  : 'Please sign in or register in the Patient Portal to confirm your appointment.'}
              </p>
              <button
                type="button"
                onClick={onOpenPatientPortal}
                className="px-4 py-2 rounded-lg bg-sky-700 text-white text-sm font-medium"
              >
                {t(UI_TEXT.nav.patients, lang)}
              </button>
            </div>
          ) : (
            <form onSubmit={handleConfirmBooking} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div>
                <label className="block text-xs text-slate-600 mb-1">
                  {lang === 'ur' ? 'تاریخ' : 'Date'}
                </label>
                <input
                  type="date"
                  value={apptDate}
                  onChange={(e) => setApptDate(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">
                  {lang === 'ur' ? 'وقت' : 'Preferred Time'}
                </label>
                <select
                  value={apptTime}
                  onChange={(e) => setApptTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                >
                  <option>11:30 AM</option>
                  <option>2:00 PM</option>
                  <option>5:00 PM</option>
                  <option>6:30 PM</option>
                  <option>8:00 PM</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-1">
                  {lang === 'ur' ? 'مشورے کی وجہ' : 'Consultation Note'}
                </label>
                <input
                  type="text"
                  value={apptReason}
                  onChange={(e) => setApptReason(e.target.value)}
                  placeholder={lang === 'ur' ? 'مثلاً معدے کی جلن یا ڈائٹ پلان' : 'e.g. Gastritis or Diet Plan'}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={bookingBusy}
                className="px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold disabled:opacity-60"
              >
                {bookingBusy
                  ? lang === 'ur'
                    ? 'محفوظ ہو رہا ہے...'
                    : 'Confirming...'
                  : lang === 'ur'
                  ? 'اپائنٹمنٹ پکی کریں'
                  : 'Confirm Booking'}
              </button>
            </form>
          )}

          {bookingMsg && (
            <p className="text-sm font-medium text-emerald-700 flex items-center gap-2">
              <HeartPulse className="w-4 h-4" />
              {bookingMsg}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
