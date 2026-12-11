import type {
  DoctorProfile,
  EducationArticle,
  Recipe,
  BilingualText,
} from '../types.ts';

export const FOOD_PREP_STEPS: {
  step: number;
  title: BilingualText;
  summary: BilingualText;
  safetyNote: BilingualText;
  svgIcon: string;
}[] = [
  {
    step: 1,
    title: { en: 'Selection', ur: 'مرحلہ 1: انتخاب' },
    summary: {
      en: 'Choose firm, vibrant, unbruised fresh produce with natural aroma and intact skin; avoid moldy or wilted items.',
      ur: 'تازہ، مضبوط، چمکدار رنگت اور داغ دھبوں سے پاک سبزیاں اور پھل منتخب کریں؛ باسی یا پھپھوندی لگی اشیاء نہ خریدیں۔',
    },
    safetyNote: {
      en: 'Inspect stems and undersides carefully in market baskets.',
      ur: 'خریداری کے وقت سبزیوں اور پھلوں کی نچلی سطح اور ڈنٹھل ضرور چیک کریں۔',
    },
    svgIcon: 'select',
  },
  {
    step: 2,
    title: { en: 'Washing', ur: 'مرحلہ 2: دھونا' },
    summary: {
      en: 'Rinse thoroughly under clean, cool running water while rubbing gently with clean hands or a dedicated vegetable brush.',
      ur: 'صاف بہتے پانی کے نیچے ہاتھوں یا سبزیوں والے برش سے اچھی طرح دھوئیں۔',
    },
    safetyNote: {
      en: 'Never wash fruits or vegetables with household soap, bleach, or chemical detergents.',
      ur: 'پھلوں اور سبزیوں کو دھونے کے لیے کبھی صابن، سرف یا کیمیائی ڈیٹرجنٹ استعمال نہ کریں۔',
    },
    svgIcon: 'wash',
  },
  {
    step: 3,
    title: { en: 'Cleaning', ur: 'مرحلہ 3: صفائی' },
    summary: {
      en: 'Trim away dry roots, damaged spots, wilted outer leaves, and trapped soil on a sanitized cutting board.',
      ur: 'صاف کٹنگ بورڈ پر خراب حصے، خشک جڑیں، سوکھے پتے اور مٹی صاف کر لیں۔',
    },
    safetyNote: {
      en: 'Keep produce cutting boards strictly separate from raw meat/poultry boards.',
      ur: 'سبزیوں کا کٹنگ بورڈ کچے گوشت کے بورڈ سے ہمیشہ الگ رکھیں۔',
    },
    svgIcon: 'clean',
  },
  {
    step: 4,
    title: { en: 'Peeling', ur: 'مرحلہ 4: چھیلنا' },
    summary: {
      en: 'Peel thick skins (onion, garlic, mango, banana, winter squash) or keep edible washed skins (apple, cucumber, potato) for extra fiber.',
      ur: 'موٹے یا ناقابلِ خورد چھلکے (پیاز، لہسن، آم، کیلا) اتار دیں؛ جبکہ سیب، کھیرا اور آلو اچھی طرح دھو کر چھلکے سمیت بھی کھائے جا سکتے ہیں۔',
    },
    safetyNote: {
      en: 'Always wash produce BEFORE peeling so knives do not drag surface dirt inward.',
      ur: 'چھیلنے سے پہلے ہمیشہ دھوئیں تاکہ چھری سے بیرونی مٹی اندر نہ جائے۔',
    },
    svgIcon: 'peel',
  },
  {
    step: 5,
    title: { en: 'Cutting', ur: 'مرحلہ 5: کٹائی' },
    summary: {
      en: 'Cut into uniform bite-sized cubes, florets, or slices so cooking proceeds evenly without overcooking delicate vitamins.',
      ur: 'یکساں سائز کے ٹکڑوں میں کاٹیں تاکہ کھانا برابر پکے اور وٹامنز زیادہ دیر آنچ پر ضائع نہ ہوں۔',
    },
    safetyNote: {
      en: 'Use a sharp clean knife and stable board with curled fingertips.',
      ur: 'صاف تیز چھری اور مضبوط تختے پر احتیاط سے کاٹیں۔',
    },
    svgIcon: 'cut',
  },
  {
    step: 6,
    title: { en: 'Cooking', ur: 'مرحلہ 6: پکائی' },
    summary: {
      en: 'Prefer steaming, boiling, baking, roasting, grilling, or quick stir-frying with minimal oil over deep frying.',
      ur: 'زیادہ تیل میں تلنے کے بجائے بھاپ، ابالنے، بیکنگ، گرلنگ یا کم تیل میں ہلکی بھنائی کا طریقہ اپنائیں۔',
    },
    safetyNote: {
      en: 'Cook poultry/meats to safe internal temperatures (74°C poultry).',
      ur: 'مرغی اور گوشت کو اندر تک اچھی طرح گلائیں۔',
    },
    svgIcon: 'cook',
  },
  {
    step: 7,
    title: { en: 'Serving', ur: 'مرحلہ 7: پیشکش' },
    summary: {
      en: 'Pair vegetables, whole grains, and lean proteins on a balanced plate; add fresh lemon or herbs instead of heavy salt.',
      ur: 'متوازن پلیٹ میں سبزیوں، ثابت اناج اور پروٹین کو یکجا کریں؛ نمک کے بجائے لیموں اور ہرا دھنیا استعمال کریں۔',
    },
    safetyNote: {
      en: 'Serve cooked dishes hot and chilled salads fresh.',
      ur: 'پکا ہوا کھانا تازہ اور گرم پیش کریں۔',
    },
    svgIcon: 'serve',
  },
  {
    step: 8,
    title: { en: 'Storage', ur: 'مرحلہ 8: حفاظت' },
    summary: {
      en: 'Store raw potatoes/onions/garlic in cool dry baskets, leafy greens in crisper drawers, and refrigerate cooked leftovers within 1–2 hours.',
      ur: 'آلو، پیاز اور لہسن کو خشک ہوادار جگہ جبکہ پتوں والی سبزیوں کو فریج میں رکھیں؛ پکا ہوا کھانا 2 گھنٹے کے اندر فریج میں رکھ دیں۔',
    },
    safetyNote: {
      en: 'Consume refrigerated cooked meals within 2–4 days and reheat thoroughly once.',
      ur: 'فریج میں رکھا پکا ہوا کھانا 2 سے 4 دن میں صرف ایک بار اچھی طرح گرم کر کے استعمال کریں۔',
    },
    svgIcon: 'store',
  },
];

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: 'palak-chicken-brown-rice',
    category: 'balanced',
    name: { en: 'Palak Chicken & Brown Rice Bowl', ur: 'پالک چکن اور براؤن چاول باؤل' },
    intro: {
      en: 'High-protein, iron- and folate-rich balanced Pakistani meal cooked with minimal oil and fresh spinach.',
      ur: 'کم تیل میں پکایا گیا پروٹین، آئرن اور فولیٹ سے بھرپور متوازن پاکستانی کھانا۔',
    },
    imageUrl: '/src/assets/images/healthy_pakistani_meal_1796912001352.jpg',
    accentColor: '#15803D',
    prepMinutes: 15,
    cookMinutes: 25,
    difficulty: 'Easy',
    servings: 2,
    servingSize: { en: '1 balanced bowl (~380 g)', ur: '1 متوازن پیالہ (تقریباً 380 گرام)' },
    ingredients: [
      { foodId: 'chicken', name: { en: 'Skinless Chicken Breast', ur: 'مرغی کا سینہ (بغیر کھال)' }, grams: 220, displayQty: { en: '220 g diced', ur: '220 گرام بوٹیاں' } },
      { foodId: 'spinach', name: { en: 'Fresh Spinach (Palak)', ur: 'تازہ پالک' }, grams: 200, displayQty: { en: '200 g washed leaves', ur: '200 گرام دھلے پتے' } },
      { foodId: 'brown-rice', name: { en: 'Cooked Brown Rice', ur: 'ابلے براؤن چاول' }, grams: 240, displayQty: { en: '240 g cooked', ur: '240 گرام پکے چاول' } },
      { foodId: 'tomato', name: { en: 'Tomato', ur: 'ٹماٹر' }, grams: 100, displayQty: { en: '1 medium (100 g)', ur: '1 درمیانہ (100 گرام)' } },
      { foodId: 'onion', name: { en: 'Onion', ur: 'پیاز' }, grams: 60, displayQty: { en: '1 small (60 g)', ur: '1 چھوٹی (60 گرام)' } },
      { foodId: 'garlic', name: { en: 'Garlic & Ginger', ur: 'لہسن' }, grams: 10, displayQty: { en: '10 g minced', ur: '10 گرام پسا ہوا' } },
    ],
    steps: {
      en: [
        'Wash spinach leaves thoroughly in clean running water, chop roughly, and wash/dice tomatoes and onions.',
        'Sauté sliced onion and minced garlic in 1 tablespoon oil until translucent.',
        'Add diced chicken breast, turmeric, cumin, and chopped tomato; cook 10–12 minutes until chicken is cooked through (74°C).',
        'Fold in fresh spinach and steam covered for 4 minutes until wilted and bright green.',
        'Serve hot over steamed brown basmati rice with a squeeze of fresh lemon to boost plant iron absorption.',
      ],
      ur: [
        'پالک کے پتوں کو صاف بہتے پانی سے اچھی طرح دھو لیں اور ٹماٹر و پیاز کاٹ لیں۔',
        'ایک کھانے کے چمچ تیل میں پیاز اور لہسن ہلکا سنہری ہونے تک بھونیں۔',
        'مرغی کی بوٹیاں، ہلدی، زیرہ اور ٹماٹر شامل کر کے 10 تا 12 منٹ تک اچھی طرح گلائیں۔',
        'اب کٹی ہوئی پالک ڈال کر ڈھک دیں اور 4 منٹ دم پر پکائیں۔',
        'گرم براؤن چاول کے ساتھ پیش کریں اور آئرن کے بہتر جذب کے لیے چند قطرے لیموں نچوڑ لیں۔',
      ],
    },
    cookingMethod: { en: 'Gentle simmering & steaming with minimal oil', ur: 'کم تیل میں ہلکی آنچ اور بھاپ پر پکائی' },
    foodSafety: { en: 'Use separate cutting boards for raw chicken and spinach; cook chicken to 74°C.', ur: 'کچے چکن اور سبزی کے لیے الگ بورڈ استعمال کریں اور چکن مکمل پکائیں۔' },
  },
  {
    id: 'oats-banana-chia-porridge',
    category: 'breakfast',
    name: { en: 'Oats, Banana & Soaked Chia Porridge', ur: 'اوٹس، کیلے اور چیا سیڈز کا دلیہ' },
    intro: {
      en: 'Soothing, high-soluble-fiber breakfast gentle on gastritis and supportive for steady morning energy.',
      ur: 'معدے کے لیے نرم، حل پذیر فائبر سے بھرپور اور صبح کی پائیدار توانائی دینے والا ناشتہ۔',
    },
    accentColor: '#D97706',
    prepMinutes: 5,
    cookMinutes: 8,
    difficulty: 'Easy',
    servings: 1,
    servingSize: { en: '1 warm bowl (~320 g)', ur: '1 پیالہ (تقریباً 320 گرام)' },
    ingredients: [
      { foodId: 'oats', name: { en: 'Rolled Oats', ur: 'اوٹس' }, grams: 45, displayQty: { en: '45 g (1/2 cup)', ur: '45 گرام (آدھا کپ)' } },
      { foodId: 'milk', name: { en: 'Milk', ur: 'دودھ' }, grams: 200, displayQty: { en: '200 ml', ur: '200 ملی لیٹر' } },
      { foodId: 'banana', name: { en: 'Ripe Banana', ur: 'پکا کیلا' }, grams: 100, displayQty: { en: '1 small banana (100 g)', ur: '1 چھوٹا کیلا (100 گرام)' } },
      { foodId: 'chia-seeds', name: { en: 'Pre-soaked Chia Seeds', ur: 'بھگوئے ہوئے چیا سیڈز' }, grams: 10, displayQty: { en: '10 g soaked', ur: '10 گرام (بھگوئے ہوئے)' } },
      { foodId: 'almonds', name: { en: 'Slivered Almonds', ur: 'بادام' }, grams: 12, displayQty: { en: '12 g (~10 almonds)', ur: '12 گرام (تقریباً 10 بادام)' } },
    ],
    steps: {
      en: [
        'Soak chia seeds in 60 ml warm water or milk for 15 minutes until gelled.',
        'Simmer rolled oats with milk over medium-low heat for 6–8 minutes, stirring until creamy.',
        'Transfer to a bowl and top with sliced ripe banana, soaked chia gel, and slivered almonds.',
      ],
      ur: [
        'چیا سیڈز کو 15 منٹ تک تھوڑے پانی یا دودھ میں بھگو کر پھولنے دیں۔',
        'اوٹس کو دودھ میں 6 سے 8 منٹ ہلکی آنچ پر پکا کر نرم دلیہ بنا لیں۔',
        'پیالے میں نکال کر کٹا ہوا کیلا، بھگوئے چیا سیڈز اور بادام شامل کر کے پیش کریں۔',
      ],
    },
    cookingMethod: { en: 'Gentle stovetop simmering', ur: 'ہلکی آنچ پر پکائی' },
    foodSafety: { en: 'Always soak chia seeds completely before mixing and eating.', ur: 'چیا سیڈز کو کھانے سے پہلے ہمیشہ مکمل بھگوئیں۔' },
  },
  {
    id: 'moong-masoor-dal-tadka',
    category: 'pakistani',
    name: { en: 'Gentle Masoor Dal & Cumin Rice', ur: 'ہلکی مسور دال اور زیرہ چاول' },
    intro: {
      en: 'Classic Pakistani protein- and fiber-rich lentil meal prepared gently without heavy fried ghee.',
      ur: 'پروٹین اور فائبر سے بھرپور روایتی پاکستانی دال چاول، کم تیل اور ہلکے مصالحوں کے ساتھ۔',
    },
    accentColor: '#CA8A04',
    prepMinutes: 15,
    cookMinutes: 25,
    difficulty: 'Easy',
    servings: 2,
    servingSize: { en: '1 plate (~350 g)', ur: '1 پلیٹ (تقریباً 350 گرام)' },
    ingredients: [
      { foodId: 'lentils', name: { en: 'Cooked Lentils (Masoor)', ur: 'مسور کی دال' }, grams: 240, displayQty: { en: '240 g cooked', ur: '240 گرام پکی دال' } },
      { foodId: 'white-rice', name: { en: 'Boiled White Rice', ur: 'ابلے چاول' }, grams: 240, displayQty: { en: '240 g cooked', ur: '240 گرام پکے چاول' } },
      { foodId: 'tomato', name: { en: 'Tomato', ur: 'ٹماٹر' }, grams: 80, displayQty: { en: '80 g chopped', ur: '80 گرام کٹا ہوا' } },
      { foodId: 'ginger', name: { en: 'Fresh Ginger', ur: 'ادرک' }, grams: 8, displayQty: { en: '8 g julienned', ur: '8 گرام باریک' } },
      { foodId: 'coriander', name: { en: 'Fresh Coriander', ur: 'ہرا دھنیا' }, grams: 15, displayQty: { en: '15 g chopped', ur: '15 گرام' } },
    ],
    steps: {
      en: [
        'Rinse and soak lentils for 30 minutes, then simmer with turmeric, chopped tomato, and water until creamy.',
        'Temper gently with 1 teaspoon oil, cumin seeds, and fresh ginger—avoiding heavy red chili.',
        'Serve over steamed cumin rice garnished with washed fresh coriander.',
      ],
      ur: [
        'دال کو دھو کر 30 منٹ بھگوئیں اور ہلدی و ٹماٹر کے ساتھ نرم ہونے تک پکائیں۔',
        'ایک چائے کے چمچ تیل میں زیرہ اور ادرک کا ہلکا تڑکا لگائیں۔',
        'سادہ ابلے چاول اور ہرے دھنیے کے ساتھ پیش کریں۔',
      ],
    },
    cookingMethod: { en: 'Soaking + slow simmering', ur: 'بھگو کر ہلکی آنچ پر پکائی' },
    foodSafety: { en: 'Refrigerate leftover cooked rice promptly within 1 hour.', ur: 'بچے ہوئے پکے چاول 1 گھنٹے کے اندر فریج میں رکھیں۔' },
  },
  {
    id: 'grilled-fish-broccoli-carrots',
    category: 'dinner',
    name: { en: 'Lemon-Cumin Baked Fish & Steamed Vegetables', ur: 'لیموں زیرہ بیکڈ مچھلی اور بھاپ سبزیاں' },
    intro: {
      en: 'Light, omega-3-rich dinner paired with vitamin-C-dense steamed broccoli and carrots.',
      ur: 'اومیگا 3 اور پروٹین سے بھرپور ہلکا رات کا کھانا، بھاپ میں پکی بروکلی اور گاجر کے ساتھ۔',
    },
    accentColor: '#0284C7',
    prepMinutes: 12,
    cookMinutes: 18,
    difficulty: 'Easy',
    servings: 2,
    servingSize: { en: '1 dinner plate (~320 g)', ur: '1 پلیٹ (تقریباً 320 گرام)' },
    ingredients: [
      { foodId: 'fish', name: { en: 'Fish Fillet', ur: 'مچھلی کا ٹکڑا' }, grams: 240, displayQty: { en: '240 g fillet', ur: '240 گرام' } },
      { foodId: 'broccoli', name: { en: 'Broccoli Florets', ur: 'بروکلی' }, grams: 160, displayQty: { en: '160 g florets', ur: '160 گرام' } },
      { foodId: 'carrot', name: { en: 'Carrots', ur: 'گاجر' }, grams: 140, displayQty: { en: '140 g sliced', ur: '140 گرام' } },
      { foodId: 'potato', name: { en: 'Boiled Potato', ur: 'ابلا آلو' }, grams: 140, displayQty: { en: '140 g', ur: '140 گرام' } },
      { foodId: 'lemon', name: { en: 'Lemon Juice', ur: 'لیموں' }, grams: 20, displayQty: { en: '20 g fresh juice', ur: '20 گرام رس' } },
    ],
    steps: {
      en: [
        'Brush fish fillets with 1 tsp olive oil, cumin, turmeric, and lemon; bake or grill 12–15 min until flaky.',
        'Steam sliced carrots and broccoli florets for 5 minutes until bright and fork-tender.',
        'Serve alongside boiled baby potatoes garnished with fresh herbs.',
      ],
      ur: [
        'مچھلی پر ہلکا تیل، زیرہ، ہلدی اور لیموں لگا کر 12 تا 15 منٹ بیک یا گرل کریں۔',
        'گاجر اور بروکلی کو 5 منٹ بھاپ میں نرم کریں۔',
        'ابلے ہوئے آلو کے ساتھ ہلکی اور متوازن غذا کے طور پر پیش کریں۔',
      ],
    },
    cookingMethod: { en: 'Baking + vegetable steaming', ur: 'بیکنگ اور بھاپ میں پکائی' },
    foodSafety: { en: 'Verify fish is opaque and flakes easily; check carefully for bones.', ur: 'مچھلی کو اندر تک پکائیں اور کھاتے وقت کانٹوں کا خیال رکھیں۔' },
  },
  {
    id: 'chana-kachumber-fiber-salad',
    category: 'fiber',
    name: { en: 'Chickpea & Kachumber Fiber Salad', ur: 'چنا اور کچومر فائبر سلاد' },
    intro: {
      en: 'Refreshing protein- and fiber-rich lunch bowl with cucumber, tomato, bell pepper, mint, and yogurt.',
      ur: 'چنے، کھیرے، ٹماٹر، شملہ مرچ اور پودینے سے بنا پروٹین اور فائبر سے بھرپور دوپہر کا سلاد۔',
    },
    accentColor: '#16A34A',
    prepMinutes: 15,
    cookMinutes: 0,
    difficulty: 'Easy',
    servings: 2,
    servingSize: { en: '1 bowl (~320 g)', ur: '1 پیالہ (تقریباً 320 گرام)' },
    ingredients: [
      { foodId: 'chickpeas', name: { en: 'Boiled Chickpeas', ur: 'ابلے چنے' }, grams: 180, displayQty: { en: '180 g boiled', ur: '180 گرام' } },
      { foodId: 'cucumber', name: { en: 'Cucumber', ur: 'کھیرا' }, grams: 140, displayQty: { en: '140 g diced', ur: '140 گرام' } },
      { foodId: 'tomato', name: { en: 'Tomato', ur: 'ٹماٹر' }, grams: 120, displayQty: { en: '120 g diced', ur: '120 گرام' } },
      { foodId: 'bell-pepper', name: { en: 'Bell Pepper', ur: 'شملہ مرچ' }, grams: 80, displayQty: { en: '80 g diced', ur: '80 گرام' } },
      { foodId: 'yogurt', name: { en: 'Plain Yogurt', ur: 'سادہ دہی' }, grams: 100, displayQty: { en: '100 g', ur: '100 گرام' } },
      { foodId: 'mint', name: { en: 'Fresh Mint', ur: 'پودینہ' }, grams: 10, displayQty: { en: '10 g chopped', ur: '10 گرام' } },
    ],
    steps: {
      en: [
        'Wash cucumber, tomatoes, bell pepper, and mint leaves thoroughly under running water.',
        'Dice vegetables evenly and toss with drained boiled chickpeas.',
        'Whisk plain yogurt with chopped mint and cumin, drizzle lightly, and serve chilled.',
      ],
      ur: [
        'کھیرا، ٹماٹر، شملہ مرچ اور پودینے کو صاف بہتے پانی سے اچھی طرح دھوئیں۔',
        'سبزیوں کو چھوٹے ٹکڑوں میں کاٹ کر ابلے ہوئے چنوں میں ملائیں۔',
        'دہی میں پودینہ اور ہلکا زیرہ ملا کر اوپر سے ڈالیں اور تازہ پیش کریں۔',
      ],
    },
    cookingMethod: { en: 'No-cook assembly with pre-boiled chickpeas', ur: 'ابلے چنوں اور تازہ سبزیوں کی تیاری' },
    foodSafety: { en: 'Wash all raw salad vegetables cleanly and keep yogurt chilled.', ur: 'تمام کچی سبزیاں صاف پانی سے دھوئیں اور دہی ٹھنڈا رکھیں۔' },
  },
  {
    id: 'papaya-yogurt-digestive-bowl',
    category: 'fruit',
    name: { en: 'Papaya, Banana & Yogurt Digestive Bowl', ur: 'پپیتا، کیلا اور دہی ہاضمہ باؤل' },
    intro: {
      en: 'Cool, probiotic, enzyme-rich fruit bowl crafted for gentle morning or afternoon nourishment.',
      ur: 'پروبائیوٹک دہی، نرم پپیتا اور کیلے سے تیار کردہ ہلکا اور ٹھنڈک بخش باؤل۔',
    },
    accentColor: '#F97316',
    prepMinutes: 8,
    cookMinutes: 0,
    difficulty: 'Easy',
    servings: 1,
    servingSize: { en: '1 bowl (~280 g)', ur: '1 پیالہ (تقریباً 280 گرام)' },
    ingredients: [
      { foodId: 'papaya', name: { en: 'Ripe Papaya', ur: 'پکا پپیتا' }, grams: 120, displayQty: { en: '120 g cubed', ur: '120 گرام' } },
      { foodId: 'banana', name: { en: 'Ripe Banana', ur: 'کیلا' }, grams: 80, displayQty: { en: '80 g sliced', ur: '80 گرام' } },
      { foodId: 'yogurt', name: { en: 'Plain Probiotic Yogurt', ur: 'تازہ سادہ دہی' }, grams: 100, displayQty: { en: '100 g', ur: '100 گرام' } },
      { foodId: 'pumpkin-seeds', name: { en: 'Pumpkin Seeds', ur: 'کدو کے بیج' }, grams: 10, displayQty: { en: '10 g', ur: '10 گرام' } },
    ],
    steps: {
      en: [
        'Wash papaya and banana peels under running water before peeling and slicing.',
        'Spoon fresh plain yogurt into a chilled bowl and arrange papaya cubes and banana slices on top.',
        'Garnish with pumpkin seeds for zinc and magnesium.',
      ],
      ur: [
        'چھیلنے سے پہلے پپیتا اور کیلا صاف پانی سے دھو لیں۔',
        'پیالے میں تازہ سادہ دہی ڈال کر اوپر پپیتے اور کیلے کے ٹکڑے رکھیں۔',
        'زنک اور میگنیشیم کے لیے کدو کے بیج چھڑک کر نوش فرمائیں۔',
      ],
    },
    cookingMethod: { en: 'Fresh cold preparation', ur: 'تازہ ٹھنڈی تیاری' },
    foodSafety: { en: 'Use fresh unsweetened yogurt stored below 4°C.', ur: 'تازہ اور ٹھنڈا دہی استعمال کریں۔' },
  },
  {
    id: 'zucchini-lentil-vegetable-stew',
    category: 'vegetable',
    name: { en: 'Zucchini, Carrot & Lentil Comfort Stew', ur: 'توری، گاجر اور دال کا ہلکا سالن' },
    intro: {
      en: 'Warm, soothing vegetable-and-lentil pot ideal for sensitive stomachs and high-potassium nutrition.',
      ur: 'کمزور ہاضمے کے لیے نرم، ہلکا اور پوٹاشیم و فائبر سے بھرپور سبزی و دال کا سالن۔',
    },
    accentColor: '#16A34A',
    prepMinutes: 12,
    cookMinutes: 20,
    difficulty: 'Easy',
    servings: 2,
    servingSize: { en: '1 warm bowl (~330 g)', ur: '1 پیالہ (تقریباً 330 گرام)' },
    ingredients: [
      { foodId: 'zucchini', name: { en: 'Zucchini (Tori)', ur: 'توری / زوکینی' }, grams: 220, displayQty: { en: '220 g cubed', ur: '220 گرام' } },
      { foodId: 'carrot', name: { en: 'Carrot', ur: 'گاجر' }, grams: 120, displayQty: { en: '120 g diced', ur: '120 گرام' } },
      { foodId: 'lentils', name: { en: 'Cooked Lentils', ur: 'پکی دال' }, grams: 160, displayQty: { en: '160 g', ur: '160 گرام' } },
      { foodId: 'pumpkin', name: { en: 'Pumpkin', ur: 'کدو' }, grams: 140, displayQty: { en: '140 g cubed', ur: '140 گرام' } },
    ],
    steps: {
      en: [
        'Wash, peel pumpkin/carrots, and cut all vegetables into even bite-sized cubes.',
        'Simmer with mild turmeric, cumin, and water for 15 minutes until vegetables turn very tender.',
        'Stir in cooked lentils for extra protein and warm through for 5 minutes.',
      ],
      ur: [
        'سبزیوں کو دھو کر یکساں ٹکڑوں میں کاٹ لیں۔',
        'ہلدی، زیرے اور پانی کے ساتھ 15 منٹ ہلکی آنچ پر نرم ہونے تک پکائیں۔',
        'آخری 5 منٹ میں پکی ہوئی دال شامل کر کے گرم پیش کریں۔',
      ],
    },
    cookingMethod: { en: 'Moist gentle simmering without frying', ur: 'بغیر تلے ہلکی آنچ پر پکائی' },
    foodSafety: { en: 'Wash vegetables thoroughly before peeling.', ur: 'چھیلنے سے پہلے سبزیاں اچھی طرح دھوئیں۔' },
  },
  {
    id: 'egg-spinach-wholegrain-breakfast',
    category: 'protein',
    name: { en: 'Egg, Spinach & Whole-Grain Breakfast Plate', ur: 'انڈا، پالک اور براؤن بریڈ ناشتہ' },
    intro: {
      en: 'High-protein morning plate pairing eggs, sautéed spinach, tomatoes, and toasted whole grain bread.',
      ur: 'انڈے، ہلکی پکی پالک، ٹماٹر اور براؤن بریڈ پر مشتمل پروٹین سے بھرپور ناشتہ۔',
    },
    accentColor: '#0EA5E9',
    prepMinutes: 8,
    cookMinutes: 10,
    difficulty: 'Easy',
    servings: 1,
    servingSize: { en: '1 plate (~260 g)', ur: '1 پلیٹ (تقریباً 260 گرام)' },
    ingredients: [
      { foodId: 'eggs', name: { en: 'Boiled Eggs', ur: 'ابلے انڈے' }, grams: 100, displayQty: { en: '2 eggs (100 g)', ur: '2 انڈے (100 گرام)' } },
      { foodId: 'spinach', name: { en: 'Spinach', ur: 'پالک' }, grams: 70, displayQty: { en: '70 g wilted', ur: '70 گرام' } },
      { foodId: 'tomato', name: { en: 'Tomato', ur: 'ٹماٹر' }, grams: 60, displayQty: { en: '60 g', ur: '60 گرام' } },
      { foodId: 'whole-grain-bread', name: { en: 'Whole Grain Bread', ur: 'براؤن بریڈ' }, grams: 60, displayQty: { en: '2 slices (60 g)', ur: '2 سلائس (60 گرام)' } },
    ],
    steps: {
      en: [
        'Boil eggs until yolks and whites are firmly set (9–10 minutes), peel and halve.',
        'Wilt washed spinach in a warm pan for 2 minutes with sliced cherry/plum tomato.',
        'Serve beside lightly toasted whole grain bread.',
      ],
      ur: [
        'انڈوں کو 9 سے 10 منٹ تک مکمل ابال کر چھیل لیں۔',
        'دھلی ہوئی پالک اور ٹماٹر کو پین میں 2 منٹ ہلکا نرم کریں۔',
        'ٹوسٹ کی ہوئی ہول گرین بریڈ کے ساتھ پیش کریں۔',
      ],
    },
    cookingMethod: { en: 'Boiling + quick pan wilting', ur: 'ابالنا اور ہلکا پکانا' },
    foodSafety: { en: 'Cook eggs until firm and wash spinach thoroughly.', ur: 'انڈے مکمل پکائیں اور پالک اچھی طرح دھوئیں۔' },
  },
  {
    id: 'baked-sweet-potato-okra-lunch',
    category: 'lunch',
    name: { en: 'Roasted Sweet Potato, Okra & Yogurt Lunch', ur: 'بھنی شکر قندی، بھنڈی اور دہی لنچ' },
    intro: {
      en: 'Colorful plant-forward lunch rich in vitamin A, vitamin C, soluble fiber, and probiotics.',
      ur: 'وٹامن اے، وٹامن سی، حل پذیر فائبر اور دہی کے پروبائیوٹکس پر مشتمل رنگا رنگ دوپہر کا کھانا۔',
    },
    accentColor: '#EA580C',
    prepMinutes: 15,
    cookMinutes: 25,
    difficulty: 'Easy',
    servings: 2,
    servingSize: { en: '1 plate (~340 g)', ur: '1 پلیٹ (تقریباً 340 گرام)' },
    ingredients: [
      { foodId: 'sweet-potato', name: { en: 'Sweet Potato', ur: 'شکر قندی' }, grams: 220, displayQty: { en: '220 g cubed', ur: '220 گرام' } },
      { foodId: 'okra', name: { en: 'Okra (Bhindi)', ur: 'بھنڈی' }, grams: 200, displayQty: { en: '200 g', ur: '200 گرام' } },
      { foodId: 'onion', name: { en: 'Onion', ur: 'پیاز' }, grams: 80, displayQty: { en: '80 g sliced', ur: '80 گرام' } },
      { foodId: 'yogurt', name: { en: 'Plain Yogurt', ur: 'سادہ دہی' }, grams: 150, displayQty: { en: '150 g side bowl', ur: '150 گرام' } },
    ],
    steps: {
      en: [
        'Roast or steam cubed sweet potatoes with a pinch of cumin for 20 minutes.',
        'Wash whole okra, pat completely dry, slice, and sauté lightly with onions in 1 tbsp oil.',
        'Serve warm beside a chilled bowl of plain yogurt.',
      ],
      ur: [
        'شکر قندی کے ٹکڑوں کو زیرے کے ساتھ 20 منٹ بھاپ یا اوون میں پکائیں۔',
        'بھنڈی کو دھو کر مکمل خشک کریں اور پیاز کے ساتھ ایک چمچ تیل میں ہلکا بھون لیں۔',
        'سادہ دہی کے پیالے کے ساتھ پیش کریں۔',
      ],
    },
    cookingMethod: { en: 'Roasting + minimal-oil sauté', ur: 'بھوننا اور کم تیل میں پکانا' },
    foodSafety: { en: 'Dry okra completely before slicing to prevent excess stickiness.', ur: 'کاٹنے سے پہلے بھنڈی کو اچھی طرح خشک کر لیں۔' },
  },
  {
    id: 'walnut-apple-cottage-snack',
    category: 'snacks',
    name: { en: 'Apple, Walnut & Cottage Cheese Snack', ur: 'سیب، اخروٹ اور کاٹیج چیز اسنیک' },
    intro: {
      en: 'Quick balanced snack combining pectin fiber, protein, and omega-3 fatty acids.',
      ur: 'سیب کے فائبر، پنیر کی پروٹین اور اخروٹ کے اومیگا 3 سے بھرپور ہلکی پھلکی غذا۔',
    },
    accentColor: '#E11D48',
    prepMinutes: 5,
    cookMinutes: 0,
    difficulty: 'Easy',
    servings: 1,
    servingSize: { en: '1 snack bowl (~200 g)', ur: '1 پیالہ (تقریباً 200 گرام)' },
    ingredients: [
      { foodId: 'apple', name: { en: 'Fresh Apple', ur: 'تازہ سیب' }, grams: 110, displayQty: { en: '110 g sliced', ur: '110 گرام' } },
      { foodId: 'cottage-cheese', name: { en: 'Cottage Cheese', ur: 'کاٹیج چیز' }, grams: 80, displayQty: { en: '80 g', ur: '80 گرام' } },
      { foodId: 'walnuts', name: { en: 'Walnuts', ur: 'اخروٹ' }, grams: 15, displayQty: { en: '15 g chopped', ur: '15 گرام' } },
    ],
    steps: {
      en: [
        'Wash apple thoroughly under running water and slice cleanly.',
        'Pair with chilled cottage cheese and top with chopped walnuts.',
      ],
      ur: [
        'سیب کو صاف بہتے پانی سے دھو کر کاٹ لیں۔',
        'ٹھنڈے کاٹیج چیز اور کٹے ہوئے اخروٹ کے ساتھ پیش کریں۔',
      ],
    },
    cookingMethod: { en: 'No-cook fresh assembly', ur: 'فوری تازہ تیاری' },
    foodSafety: { en: 'Keep cottage cheese refrigerated until serving.', ur: 'کاٹیج چیز کو کھانے تک فریج میں رکھیں۔' },
  },
];

