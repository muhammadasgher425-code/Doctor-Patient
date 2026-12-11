import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { STOMACH_DISEASES } from '../src/data/diseases.ts';
import { NUTRIENT_ARTICLES } from '../src/data/nutrients.ts';
import type { StoreData } from './store.ts';
import type { PakistaniCity } from '../src/types.ts';

export class GeminiApiError extends Error {
  status: number;
  code: string;

  constructor(message: string, status = 500, code = 'GEMINI_ERROR') {
    super(message);
    this.name = 'GeminiApiError';
    this.status = status;
    this.code = code;
  }
}

let cachedAiKey: string | undefined;
let cachedAiClient: GoogleGenAI | null = null;
let cachedV1BetaKey: string | undefined;
let cachedV1BetaClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new GeminiApiError(
      'GEMINI_API_KEY is not configured in server environment secrets (Settings > Secrets).',
      503,
      'API_KEY_MISSING'
    );
  }
  if (!cachedAiClient || cachedAiKey !== apiKey) {
    cachedAiKey = apiKey;
    cachedAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedAiClient;
}

function getV1BetaClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new GeminiApiError(
      'GEMINI_API_KEY is not configured in server environment secrets (Settings > Secrets).',
      503,
      'API_KEY_MISSING'
    );
  }
  if (!cachedV1BetaClient || cachedV1BetaKey !== apiKey) {
    cachedV1BetaKey = apiKey;
    cachedV1BetaClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedV1BetaClient;
}

function normalizeGeminiError(err: unknown): GeminiApiError {
  if (err instanceof GeminiApiError) return err;
  const rawMsg = err instanceof Error ? err.message : String(err || 'Unknown AI error');
  const lower = rawMsg.toLowerCase();

  if (lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('quota')) {
    return new GeminiApiError(
      'AI voice/chat quota temporarily reached on the current API key. Please check your plan or select a billing-enabled key in Settings > Secrets.',
      429,
      'RESOURCE_EXHAUSTED'
    );
  }
  if (
    lower.includes('403') ||
    lower.includes('permission_denied') ||
    lower.includes('api_key_invalid') ||
    lower.includes('api key not valid')
  ) {
    return new GeminiApiError(
      'Gemini API key permission or validation failed. Please verify GEMINI_API_KEY in Settings > Secrets.',
      403,
      'PERMISSION_DENIED'
    );
  }
  if (lower.includes('404') || lower.includes('not_found')) {
    return new GeminiApiError(
      'Requested Gemini model was not found or is temporarily unavailable.',
      404,
      'NOT_FOUND'
    );
  }
  if (lower.includes('400') || lower.includes('invalid_argument')) {
    return new GeminiApiError(
      'Audio or request payload could not be processed. Please speak clearly and try again.',
      400,
      'INVALID_ARGUMENT'
    );
  }
  return new GeminiApiError(
    'Unable to reach the AI service right now. Please check your connection and try again.',
    502,
    'UPSTREAM_ERROR'
  );
}

async function withTransientRetry<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    const mapped = normalizeGeminiError(err);
    if (mapped.status === 502) {
      await new Promise((r) => setTimeout(r, 550));
      try {
        return await fn();
      } catch (err2) {
        throw normalizeGeminiError(err2);
      }
    }
    throw mapped;
  }
}

const URDU_SCRIPT_REGEX = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;

export function detectLanguageFromText(text: string): 'ur' | 'en' {
  if (URDU_SCRIPT_REGEX.test(text)) return 'ur';
  const lower = text.toLowerCase();
  const romanUrduTokens = [
    'kya', 'hai', 'hain', 'kitna', 'kitni', 'qeemat', 'kilo', 'sabzi', 'phal',
    'maida', 'tezabiyat', 'urdu', 'batao', 'batayein', 'bataiye', 'kaun', 'mein',
    'aur', 'khana', 'palak', 'tamatar', 'aalu', 'seb', 'kela', 'sehat', 'dard',
    'ilaj', 'paani', 'khurak', 'ka', 'ki', 'ke',
  ];
  let hits = 0;
  for (const tok of romanUrduTokens) {
    if (new RegExp(`\\b${tok}\\b`, 'i').test(lower)) hits += 1;
  }
  return hits >= 2 ? 'ur' : 'en';
}

export interface GroundedSource {
  title: string;
  detail: string;
}

