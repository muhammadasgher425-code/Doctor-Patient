import React from 'react';
import type { Language, MarketPriceRecord, NutritionFacts } from '../types.ts';
import { UI_TEXT, t } from '../i18n.ts';

function fmtVal(val: number | null, unit: string, naLabel: string): string {
  if (val === null || Number.isNaN(val)) return naLabel;
  return `${val} ${unit}`;
}

export const NutritionFactsTable: React.FC<{
  n: NutritionFacts;
  lang: Language;
}> = ({ n, lang }) => {
  const na = t(UI_TEXT.nutritionLabels.notAvailable, lang);

  const macroRows = [
    { label: t(UI_TEXT.nutritionLabels.calories, lang), value: fmtVal(n.caloriesKcal, 'kcal', na) },
    { label: t(UI_TEXT.nutritionLabels.energy, lang), value: fmtVal(n.energyKj, 'kJ', na) },
    { label: t(UI_TEXT.nutritionLabels.water, lang), value: fmtVal(n.waterG, 'g', na) },
    { label: t(UI_TEXT.nutritionLabels.protein, lang), value: fmtVal(n.proteinG, 'g', na) },
    { label: t(UI_TEXT.nutritionLabels.carbs, lang), value: fmtVal(n.carbsG, 'g', na) },
    { label: t(UI_TEXT.nutritionLabels.totalFat, lang), value: fmtVal(n.totalFatG, 'g', na) },
    { label: t(UI_TEXT.nutritionLabels.satFat, lang), value: fmtVal(n.saturatedFatG, 'g', na) },
    { label: t(UI_TEXT.nutritionLabels.monoFat, lang), value: fmtVal(n.monounsaturatedFatG, 'g', na) },
    { label: t(UI_TEXT.nutritionLabels.polyFat, lang), value: fmtVal(n.polyunsaturatedFatG, 'g', na) },
    { label: t(UI_TEXT.nutritionLabels.transFat, lang), value: fmtVal(n.transFatG, 'g', na) },
    { label: t(UI_TEXT.nutritionLabels.fiber, lang), value: fmtVal(n.dietaryFiberG, 'g', na) },
    { label: t(UI_TEXT.nutritionLabels.solFiber, lang), value: fmtVal(n.solubleFiberG, 'g', na) },
    { label: t(UI_TEXT.nutritionLabels.insolFiber, lang), value: fmtVal(n.insolubleFiberG, 'g', na) },
    { label: t(UI_TEXT.nutritionLabels.sugars, lang), value: fmtVal(n.naturalSugarsG, 'g', na) },
    { label: t(UI_TEXT.nutritionLabels.starch, lang), value: fmtVal(n.starchG, 'g', na) },
    { label: t(UI_TEXT.nutritionLabels.cholesterol, lang), value: fmtVal(n.cholesterolMg, 'mg', na) },
  ];

  const vitaminRows = [
    { label: lang === 'ur' ? 'وٹامن اے (RAE)' : 'Vitamin A (RAE)', value: fmtVal(n.vitAUgRae, 'µg', na) },
    { label: lang === 'ur' ? 'وٹامن بی1 (تھایامین)' : 'Vitamin B1 (Thiamine)', value: fmtVal(n.vitB1Mg, 'mg', na) },
    { label: lang === 'ur' ? 'وٹامن بی2 (رائبوفلیون)' : 'Vitamin B2 (Riboflavin)', value: fmtVal(n.vitB2Mg, 'mg', na) },
    { label: lang === 'ur' ? 'وٹامن بی3 (نیاسین)' : 'Vitamin B3 (Niacin)', value: fmtVal(n.vitB3Mg, 'mg', na) },
    { label: lang === 'ur' ? 'وٹامن بی5' : 'Vitamin B5 (Pantothenic)', value: fmtVal(n.vitB5Mg, 'mg', na) },
    { label: lang === 'ur' ? 'وٹامن بی6' : 'Vitamin B6 (Pyridoxine)', value: fmtVal(n.vitB6Mg, 'mg', na) },
    { label: lang === 'ur' ? 'وٹامن بی7 (بائیوٹن)' : 'Vitamin B7 (Biotin)', value: fmtVal(n.vitB7Ug, 'µg', na) },
    { label: lang === 'ur' ? 'وٹامن بی9 (فولیٹ)' : 'Vitamin B9 (Folate)', value: fmtVal(n.vitB9Ug, 'µg', na) },
    { label: lang === 'ur' ? 'وٹامن بی12' : 'Vitamin B12', value: fmtVal(n.vitB12Ug, 'µg', na) },
    { label: lang === 'ur' ? 'وٹامن سی' : 'Vitamin C', value: fmtVal(n.vitCMg, 'mg', na) },
    { label: lang === 'ur' ? 'وٹامن ڈی' : 'Vitamin D', value: fmtVal(n.vitDUg, 'µg', na) },
    { label: lang === 'ur' ? 'وٹامن ای' : 'Vitamin E', value: fmtVal(n.vitEMg, 'mg', na) },
    { label: lang === 'ur' ? 'وٹامن کے' : 'Vitamin K', value: fmtVal(n.vitKUg, 'µg', na) },
  ];

  const mineralRows = [
    { label: lang === 'ur' ? 'کیلشیم' : 'Calcium', value: fmtVal(n.calciumMg, 'mg', na) },
    { label: lang === 'ur' ? 'آئرن (فولاد)' : 'Iron', value: fmtVal(n.ironMg, 'mg', na) },
    { label: lang === 'ur' ? 'میگنیشیم' : 'Magnesium', value: fmtVal(n.magnesiumMg, 'mg', na) },
    { label: lang === 'ur' ? 'فاسفورس' : 'Phosphorus', value: fmtVal(n.phosphorusMg, 'mg', na) },
    { label: lang === 'ur' ? 'پوٹاشیم' : 'Potassium', value: fmtVal(n.potassiumMg, 'mg', na) },
    { label: lang === 'ur' ? 'سوڈیم' : 'Sodium', value: fmtVal(n.sodiumMg, 'mg', na) },
    { label: lang === 'ur' ? 'زنک' : 'Zinc', value: fmtVal(n.zincMg, 'mg', na) },
    { label: lang === 'ur' ? 'کاپر' : 'Copper', value: fmtVal(n.copperMg, 'mg', na) },
    { label: lang === 'ur' ? 'مینگنیز' : 'Manganese', value: fmtVal(n.manganeseMg, 'mg', na) },
    { label: lang === 'ur' ? 'سیلینیم' : 'Selenium', value: fmtVal(n.seleniumUg, 'µg', na) },
  ];

  const stateLabel =
    lang === 'ur'
      ? n.state === 'raw'
        ? 'کچا (تازہ)'
        : n.state === 'cooked'
        ? 'پکا ہوا'
        : n.state === 'dried'
        ? 'خشک'
        : 'تیار شدہ'
      : n.state.toUpperCase();

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            {t(UI_TEXT.nutritionLabels.per100g, lang)}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {n.servingSize} · {t(UI_TEXT.nutritionLabels.state, lang)}: {stateLabel} ·{' '}
            {t(UI_TEXT.nutritionLabels.source, lang)}: {n.dataSource} ·{' '}
            {t(UI_TEXT.nutritionLabels.updated, lang)}: {n.lastUpdated}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="p-4">
          <h4 className="text-xs font-semibold text-slate-500 tracking-wide mb-3">
            {t(UI_TEXT.nutritionLabels.macros, lang)}
          </h4>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-slate-100">
              {macroRows.map((row) => (
                <tr key={row.label} className="hover:bg-slate-50/70">
                  <td className="py-1.5 text-slate-700">{row.label}</td>
                  <td className="py-1.5 text-end font-mono tabular-nums font-medium text-slate-900">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4">
          <h4 className="text-xs font-semibold text-slate-500 tracking-wide mb-3">
            {t(UI_TEXT.nutritionLabels.vitamins, lang)}
          </h4>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-slate-100">
              {vitaminRows.map((row) => (
                <tr key={row.label} className="hover:bg-slate-50/70">
                  <td className="py-1.5 text-slate-700">{row.label}</td>
                  <td className="py-1.5 text-end font-mono tabular-nums font-medium text-slate-900">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4">
          <h4 className="text-xs font-semibold text-slate-500 tracking-wide mb-3">
            {t(UI_TEXT.nutritionLabels.minerals, lang)}
          </h4>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-slate-100">
              {mineralRows.map((row) => (
                <tr key={row.label} className="hover:bg-slate-50/70">
                  <td className="py-1.5 text-slate-700">{row.label}</td>
                  <td className="py-1.5 text-end font-mono tabular-nums font-medium text-slate-900">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const MacroVisualizationBars: React.FC<{
  n: NutritionFacts;
  lang: Language;
}> = ({ n, lang }) => {
  const items = [
    {
      label: t(UI_TEXT.nutritionLabels.protein, lang),
      val: n.proteinG ?? 0,
      max: 35,
      color: '#0284C7',
      unit: 'g',
    },
    {
      label: t(UI_TEXT.nutritionLabels.carbs, lang),
      val: n.carbsG ?? 0,
      max: 75,
      color: '#D97706',
      unit: 'g',
    },
    {
      label: t(UI_TEXT.nutritionLabels.totalFat, lang),
      val: n.totalFatG ?? 0,
      max: 65,
      color: '#E11D48',
      unit: 'g',
    },
    {
      label: t(UI_TEXT.nutritionLabels.fiber, lang),
      val: n.dietaryFiberG ?? 0,
      max: 35,
      color: '#16A34A',
      unit: 'g',
    },
    {
      label: t(UI_TEXT.nutritionLabels.water, lang),
      val: n.waterG ?? 0,
      max: 100,
      color: '#0EA5E9',
      unit: 'g',
    },
  ];

  const vitBars = [
    { label: 'Vit C (mg)', val: n.vitCMg ?? 0, max: 120, color: '#EA580C' },
    { label: 'Vit A (µg)', val: n.vitAUgRae ?? 0, max: 900, color: '#16A34A' },
    { label: 'Potassium (mg)', val: n.potassiumMg ?? 0, max: 700, color: '#0284C7' },
    { label: 'Iron (mg)', val: n.ironMg ?? 0, max: 10, color: '#7C3AED' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <h4 className="text-sm font-semibold text-slate-900 mb-4">
          {lang === 'ur' ? 'غذائی اجزاء کا گراف (فی 100 گرام)' : 'Macronutrient Profile (per 100 g)'}
        </h4>
        <div className="space-y-3">
          {items.map((it) => {
            const pct = Math.min(100, Math.round((it.val / it.max) * 100));
            return (
              <div key={it.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-700">{it.label}</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    {it.val} {it.unit}
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: it.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <h4 className="text-sm font-semibold text-slate-900 mb-4">
          {lang === 'ur' ? 'اہم وٹامنز اور منرلز' : 'Key Vitamin & Mineral Highlights'}
        </h4>
        <div className="space-y-3">
          {vitBars.map((b) => {
            const pct = Math.min(100, Math.round((b.val / b.max) * 100));
            return (
              <div key={b.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-700">{b.label}</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    {b.val}
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: b.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const PriceTrendChart: React.FC<{
  record: MarketPriceRecord;
  lang: Language;
}> = ({ record, lang }) => {
  if (!record.available || record.history.length < 2) {
    return (
      <div className="text-xs text-slate-500 py-4">
        {t(UI_TEXT.priceLabels.unavailableNote, lang)}
      </div>
    );
  }

  const pts = record.history;
  const vals = pts.map((p) => p.pricePerKgPkr);
  const min = Math.min(...vals) - 10;
  const max = Math.max(...vals) + 10;
  const w = 360;
  const h = 110;
  const padX = 24;
  const padY = 16;

  const coords = pts.map((p, i) => {
    const x = padX + (i / (pts.length - 1)) * (w - padX * 2);
    const y = h - padY - ((p.pricePerKgPkr - min) / Math.max(1, max - min)) * (h - padY * 2);
    return { ...p, x, y };
  });

  const pathD = coords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  return (
    <div>
      <p className="text-xs font-medium text-slate-600 mb-2">
        {t(UI_TEXT.priceLabels.trendTitle, lang)} · {record.city}
      </p>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-28 bg-slate-50 border border-slate-200 rounded-lg">
        <path d={pathD} fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
        {coords.map((c) => (
          <g key={c.date}>
            <circle cx={c.x} cy={c.y} r="3.5" fill="#0284C7" />
            <text
              x={c.x}
              y={c.y - 7}
              textAnchor="middle"
              fontSize="9"
              className="fill-slate-700 font-mono"
            >
              {c.pricePerKgPkr}
            </text>
            <text
              x={c.x}
              y={h - 3}
              textAnchor="middle"
              fontSize="8"
              className="fill-slate-400 font-mono"
            >
              {c.date.slice(5)}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};
