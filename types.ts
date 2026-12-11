export type Language = 'en' | 'ur';

export interface BilingualText {
  en: string;
  ur: string;
}

export interface BilingualList {
  en: string[];
  ur: string[];
}

export interface FAQItem {
  q: BilingualText;
  a: BilingualText;
}

export interface NutritionFacts {
  servingSize: string;
  state: 'raw' | 'cooked' | 'dried' | 'prepared';
  caloriesKcal: number | null;
  energyKj: number | null;
  waterG: number | null;
  proteinG: number | null;
  carbsG: number | null;
  totalFatG: number | null;
  saturatedFatG: number | null;
  monounsaturatedFatG: number | null;
  polyunsaturatedFatG: number | null;
  transFatG: number | null;
  dietaryFiberG: number | null;
  solubleFiberG: number | null;
  insolubleFiberG: number | null;
  naturalSugarsG: number | null;
  starchG: number | null;
  cholesterolMg: number | null;
  vitAUgRae: number | null;
  vitB1Mg: number | null;
  vitB2Mg: number | null;
  vitB3Mg: number | null;
  vitB5Mg: number | null;
  vitB6Mg: number | null;
  vitB7Ug: number | null;
  vitB9Ug: number | null;
  vitB12Ug: number | null;
  vitCMg: number | null;
  vitDUg: number | null;
  vitEMg: number | null;
  vitKUg: number | null;
  calciumMg: number | null;
  ironMg: number | null;
  magnesiumMg: number | null;
  phosphorusMg: number | null;
  potassiumMg: number | null;
  sodiumMg: number | null;
  zincMg: number | null;
  copperMg: number | null;
  manganeseMg: number | null;
  seleniumUg: number | null;
  dataSource: string;
  lastUpdated: string;
}

export type FoodKind = 'vegetable' | 'fruit' | 'protein' | 'dairy' | 'grain' | 'nuts_seeds';

export interface FoodItem {
  id: string;
  kind: FoodKind;
  category: string;
  categoryUr: string;
  name: BilingualText;
  intro: BilingualText;
  description: BilingualText;
  accentColor: string;
  svgShape: string;
  imageUrl?: string;
  nutrition: NutritionFacts;
  benefits: BilingualList;
  digestiveNotes: BilingualText;
  allergies: BilingualText;
  cookingMethods: BilingualText;
  servingInfo: BilingualText;
  storage: BilingualText;
  foodSafety: BilingualText;
  prepNotes?: {
    peeling: BilingualText;
    cutting: BilingualText;
    cooking: BilingualText;
    storage: BilingualText;
  };
  faqs: FAQItem[];
}

export type PakistaniCity =
  | 'Lahore'
  | 'Karachi'
  | 'Islamabad'
  | 'Rawalpindi'
  | 'Multan'
  | 'Faisalabad'
  | 'Peshawar'
  | 'Quetta'
  | 'Gujranwala'
  | 'Sialkot';

export interface PriceHistoryPoint {
  date: string;
  pricePerKgPkr: number;
}

export interface MarketPriceRecord {
  id: string;
  foodId: string;
  city: PakistaniCity;
  marketName: string;
  pricePerKgPkr: number | null;
  pricePer500gPkr: number | null;
  unitLabel: BilingualText;
  unitPricePkr: number | null;
  lastUpdated: string;
  priceSource: string;
  available: boolean;
  history: PriceHistoryPoint[];
}

export interface RecipeIngredient {
  foodId: string;
  name: BilingualText;
  grams: number;
  displayQty: BilingualText;
}

export interface Recipe {
  id: string;
  category:
    | 'breakfast'
    | 'lunch'
    | 'dinner'
    | 'snacks'
    | 'vegetable'
    | 'fruit'
    | 'protein'
    | 'fiber'
    | 'pakistani'
    | 'balanced';
  name: BilingualText;
  intro: BilingualText;
  imageUrl?: string;
  accentColor: string;
  prepMinutes: number;
  cookMinutes: number;
  difficulty: 'Easy' | 'Medium';
  servings: number;
  servingSize: BilingualText;
  ingredients: RecipeIngredient[];
  steps: BilingualList;
  cookingMethod: BilingualText;
  foodSafety: BilingualText;
}

export interface DiseaseInfo {
  id: string;
  name: BilingualText;
  organFocus: 'stomach' | 'esophagus' | 'duodenum' | 'intestines';
  intro: BilingualText;
  definition: BilingualText;
  symptoms: BilingualList;
  causes: BilingualList;
  riskFactors: BilingualList;
  diagnosis: BilingualText;
  treatment: BilingualText;
  nutritionConsiderations: BilingualText;
  triggerFoods: BilingualList;
  suitableFoods: BilingualList;
  lifestyle: BilingualText;
  prevention: BilingualText;
  whenToSeeDoctor: BilingualList;
  emergencySigns: BilingualList;
  faqs: FAQItem[];
}

export interface NutrientArticle {
  id: string;
  group: 'intro' | 'macronutrient' | 'vitamin' | 'mineral';
  name: BilingualText;
  symbolOrUnit: string;
  definition: BilingualText;
  functions: BilingualList;
  importance: BilingualText;
  benefits: BilingualList;
  foodSources: BilingualList;
  animalSources?: BilingualList;
  plantSources?: BilingualList;
  subtypes?: { title: BilingualText; detail: BilingualText }[];
  deficiency: BilingualText;
  excessIntake: BilingualText;
  recommendedIntake: BilingualText;
  faqs: FAQItem[];
}

export interface DoctorProfile {
  id: string;
  name: BilingualText;
  category:
    | 'General Physician'
    | 'Gastroenterologist'
    | 'Nutritionist'
    | 'Cardiologist'
    | 'Dermatologist'
    | 'Child Specialist';
  categoryUr: string;
  qualification: string;
  experienceYears: number;
  city: PakistaniCity;
  clinic: BilingualText;
  bio: BilingualText;
  consultationFeePkr: number;
  availability: BilingualText;
  verifiedCredentials: boolean;
  rating: number;
  reviewCount: number;
  reviews: { author: string; date: string; comment: BilingualText; rating: number }[];
}

export interface PatientAppointment {
  id: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  reason: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
}

export interface PatientRecord {
  id: string;
  title: string;
  type: 'Report' | 'Prescription' | 'History';
  date: string;
  doctor: string;
  notes: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: 'patient' | 'admin';
  city: PakistaniCity;
  age?: number;
  bloodGroup?: string;
  allergies?: string;
  medicalHistory?: string;
  savedArticles: string[];
  savedRecipes: string[];
  appointments: PatientAppointment[];
  records: PatientRecord[];
}

export interface EducationArticle {
  id: string;
  category: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  body: BilingualText;
  readMinutes: number;
  publishedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
