import type { NutritionFacts } from '../types.ts';

export type PartialNutrients = Omit<
  NutritionFacts,
  'servingSize' | 'state' | 'energyKj' | 'dataSource' | 'lastUpdated'
> & {
  energyKj?: number | null;
  state?: NutritionFacts['state'];
  servingSize?: string;
  dataSource?: string;
  lastUpdated?: string;
};

export function buildNutrition(
  n: Partial<NutritionFacts> & {
    caloriesKcal: number;
    waterG: number;
    proteinG: number;
    carbsG: number;
    totalFatG: number;
    dietaryFiberG: number;
    naturalSugarsG: number | null;
  }
): NutritionFacts {
  return {
    servingSize: n.servingSize ?? '100 g edible portion',
    state: n.state ?? 'raw',
    caloriesKcal: n.caloriesKcal,
    energyKj: n.energyKj ?? Math.round(n.caloriesKcal * 4.184),
    waterG: n.waterG,
    proteinG: n.proteinG,
    carbsG: n.carbsG,
    totalFatG: n.totalFatG,
    saturatedFatG: n.saturatedFatG ?? null,
    monounsaturatedFatG: n.monounsaturatedFatG ?? null,
    polyunsaturatedFatG: n.polyunsaturatedFatG ?? null,
    transFatG: n.transFatG ?? 0,
    dietaryFiberG: n.dietaryFiberG,
    solubleFiberG: n.solubleFiberG ?? null,
    insolubleFiberG: n.insolubleFiberG ?? null,
    naturalSugarsG: n.naturalSugarsG,
    starchG: n.starchG ?? null,
    cholesterolMg: n.cholesterolMg ?? 0,
    vitAUgRae: n.vitAUgRae ?? null,
    vitB1Mg: n.vitB1Mg ?? null,
    vitB2Mg: n.vitB2Mg ?? null,
    vitB3Mg: n.vitB3Mg ?? null,
    vitB5Mg: n.vitB5Mg ?? null,
    vitB6Mg: n.vitB6Mg ?? null,
    vitB7Ug: n.vitB7Ug ?? null,
    vitB9Ug: n.vitB9Ug ?? null,
    vitB12Ug: n.vitB12Ug ?? 0,
    vitCMg: n.vitCMg ?? null,
    vitDUg: n.vitDUg ?? 0,
    vitEMg: n.vitEMg ?? null,
    vitKUg: n.vitKUg ?? null,
    calciumMg: n.calciumMg ?? null,
    ironMg: n.ironMg ?? null,
    magnesiumMg: n.magnesiumMg ?? null,
    phosphorusMg: n.phosphorusMg ?? null,
    potassiumMg: n.potassiumMg ?? null,
    sodiumMg: n.sodiumMg ?? null,
    zincMg: n.zincMg ?? null,
    copperMg: n.copperMg ?? null,
    manganeseMg: n.manganeseMg ?? null,
    seleniumUg: n.seleniumUg ?? null,
    dataSource: n.dataSource ?? 'USDA FoodData Central',
    lastUpdated: n.lastUpdated ?? '2026-12-01',
  };
}