export const INITIAL_DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-tariq-mehmood',
    name: { en: 'Dr. Tariq Mehmood', ur: 'ڈاکٹر طارق محمود' },
    category: 'Gastroenterologist',
    categoryUr: 'ماہرِ امراضِ معدہ و جگر',
    qualification: 'MBBS, FCPS (Gastroenterology), MACG',
    experienceYears: 16,
    city: 'Lahore',
    clinic: { en: 'Doctors Hospital & Medical Center, Lahore', ur: 'ڈاکٹرز ہسپتال، لاہور' },
    bio: {
      en: 'Senior consultant gastroenterologist focusing on gastritis, GERD, H. pylori eradication, and therapeutic endoscopy.',
      ur: 'معدے کی سوزش، تیزابیت (GERD)، ایچ پائلوری اور اینڈوسکوپی کے سینیئر ماہر معالج۔',
    },
    consultationFeePkr: 3500,
    availability: { en: 'Mon–Sat · 4:00 PM – 8:30 PM', ur: 'پیر تا ہفتہ · شام 4:00 تا 8:30 بجے' },
    verifiedCredentials: true,
    rating: 4.9,
    reviewCount: 142,
    reviews: [
      {
        author: 'Imran Q.',
        date: '2026-11-28',
        rating: 5,
        comment: {
          en: 'Explained my H. pylori breath test and recovery diet clearly without rushing.',
          ur: 'ایچ پائلوری ٹیسٹ اور پرہیز کی غذا کو نہایت تفصیل اور اطمینان سے سمجھایا۔',
        },
      },
    ],
  },
  {
    id: 'dr-ayesha-siddiqui',
    name: { en: 'Dr. Ayesha Siddiqui', ur: 'ڈاکٹر عائشہ صدیقی' },
    category: 'Nutritionist',
    categoryUr: 'ماہرِ کلینیکل غذائیت',
    qualification: 'PhD Human Nutrition, RDN (Clinical Dietetics)',
    experienceYears: 11,
    city: 'Islamabad',
    clinic: { en: 'Shifa Digestive & Metabolic Nutrition Wing, Islamabad', ur: 'شفا کلینیکل نیوٹریشن کلینک، اسلام آباد' },
    bio: {
      en: 'Clinical nutritionist designing culturally familiar Pakistani meal plans for digestive comfort, anemia recovery, and metabolic health.',
      ur: 'پاکستانی گھریلو کھانوں کے مطابق معدے کی صحت، خون کی کمی اور متوازن غذا کے منصوبے بنانے والی ماہر۔',
    },
    consultationFeePkr: 2800,
    availability: { en: 'Mon–Fri · 11:00 AM – 4:00 PM', ur: 'پیر تا جمعہ · صبح 11:00 تا شام 4:00 بجے' },
    verifiedCredentials: true,
    rating: 4.9,
    reviewCount: 98,
    reviews: [
      {
        author: 'Sana K.',
        date: '2026-12-02',
        rating: 5,
        comment: {
          en: 'Practical roti, dal, and vegetable portion guidance tailored to my budget.',
          ur: 'میرے بجٹ اور گھریلو کھانوں کے مطابق نہایت آسان اور عملی ڈائٹ پلان دیا۔',
        },
      },
    ],
  },
  {
    id: 'dr-kamran-farooq',
    name: { en: 'Dr. Kamran Farooq', ur: 'ڈاکٹر کامران فاروق' },
    category: 'General Physician',
    categoryUr: 'جنرل فزیشن',
    qualification: 'MBBS, FCPS (Medicine)',
    experienceYears: 14,
    city: 'Karachi',
    clinic: { en: 'Clifton Family Medical Clinic, Karachi', ur: 'کلفٹن فیملی میڈیکل کلینک، کراچی' },
    bio: {
      en: 'Internal medicine specialist managing acute stomach infections, hydration therapy, preventive screenings, and chronic care.',
      ur: 'پیٹ کے انفیکشن، بخار، بلڈ پریشر، شوگر اور عمومی طبی معائنے کے تجربہ کار فزیشن۔',
    },
    consultationFeePkr: 2500,
    availability: { en: 'Mon–Sat · 5:00 PM – 9:00 PM', ur: 'پیر تا ہفتہ · شام 5:00 تا 9:00 بجے' },
    verifiedCredentials: true,
    rating: 4.8,
    reviewCount: 184,
    reviews: [],
  },
  {
    id: 'dr-nadia-haroon',
    name: { en: 'Dr. Nadia Haroon', ur: 'ڈاکٹر نادیہ ہارون' },
    category: 'Cardiologist',
    categoryUr: 'ماہرِ امراضِ قلب',
    qualification: 'MBBS, FCPS (Cardiology)',
    experienceYears: 13,
    city: 'Rawalpindi',
    clinic: { en: 'Armed Forces Cardiac Care Partner Clinic, Rawalpindi', ur: 'کارڈیک کیئر کلینک، راولپنڈی' },
    bio: {
      en: 'Preventive cardiologist focused on blood pressure management, lipid nutrition, and distinguishing cardiac chest pain from acid reflux.',
      ur: 'بلڈ پریشر، کولیسٹرول، دل کی صحت اور سینے کی جلن و دل کے درد کی تشخیص کی ماہر۔',
    },
    consultationFeePkr: 3500,
    availability: { en: 'Tue–Sat · 3:00 PM – 7:00 PM', ur: 'منگل تا ہفتہ · سہ پہر 3:00 تا 7:00 بجے' },
    verifiedCredentials: true,
    rating: 4.9,
    reviewCount: 76,
    reviews: [],
  },
  {
    id: 'dr-zainab-raza',
    name: { en: 'Dr. Zainab Raza', ur: 'ڈاکٹر زینب رضا' },
    category: 'Child Specialist',
    categoryUr: 'ماہرِ امراضِ اطفال',
    qualification: 'MBBS, FCPS (Pediatrics)',
    experienceYears: 10,
    city: 'Multan',
    clinic: { en: 'Nishtar Road Pediatric Wellness Center, Multan', ur: 'پیڈیاٹرک ویلنس سینٹر، ملتان' },
    bio: {
      en: 'Pediatrician guiding childhood nutrition, iron/vitamin D sufficiency, and safe oral rehydration during pediatric gastroenteritis.',
      ur: 'بچوں کی نشوونما، متوازن غذا اور پیٹ کے انفیکشن میں او آر ایس و علاج کی ماہر۔',
    },
    consultationFeePkr: 2200,
    availability: { en: 'Mon–Sat · 10:00 AM – 2:00 PM', ur: 'پیر تا ہفتہ · صبح 10:00 تا دوپہر 2:00 بجے' },
    verifiedCredentials: true,
    rating: 4.8,
    reviewCount: 115,
    reviews: [],
  },
  {
    id: 'dr-bilal-ahmed',
    name: { en: 'Dr. Bilal Ahmed', ur: 'ڈاکٹر بلال احمد' },
    category: 'Dermatologist',
    categoryUr: 'ماہرِ امراضِ جلد',
    qualification: 'MBBS, FCPS (Dermatology)',
    experienceYears: 9,
    city: 'Faisalabad',
    clinic: { en: 'Peoples Colony Skin & Nutrition Clinic, Faisalabad', ur: 'اسکن اینڈ نیوٹریشن کلینک، فیصل آباد' },
    bio: {
      en: 'Dermatologist specializing in skin hydration, micronutrient-linked hair/nail health, and food-related allergy rashes.',
      ur: 'جلد، بالوں، ناخنوں کی غذائی کمی اور خوراک سے جڑی الرجی کے ماہر ڈاکٹر۔',
    },
    consultationFeePkr: 2500,
    availability: { en: 'Mon–Fri · 4:30 PM – 8:00 PM', ur: 'پیر تا جمعہ · شام 4:30 تا 8:00 بجے' },
    verifiedCredentials: true,
    rating: 4.7,
    reviewCount: 64,
    reviews: [],
  },
];

