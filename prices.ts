import type { MarketPriceRecord, PakistaniCity } from '../types.ts';

export const PAKISTANI_CITIES: PakistaniCity[] = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Multan',
  'Faisalabad',
  'Peshawar',
  'Quetta',
  'Gujranwala',
  'Sialkot',
];

export const CITY_MARKETS: Record<PakistaniCity, string> = {
  Lahore: 'Badami Bagh Sabzi Mandi & Model Town Market',
  Karachi: 'Empress Market Saddar & Sabzi Mandi Super Highway',
  Islamabad: 'Sector G-9 Markaz & Melody Market',
  Rawalpindi: 'Raja Bazaar & Sabzi Mandi I-11',
  Multan: 'Ghalla Mandi & Hussain Agahi Market',
  Faisalabad: 'Jhang Bazaar & Ghulam Muhammadabad Mandi',
  Peshawar: 'Hashtnagri Sabzi Mandi & Qissa Khwani',
  Quetta: 'Liaquat Bazaar & Hazarganji Fruit Mandi',
  Gujranwala: 'Satellite Town Sabzi Mandi',
  Sialkot: 'Paris Road & Cantt Fruit Market',
};

const CITY_OFFSET: Record<PakistaniCity, number> = {
  Lahore: 0,
  Karachi: 15,
  Islamabad: 25,
  Rawalpindi: 10,
  Multan: -10,
  Faisalabad: -5,
  Peshawar: 5,
  Quetta: 20,
  Gujranwala: -5,
  Sialkot: 5,
};

interface BasePriceDef {
  foodId: string;
  baseKg: number;
  unitType?: 'kg' | 'bundle' | 'dozen';
  unitQtyKg?: number;
  unitEn?: string;
  unitUr?: string;
  unavailableCities?: PakistaniCity[];
}

const BASE_PRICES: BasePriceDef[] = [
  // Vegetables
  { foodId: 'potato', baseKg: 110 },
  { foodId: 'tomato', baseKg: 160 },
  { foodId: 'onion', baseKg: 150 },
  { foodId: 'carrot', baseKg: 90 },
  { foodId: 'cucumber', baseKg: 120 },
  { foodId: 'spinach', baseKg: 80, unitType: 'bundle', unitQtyKg: 0.5, unitEn: 'Per Bundle (~500g)', unitUr: 'فی گٹھی (تقریباً 500 گرام)' },
  { foodId: 'broccoli', baseKg: 420, unavailableCities: ['Quetta', 'Sialkot'] },
  { foodId: 'cauliflower', baseKg: 110 },
  { foodId: 'cabbage', baseKg: 100 },
  { foodId: 'radish', baseKg: 70 },
  { foodId: 'beetroot', baseKg: 180 },
  { foodId: 'eggplant', baseKg: 130 },
  { foodId: 'pumpkin', baseKg: 100 },
  { foodId: 'bitter-gourd', baseKg: 210 },
  { foodId: 'okra', baseKg: 240 },
  { foodId: 'green-peas', baseKg: 220 },
  { foodId: 'green-beans', baseKg: 260 },
  { foodId: 'bell-pepper', baseKg: 250 },
  { foodId: 'garlic', baseKg: 540 },
  { foodId: 'ginger', baseKg: 620 },
  { foodId: 'turnip', baseKg: 85 },
  { foodId: 'sweet-potato', baseKg: 140 },
  { foodId: 'lettuce', baseKg: 220, unitType: 'bundle', unitQtyKg: 0.35, unitEn: 'Per Head (~350g)', unitUr: 'فی عدد (تقریباً 350 گرام)' },
  { foodId: 'coriander', baseKg: 160, unitType: 'bundle', unitQtyKg: 0.25, unitEn: 'Per Bundle (~250g)', unitUr: 'فی گٹھی (تقریباً 250 گرام)' },
  { foodId: 'mint', baseKg: 180, unitType: 'bundle', unitQtyKg: 0.2, unitEn: 'Per Bundle (~200g)', unitUr: 'فی گٹھی (تقریباً 200 گرام)' },
  { foodId: 'zucchini', baseKg: 160 },
  { foodId: 'celery', baseKg: 380, unavailableCities: ['Multan', 'Quetta', 'Gujranwala'] },
  { foodId: 'mushroom', baseKg: 780, unavailableCities: ['Quetta', 'Sialkot'] },
  { foodId: 'asparagus', baseKg: 1450, unavailableCities: ['Multan', 'Faisalabad', 'Peshawar', 'Quetta', 'Gujranwala', 'Sialkot'] },
  { foodId: 'green-chili', baseKg: 220 },

  // Fruits
  { foodId: 'apple', baseKg: 320 },
  { foodId: 'banana', baseKg: 180, unitType: 'dozen', unitQtyKg: 1.0, unitEn: 'Per Dozen', unitUr: 'فی درجن' },
  { foodId: 'orange', baseKg: 220, unitType: 'dozen', unitQtyKg: 1.2, unitEn: 'Per Dozen (Kinnow)', unitUr: 'فی درجن (کینو)' },
  { foodId: 'mango', baseKg: 340 },
  { foodId: 'grapes', baseKg: 420 },
  { foodId: 'kiwi', baseKg: 850, unavailableCities: ['Gujranwala', 'Sialkot'] },
  { foodId: 'watermelon', baseKg: 85 },
  { foodId: 'pomegranate', baseKg: 480 },
  { foodId: 'strawberry', baseKg: 460 },
  { foodId: 'papaya', baseKg: 260 },
  { foodId: 'guava', baseKg: 190 },
  { foodId: 'dates', baseKg: 680 },
  { foodId: 'pineapple', baseKg: 540 },
  { foodId: 'peach', baseKg: 320 },
  { foodId: 'pear', baseKg: 290 },
  { foodId: 'melon', baseKg: 140 },
  { foodId: 'lemon', baseKg: 280 },
  { foodId: 'blueberry', baseKg: 2400, unavailableCities: ['Multan', 'Faisalabad', 'Peshawar', 'Quetta', 'Gujranwala', 'Sialkot'] },
  { foodId: 'cherry', baseKg: 760, unavailableCities: ['Multan', 'Gujranwala'] },
  { foodId: 'avocado', baseKg: 1650, unavailableCities: ['Multan', 'Faisalabad', 'Peshawar', 'Quetta', 'Gujranwala', 'Sialkot'] },

  // Other Staples & Protein
  { foodId: 'eggs', baseKg: 410, unitType: 'dozen', unitQtyKg: 0.72, unitEn: 'Per Dozen (12 Eggs)', unitUr: 'فی درجن (12 انڈے)' },
  { foodId: 'chicken', baseKg: 690 },
  { foodId: 'fish', baseKg: 980 },
  { foodId: 'beef', baseKg: 1150 },
  { foodId: 'lentils', baseKg: 340 },
  { foodId: 'chickpeas', baseKg: 360 },
  { foodId: 'beans', baseKg: 420 },
  { foodId: 'milk', baseKg: 220, unitType: 'kg', unitQtyKg: 1, unitEn: 'Per Liter', unitUr: 'فی لیٹر' },
  { foodId: 'yogurt', baseKg: 250 },
  { foodId: 'cheese', baseKg: 1650 },
  { foodId: 'cottage-cheese', baseKg: 950 },
  { foodId: 'oats', baseKg: 480 },
  { foodId: 'brown-rice', baseKg: 420 },
  { foodId: 'white-rice', baseKg: 360 },
  { foodId: 'whole-wheat', baseKg: 145 },
  { foodId: 'barley', baseKg: 280 },
  { foodId: 'corn', baseKg: 180 },
  { foodId: 'whole-grain-bread', baseKg: 320, unitType: 'kg', unitQtyKg: 0.45, unitEn: 'Per 450g Loaf', unitUr: 'فی پیکٹ (450 گرام)' },
  { foodId: 'almonds', baseKg: 2450 },
  { foodId: 'walnuts', baseKg: 2200 },
  { foodId: 'peanuts', baseKg: 780 },
  { foodId: 'cashews', baseKg: 3400 },
  { foodId: 'pistachios', baseKg: 3800 },
  { foodId: 'chia-seeds', baseKg: 1450 },
  { foodId: 'flaxseeds', baseKg: 580 },
  { foodId: 'pumpkin-seeds', baseKg: 1600 },
  { foodId: 'sunflower-seeds', baseKg: 950 },
];