export function retrieveVerifiedContext(
  query: string,
  store: StoreData,
  preferredCity: PakistaniCity = 'Lahore'
): { contextText: string; sources: GroundedSource[] } {
  const q = query.toLowerCase();
  const sources: GroundedSource[] = [];
  const blocks: string[] = [];

  const cities: PakistaniCity[] = [
    'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Multan',
    'Faisalabad', 'Peshawar', 'Quetta', 'Gujranwala', 'Sialkot',
  ];
  const urduCityMap: Record<string, PakistaniCity> = {
    'لاہور': 'Lahore',
    'کراچی': 'Karachi',
    'اسلام آباد': 'Islamabad',
    'راولپنڈی': 'Rawalpindi',
    'ملتان': 'Multan',
    'فیصل آباد': 'Faisalabad',
    'پشاور': 'Peshawar',
    'کوئٹہ': 'Quetta',
    'گوجرانوالہ': 'Gujranwala',
    'سیالکوٹ': 'Sialkot',
  };
  let targetCity: PakistaniCity = preferredCity;
  for (const c of cities) {
    if (q.includes(c.toLowerCase())) {
      targetCity = c;
      break;
    }
  }
  for (const [urName, c] of Object.entries(urduCityMap)) {
    if (query.includes(urName)) {
      targetCity = c;
      break;
    }
  }

  const matchedFoods = store.foods.filter((f) => {
    const en = f.name.en.toLowerCase();
    const ur = f.name.ur;
    const idWord = f.id.replace('-', ' ');
    return (
      q.includes(en) ||
      q.includes(idWord) ||
      en.split(/[\s/(]+/).some((w) => w.length > 3 && q.includes(w)) ||
      (ur && ur.split(/[\s/]+/).some((w) => w.length > 1 && query.includes(w)))
    );
  });

  for (const f of matchedFoods.slice(0, 4)) {
    const n = f.nutrition;
    const priceRec = store.prices.find(
      (p) => p.foodId === f.id && p.city === targetCity
    );
    const priceLine = priceRec
      ? priceRec.available
        ? `Market Price (${targetCity} · ${priceRec.marketName}): PKR ${priceRec.pricePerKgPkr}/kg (PKR ${priceRec.pricePer500gPkr}/500g), Unit: ${priceRec.unitLabel.en} = PKR ${priceRec.unitPricePkr}, Last Updated: ${priceRec.lastUpdated}, Source: ${priceRec.priceSource}`
        : `Market Price (${targetCity}): Price Unavailable (No verified price reported; Last checked ${priceRec.lastUpdated})`
      : `Market Price (${targetCity}): Price Unavailable`;

    blocks.push(
      [
        `FOOD RECORD: ${f.name.en} / ${f.name.ur} (${f.category})`,
        `Serving: ${n.servingSize} (${n.state}) | Source: ${n.dataSource} | Updated: ${n.lastUpdated}`,
        `Calories: ${n.caloriesKcal} kcal (${n.energyKj} kJ), Water: ${n.waterG} g, Protein: ${n.proteinG} g, Carbs: ${n.carbsG} g, Total Fat: ${n.totalFatG} g, Saturated Fat: ${n.saturatedFatG ?? 'Not Available'} g, Dietary Fiber: ${n.dietaryFiberG} g, Sugars: ${n.naturalSugarsG ?? 'Not Available'} g`,
        `Vitamins: Vit A ${n.vitAUgRae ?? 'N/A'} µg RAE, Vit B1 ${n.vitB1Mg ?? 'N/A'} mg, Vit B2 ${n.vitB2Mg ?? 'N/A'} mg, Vit B3 ${n.vitB3Mg ?? 'N/A'} mg, Vit B6 ${n.vitB6Mg ?? 'N/A'} mg, Folate B9 ${n.vitB9Ug ?? 'N/A'} µg, Vit B12 ${n.vitB12Ug ?? 'N/A'} µg, Vit C ${n.vitCMg ?? 'N/A'} mg, Vit D ${n.vitDUg ?? 'N/A'} µg, Vit E ${n.vitEMg ?? 'N/A'} mg, Vit K ${n.vitKUg ?? 'N/A'} µg`,
        `Minerals: Calcium ${n.calciumMg ?? 'N/A'} mg, Iron ${n.ironMg ?? 'N/A'} mg, Magnesium ${n.magnesiumMg ?? 'N/A'} mg, Phosphorus ${n.phosphorusMg ?? 'N/A'} mg, Potassium ${n.potassiumMg ?? 'N/A'} mg, Sodium ${n.sodiumMg ?? 'N/A'} mg, Zinc ${n.zincMg ?? 'N/A'} mg`,
        `Cooking & Prep: ${f.cookingMethods.en} | Digestive Note: ${f.digestiveNotes.en}`,
        priceLine,
      ].join('\n')
    );
    sources.push({
      title: `${f.name.en} (${n.dataSource})`,
      detail: priceRec?.available
        ? `PKR ${priceRec.pricePerKgPkr}/kg in ${targetCity} · Updated ${priceRec.lastUpdated}`
        : `Nutrition per 100g (${n.state})`,
    });
  }

  const matchedDiseases = STOMACH_DISEASES.filter((d) => {
    const en = d.name.en.toLowerCase();
    return (
      q.includes(d.id.replace(/-/g, ' ')) ||
      en.split(/[\s()]+/).some((w) => w.length > 4 && q.includes(w)) ||
      (d.name.ur && d.name.ur.split(/[\s()]+/).some((w) => w.length > 2 && query.includes(w))) ||
      (q.includes('acidity') || query.includes('تیزابیت') ? d.id === 'acidity' : false) ||
      (q.includes('ulcer') || query.includes('السر') ? d.id === 'stomach-ulcers' : false) ||
      (q.includes('gastritis') || query.includes('گیسٹرائٹس') || query.includes('سوزش') ? d.id === 'gastritis' : false) ||
      (q.includes('gerd') || q.includes('reflux') || query.includes('ریفلوکس') ? d.id === 'gerd' : false) ||
      (q.includes('indigestion') || query.includes('بدہضمی') ? d.id === 'indigestion' : false)
    );
  });

  for (const d of matchedDiseases.slice(0, 2)) {
    blocks.push(
      [
        `DIGESTIVE HEALTH RECORD: ${d.name.en} / ${d.name.ur}`,
        `Definition: ${d.definition.en}`,
        `Symptoms: ${d.symptoms.en.join('; ')}`,
        `Causes: ${d.causes.en.join('; ')}`,
        `General Treatment Info: ${d.treatment.en}`,
        `Trigger Foods: ${d.triggerFoods.en.join('; ')}`,
        `Suitable Food Considerations: ${d.suitableFoods.en.join('; ')}`,
        `Emergency Warning Signs: ${d.emergencySigns.en.join('; ')}`,
      ].join('\n')
    );
    sources.push({
      title: d.name.en,
      detail: 'Digestive Health Educational Center',
    });
  }

  const matchedNutrients = NUTRIENT_ARTICLES.filter((a) => {
    const en = a.name.en.toLowerCase();
    return (
      q.includes(a.id.replace('-', ' ')) ||
      q.includes(en) ||
      en.split(/[\s()]+/).some((w) => w.length > 4 && q.includes(w)) ||
      (q.includes('vitamin c') || query.includes('وٹامن سی') ? a.id === 'vit-c' : false) ||
      (q.includes('vitamin d') || query.includes('وٹامن ڈی') ? a.id === 'vit-d' : false) ||
      (q.includes('vitamin a') || query.includes('وٹامن اے') ? a.id === 'vit-a' : false) ||
      (q.includes('vitamin b12') || query.includes('بی12') ? a.id === 'vit-b12' : false) ||
      (q.includes('protein') || query.includes('پروٹین') ? a.id === 'protein' : false) ||
      (q.includes('fiber') || query.includes('فائبر') ? a.id === 'dietary-fiber' : false) ||
      (q.includes('carbohydrate') || query.includes('کاربوہائیڈریٹ') ? a.id === 'carbohydrates' : false) ||
      (q.includes('iron') || query.includes('آئرن') ? a.id === 'iron' : false) ||
      (q.includes('calcium') || query.includes('کیلشیم') ? a.id === 'calcium' : false)
    );
  });

  for (const a of matchedNutrients.slice(0, 2)) {
    blocks.push(
      [
        `NUTRIENT RECORD: ${a.name.en} / ${a.name.ur} (${a.symbolOrUnit})`,
        `Definition: ${a.definition.en}`,
        `Top Food Sources: ${a.foodSources.en.join('; ')}`,
        `Recommended Intake: ${a.recommendedIntake.en}`,
        `Deficiency: ${a.deficiency.en}`,
      ].join('\n')
    );
    sources.push({
      title: a.name.en,
      detail: 'Nutrition Education Center',
    });
  }

  if (q.includes('fiber') || query.includes('فائبر')) {
    const topFiber = [...store.foods]
      .sort((a, b) => (b.nutrition.dietaryFiberG ?? 0) - (a.nutrition.dietaryFiberG ?? 0))
      .slice(0, 6)
      .map((f) => `${f.name.en} (${f.name.ur}): ${f.nutrition.dietaryFiberG}g/100g`);
    blocks.push(`TOP FIBER FOODS IN DATABASE: ${topFiber.join(', ')}`);
  }
  if (q.includes('vitamin c') || query.includes('وٹامن سی')) {
    const topVitC = [...store.foods]
      .sort((a, b) => (b.nutrition.vitCMg ?? 0) - (a.nutrition.vitCMg ?? 0))
      .slice(0, 6)
      .map((f) => `${f.name.en} (${f.name.ur}): ${f.nutrition.vitCMg}mg/100g`);
    blocks.push(`TOP VITAMIN C FOODS IN DATABASE: ${topVitC.join(', ')}`);
  }
  if (q.includes('protein') || query.includes('پروٹین')) {
    const topProt = [...store.foods]
      .sort((a, b) => (b.nutrition.proteinG ?? 0) - (a.nutrition.proteinG ?? 0))
      .slice(0, 6)
      .map((f) => `${f.name.en} (${f.name.ur}): ${f.nutrition.proteinG}g/100g`);
    blocks.push(`TOP PROTEIN FOODS IN DATABASE: ${topProt.join(', ')}`);
  }

  const matchedRecipes = store.recipes.filter(
    (r) =>
      q.includes(r.name.en.toLowerCase()) ||
      r.name.en.toLowerCase().split(/\s+/).some((w) => w.length > 4 && q.includes(w))
  );
  for (const r of matchedRecipes.slice(0, 2)) {
    blocks.push(
      `RECIPE: ${r.name.en} (${r.name.ur}) — ${r.intro.en}. Method: ${r.cookingMethod.en}. Steps: ${r.steps.en.join(' -> ')}`
    );
    sources.push({ title: r.name.en, detail: 'Healthy Recipe Library' });
  }

  return {
    contextText: blocks.join('\n\n---\n\n'),
    sources,
  };
}

export async function generateGroundedAnswer(params: {
  question: string;
  forcedLang?: 'auto' | 'ur' | 'en';
  city?: PakistaniCity;
  history?: { role: 'user' | 'assistant'; text: string }[];
  store: StoreData;
}): Promise<{ reply: string; detectedLang: 'ur' | 'en'; sources: GroundedSource[] }> {
  const ai = getAiClient();
  const detectedLang =
    params.forcedLang === 'ur' || params.forcedLang === 'en'
      ? params.forcedLang
      : detectLanguageFromText(params.question);

  const { contextText, sources } = retrieveVerifiedContext(
    params.question,
    params.store,
    params.city || 'Lahore'
  );

  const langRule =
    detectedLang === 'ur'
      ? 'MANDATORY LANGUAGE: The user asked in Urdu. You MUST respond 100% in clear, natural, respectful Urdu script (اردو). Do NOT switch to English paragraphs or translate the user query back into English. Use natural Pakistani Urdu medical/nutrition phrasing.'
      : 'MANDATORY LANGUAGE: The user asked in English. You MUST respond 100% in clear, friendly, natural English without switching to Urdu.';

  const systemInstruction = [
    'You are DOCTOR & PATIENT AI Assistant, an educational healthcare, digestive health, nutrition, food preparation, recipe, and Pakistani market food price voice assistant.',
    langRule,
    'STRICT ACCURACY RULES:',
    '1. NEVER invent nutrition quantities or market prices. Use ONLY the verified database records supplied below when citing numbers per 100g or PKR prices.',
    '2. If a price record says "Price Unavailable" or no price record is provided, explicitly state that the verified price is currently unavailable rather than guessing.',
    '3. Cite the data source (e.g., USDA FoodData Central) and price Last Updated date when quoting numbers.',
    '4. MEDICAL SAFETY: Never diagnose a disease, never claim food cures a disease, and never prescribe medicines or dosages. Encourage consulting a qualified doctor, and briefly mention urgent warning signs if discussing stomach issues.',
    '5. VOICE-FRIENDLY FORMAT: Write concise, natural spoken sentences (typically 2 to 4 short sentences, no markdown formatting like **, ##, or * bullets) so Text-to-Speech reads cleanly.',
    contextText
      ? `\nVERIFIED DATABASE CONTEXT:\n${contextText}`
      : '\nNo specific database item matched directly; give clear, helpful educational guidance without inventing specific per-100g numbers or live PKR market prices.',
  ].join('\n');

  const historyLines = (params.history || [])
    .slice(-4)
    .map((h) => `${h.role === 'user' ? 'User' : 'Assistant'}: ${h.text}`)
    .join('\n');

  const prompt = historyLines
    ? `Recent conversation:\n${historyLines}\n\nCurrent question: ${params.question}`
    : params.question;

  const primaryModel = params.store.settings.aiModel || 'gemini-4-hydrogen';
  let response;
  try {
    response = await withTransientRetry(() =>
      ai.models.generateContent({
        model: primaryModel,
        contents: prompt,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      })
    );
  } catch (err) {
    if (
      err instanceof GeminiApiError &&
      err.code === 'RESOURCE_EXHAUSTED' &&
      primaryModel !== 'gemini-3.5-flash-lite'
    ) {
      response = await withTransientRetry(() =>
        ai.models.generateContent({
          model: 'gemini-3.5-flash-lite',
          contents: prompt,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
          },
        })
      );
    } else {
      throw err;
    }
  }

  const reply = (response.text || '').trim();
  if (!reply) {
    throw new GeminiApiError('Empty response received from AI model.', 502, 'EMPTY_RESPONSE');
  }

  return { reply, detectedLang, sources };
}