export const DIGESTIVE_FOODS_GUIDE: {
  foodId: string;
  title: BilingualText;
  benefits: BilingualText;
  prep: BilingualText;
  serving: BilingualText;
  limitations: BilingualText;
}[] = [
  {
    foodId: 'banana',
    title: { en: 'Ripe Banana', ur: 'پکا ہوا کیلا' },
    benefits: {
      en: 'Low-acid (~pH 5), rich in potassium (358 mg/100g) and gentle pectin fiber that helps soothe mild irritation.',
      ur: 'کم تیزابی، پوٹاشیم اور نرم پیکٹن فائبر سے بھرپور جو معدے میں آرام دہ رہتا ہے۔',
    },
    prep: { en: 'Eat ripe yellow bananas plain or blended into oatmeal.', ur: 'پکا ہوا کیلا سادہ یا دلیے میں ملا کر کھائیں۔' },
    serving: { en: '1 small–medium banana (100 g).', ur: '1 چھوٹا تا درمیانہ کیلا (100 گرام)۔' },
    limitations: {
      en: 'Tolerance varies; very unripe green bananas have harder-to-digest starch, and IBS patients may prefer slightly firm yellow bananas.',
      ur: 'کچا سبز کیلا بھاری ہو سکتا ہے؛ فرداً فرداً برداشت مختلف ہو سکتی ہے۔',
    },
  },
  {
    foodId: 'yogurt',
    title: { en: 'Plain Yogurt (Dahi)', ur: 'سادہ دہی' },
    benefits: {
      en: 'Supplies live probiotic bacteria, calcium (121 mg/100g), and lower lactose than milk, supporting gut flora balance.',
      ur: 'مفید پروبائیوٹک بیکٹیریا، کیلشیم اور ہلکی پروٹین فراہم کرتا ہے۔',
    },
    prep: { en: 'Serve fresh, unsweetened, mildly cool or room temperature.', ur: 'تازہ، بغیر چینی اور زیادہ ٹھنڈا کیے بغیر کھائیں۔' },
    serving: { en: '100–150 g (1/2 cup).', ur: '100 تا 150 گرام (آدھا تا پون کپ)۔' },
    limitations: {
      en: 'Avoid if allergic to milk protein; choose lactose-free yogurt if severe lactose intolerance persists.',
      ur: 'دودھ کی الرجی میں پرہیز کریں؛ بہت کھٹا دہی تیزابیت میں جلن کر سکتا ہے۔',
    },
  },
  {
    foodId: 'oats',
    title: { en: 'Oatmeal (Cooked Oats)', ur: 'پکا ہوا اوٹس کا دلیہ' },
    benefits: {
      en: 'Warm soluble beta-glucan fiber coats smoothly, supports bowel regularity, and avoids harsh acidity.',
      ur: 'حل پذیر بیٹا گلوکان فائبر قبض سے بچاتا ہے اور معدے کے لیے نرم ناشتہ ہے۔',
    },
    prep: { en: 'Simmer 40 g rolled oats in water or low-fat milk until soft.', ur: 'پانی یا کم چکنائی والے دودھ میں نرم پکائیں۔' },
    serving: { en: '1 warm bowl (40–50 g dry oats).', ur: '1 پیالہ (40 تا 50 گرام خشک اوٹس)۔' },
    limitations: {
      en: 'Use certified gluten-free oats if diagnosed with celiac disease; pair with adequate water.',
      ur: 'سیلیک بیماری میں سرٹیفائیڈ گلوٹن فری اوٹس استعمال کریں۔',
    },
  },
  {
    foodId: 'white-rice',
    title: { en: 'Soft White Rice / Khichdi', ur: 'نرم سفید چاول / کھچڑی' },
    benefits: {
      en: 'Very low residue and gentle starch ideal during diarrhea, nausea, or acute stomach recovery.',
      ur: 'اسہال، متلی اور کمزور معدے میں انتہائی ہلکی اور جلدی ہضم ہونے والی غذا۔',
    },
    prep: { en: 'Boil until very soft with minimal salt and no heavy spices or fried tadka.', ur: 'بغیر مرچ مصالحے اور کم تیل میں نرم ابالیں۔' },
    serving: { en: '100–150 g cooked.', ur: '100 تا 150 گرام پکے ہوئے چاول۔' },
    limitations: {
      en: 'Low in fiber, so transition back to brown rice/whole grains once acute symptoms settle.',
      ur: 'فائبر کم ہونے کی وجہ سے صحت یابی کے بعد متوازن اناج کی طرف واپس آئیں۔',
    },
  },
  {
    foodId: 'pumpkin',
    title: { en: 'Cooked Mild Vegetables (Pumpkin, Zucchini, Carrot)', ur: 'نرم پکی سبزیاں (کدو، توری، گاجر)' },
    benefits: {
      en: 'Soft steamed squash and carrots deliver vitamin A, potassium, and hydrating fiber without harsh acid.',
      ur: 'بھاپ یا ہلکی آنچ پر پکی سبزیاں وٹامن اے، پوٹاشیم اور نرم فائبر دیتی ہیں۔',
    },
    prep: { en: 'Peel, cube, and steam or simmer until fork-tender with minimal oil.', ur: 'چھیل کر بھاپ یا ہلکے پانی میں نرم گلائیں۔' },
    serving: { en: '100–150 g cooked.', ur: '100 تا 150 گرام پکی سبزی۔' },
    limitations: {
      en: 'Raw fibrous salads or fried curries are much harder to tolerate during active stomach flares.',
      ur: 'تلی ہوئی یا تیز مرچ والی سبزی معدے میں تکلیف بڑھا سکتی ہے۔',
    },
  },
  {
    foodId: 'papaya',
    title: { en: 'Ripe Papaya', ur: 'پکا ہوا پپیتا' },
    benefits: {
      en: 'Low-acid tropical fruit rich in vitamin C (60.9 mg), water (88%), and papain enzyme supporting mild digestion.',
      ur: 'نرم، کم تیزابی اور پاپین انزائم کا حامل پھل جو ہاضمے میں آسانی پیدا کرتا ہے۔',
    },
    prep: { en: 'Wash outer skin, peel, remove black seeds, and dice ripe orange flesh.', ur: 'دھو کر چھیلیں، بیج نکال کر نرم گودا کھائیں۔' },
    serving: { en: '100–150 g cubed.', ur: '100 تا 150 گرام۔' },
    limitations: {
      en: 'Unripe green papaya must be avoided in pregnancy; ripe papaya tolerance varies per person.',
      ur: 'حمل میں کچا پپیتا استعمال نہ کریں؛ ہر فرد کی برداشت مختلف ہو سکتی ہے۔',
    },
  },
];