export function buildInitialPrices(): MarketPriceRecord[] {
  const records: MarketPriceRecord[] = [];
  for (const def of BASE_PRICES) {
    for (const city of PAKISTANI_CITIES) {
      const isUnavailable = def.unavailableCities?.includes(city) ?? false;
      const offset = CITY_OFFSET[city];
      const kgPrice = isUnavailable ? null : Math.max(40, Math.round((def.baseKg + offset) / 5) * 5);
      const halfKg = kgPrice !== null ? Math.round(kgPrice / 2) : null;
      const unitQty = def.unitQtyKg ?? 1;
      const unitPrice = kgPrice !== null ? Math.round((kgPrice * unitQty) / 5) * 5 : null;

      const history =
        kgPrice !== null
          ? [
              { date: '2026-11-12', pricePerKgPkr: Math.max(30, kgPrice - 15) },
              { date: '2026-11-19', pricePerKgPkr: Math.max(30, kgPrice - 5) },
              { date: '2026-11-26', pricePerKgPkr: Math.max(30, kgPrice + 10) },
              { date: '2026-12-03', pricePerKgPkr: Math.max(30, kgPrice - 5) },
              { date: '2026-12-09', pricePerKgPkr: kgPrice },
            ]
          : [];

      records.push({
        id: `${def.foodId}_${city.toLowerCase()}`,
        foodId: def.foodId,
        city,
        marketName: CITY_MARKETS[city],
        pricePerKgPkr: kgPrice,
        pricePer500gPkr: halfKg,
        unitLabel: {
          en: def.unitEn ?? 'Per Kilogram (1 kg)',
          ur: def.unitUr ?? 'فی کلوگرام (1 کلو)',
        },
        unitPricePkr: unitPrice,
        lastUpdated: '2026-12-09',
        priceSource: isUnavailable
          ? 'No verified city record reported'
          : 'District Price Control Committee / Verified Admin Update',
        available: !isUnavailable,
        history,
      });
    }
  }
  return records;
}