function sanitizeAudioMimeType(rawMime: string | undefined): string {
  const base = (rawMime || 'audio/webm').split(';')[0].trim().toLowerCase();
  const allowed = new Set(['audio/webm', 'audio/mp4', 'audio/ogg', 'audio/wav', 'audio/mpeg', 'audio/aac']);
  if (allowed.has(base)) return base;
  if (base.includes('mp4') || base.includes('m4a')) return 'audio/mp4';
  if (base.includes('ogg')) return 'audio/ogg';
  if (base.includes('wav')) return 'audio/wav';
  return 'audio/webm';
}

export async function transcribeBilingualAudio(
  audioBase64: string,
  mimeType: string
): Promise<{ transcript: string; detectedLang: 'ur' | 'en' }> {
  const v1BetaAi = getV1BetaClient();
  const cleanMime = sanitizeAudioMimeType(mimeType);

  const response = await withTransientRetry(() =>
    v1BetaAi.models.generateContent({
      model: 'gemini-3.5-transcribe',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: cleanMime,
              data: audioBase64,
            },
          },
          {
            text: 'Transcribe the spoken question accurately in the exact language the speaker used. If the user speaks Urdu, write exact Urdu script (اردو) without translating to English. If the user speaks English, write exact English without translating to Urdu. Output ONLY the exact spoken transcript with no commentary. If only background noise or silence is present, output exactly: [NO_SPEECH]',
          },
        ],
      },
    })
  );

  const raw = (response.text || '').trim();
  if (!raw || raw.includes('[NO_SPEECH]')) {
    return { transcript: '', detectedLang: 'en' };
  }

  const transcript = raw.replace(/^["'`]+|["'`]+$/g, '').trim();
  const detectedLang = detectLanguageFromText(transcript);

  return { transcript, detectedLang };
}

function cleanTextForSpeech(text: string): string {
  return text
    .replace(/[*#_`~>]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function synthesizeBilingualSpeech(
  text: string,
  lang: 'ur' | 'en'
): Promise<{ audioBase64: string; mimeType: string }> {
  const ttsAi = getV1BetaClient();
  const cleaned = cleanTextForSpeech(text);
  const clipped = cleaned.length > 900 ? `${cleaned.slice(0, 880)}...` : cleaned;

  const stylePrompt =
    lang === 'ur'
      ? 'Clear, warm, natural Pakistani Urdu speaker pronouncing Urdu words accurately and calmly'
      : 'Clear, warm, professional English healthcare educator voice speaking naturally';

  const response = await withTransientRetry(() =>
    ttsAi.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: clipped,
              speechMetadata: {
                style: stylePrompt,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    })
  );

  const base64Audio =
    response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    throw new GeminiApiError('Speech synthesis returned no audio data.', 502, 'EMPTY_AUDIO');
  }

  return { audioBase64: base64Audio, mimeType: 'audio/wav' };
}