export const INITIAL_ARTICLES: EducationArticle[] = [
  {
    id: 'art-100g-nutrition',
    category: { en: 'Nutrition Science', ur: 'علمِ غذائیت' },
    title: {
      en: 'How to Read 100g Nutrition Tables Like a Clinical Dietitian',
      ur: 'کلینیکل ڈائیٹیشن کی طرح فی 100 گرام غذائی چارٹ پڑھنے کا طریقہ',
    },
    summary: {
      en: 'Compare foods fairly using standardized 100g edible portions, water content, and nutrient density.',
      ur: 'مختلف غذاؤں کا درست موازنہ کرنے کے لیے 100 گرام معیاری پیمانے کو سمجھنا کیوں ضروری ہے۔',
    },
    body: {
      en: 'Comparing 100g of raw spinach (23 kcal, 91% water, 2.7 mg iron, 483 µg vitamin K) against 100g of almonds (579 kcal, 4% water, 21 g protein) reveals how water density affects calories and why portion sizes matter alongside per-100g data.',
      ur: '100 گرام پالک (23 کیلوریز، 91 فیصد پانی) اور 100 گرام بادام (579 کیلوریز، 21 گرام پروٹین) کا موازنہ بتاتا ہے کہ پانی کی مقدار کیلوریز کو کیسے متاثر کرتی ہے اور روزمرہ سرونگ سائز کیوں اہم ہے۔',
    },
    readMinutes: 4,
    publishedAt: '2026-12-04',
  },
  {
    id: 'art-gerd-habits',
    category: { en: 'Digestive Health', ur: 'معدے کی صحت' },
    title: {
      en: '5 Evening Habits That Calm Nighttime Acid Reflux',
      ur: 'رات کی تیزابیت (ریفلوکس) کم کرنے کی 5 عملی عادات',
    },
    summary: {
      en: 'Meal timing, portion size, left-side sleeping, and cooking methods that protect esophageal comfort.',
      ur: 'کھانے کا وقت، کم تیل اور بائیں کروٹ سونے جیسے سادہ طریقے جو جلن سے بچاتے ہیں۔',
    },
    body: {
      en: 'Finishing dinner 3 hours before lying down, keeping evening meals low in fried oils and chili, taking a gentle 15-minute walk, and elevating the head of the bed work together to reduce nighttime acid splash.',
      ur: 'سونے سے 3 گھنٹے قبل ہلکا کھانا، کم تیل کا استعمال، کھانے کے بعد ہلکی چہل قدمی اور سر والا تکیہ تھوڑا اونچا رکھنا رات کی جلن میں نمایاں کمی لاتا ہے۔',
    },
    readMinutes: 5,
    publishedAt: '2026-12-06',
  },
  {
    id: 'art-iron-vitc',
    category: { en: 'Micronutrients', ur: 'مائیکرو نیوٹرینٹس' },
    title: {
      en: 'Pairing Spinach & Lentils with Vitamin C for Better Iron Uptake',
      ur: 'پالک اور دال سے آئرن جذب کرنے کے لیے وٹامن سی کا کردار',
    },
    summary: {
      en: 'Why squeezing fresh lemon on dal or palak enhances non-heme iron absorption while tea blocks it.',
      ur: 'دال یا پالک پر لیموں نچوڑنے سے آئرن کیسے بہتر جذب ہوتا ہے اور کھانے کے ساتھ چائے کیوں رکاوٹ بنتی ہے۔',
    },
    body: {
      en: 'Plant non-heme iron from lentils and greens is converted into a more absorbable form by ascorbic acid (vitamin C). Conversely, tannins in black tea taken immediately with meals can cut iron uptake—enjoy tea at least 1 hour apart.',
      ur: 'سبزیوں اور دالوں کے آئرن کو وٹامن سی آسانی سے جذب ہونے کے قابل بناتا ہے، جبکہ کھانے کے فوراً بعد چائے پینے سے آئرن جذب ہونے میں کمی آتی ہے۔',
    },
    readMinutes: 3,
    publishedAt: '2026-12-08',
  },
];
