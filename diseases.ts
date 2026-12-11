import type { DiseaseInfo } from '../types.ts';

export const STOMACH_DISEASES: DiseaseInfo[] = [
  {
    id: 'gastritis',
    name: { en: 'Gastritis', ur: 'گیسٹرائٹس (معدے کی سوزش)' },
    organFocus: 'stomach',
    intro: {
      en: 'Gastritis is inflammation of the protective lining of the stomach (gastric mucosa), causing upper abdominal discomfort, fullness, or burning.',
      ur: 'گیسٹرائٹس معدے کی اندرونی حفاظتی تہہ کی سوزش ہے جس کی وجہ سے پیٹ کے اوپری حصے میں درد، جلن یا بھاری پن محسوس ہوتا ہے۔',
    },
    definition: {
      en: 'Inflammation of the gastric mucosa that can occur suddenly (acute) or develop gradually over time (chronic).',
      ur: 'معدے کی اندرونی جھلی کی سوزش جو اچانک (عارضی) یا طویل عرصے تک (دائمی) رہ سکتی ہے۔',
    },
    symptoms: {
      en: ['Gnawing or burning upper abdominal ache', 'Nausea or loss of appetite', 'Feeling overly full after small meals', 'Bloating and belching'],
      ur: ['پیٹ کے اوپری حصے میں جلن یا درد', 'متلی یا بھوک میں کمی', 'تھوڑا کھانے کے بعد پیٹ بھرا ہوا محسوس ہونا', 'اپھارہ اور ڈکار آنا'],
    },
    causes: {
      en: ['Helicobacter pylori (H. pylori) bacterial infection', 'Frequent use of NSAID painkillers (ibuprofen, naproxen, aspirin)', 'Excess alcohol or severe physiological stress', 'Autoimmune mucosal reaction'],
      ur: ['ایچ پائلوری (H. pylori) بیکٹیریا کا انفیکشن', 'درد کش ادویات (NSAIDs) کا کثرت سے استعمال', 'شدید ذہنی یا جسمانی دباؤ', 'خود مدافعتی ردِ عمل'],
    },
    riskFactors: {
      en: ['Long-term NSAID painkiller use', 'Untreated H. pylori infection', 'Smoking and alcohol use', 'Older age as stomach lining thins'],
      ur: ['درد کی گولیوں کا طویل استعمال', 'ایچ پائلوری انفیکشن', 'تمباکو نوشی', 'بڑھتی عمر'],
    },
    diagnosis: {
      en: 'Doctors evaluate medical history and may recommend an H. pylori breath/stool test, blood tests, or upper GI endoscopy (EGD) with biopsy.',
      ur: 'ڈاکٹر علامات کے جائزے کے بعد ایچ پائلوری سانس یا پاخانے کا ٹیسٹ، خون کا ٹیسٹ یا اینڈوسکوپی تجویز کر سکتے ہیں۔',
    },
    treatment: {
      en: 'Medical treatment addresses the root cause—such as physician-prescribed acid-suppressing medicines (PPIs/H2 blockers), stopping offending NSAIDs under doctor guidance, and targeted antibiotics if H. pylori is confirmed.',
      ur: 'علاج اصل وجہ کے مطابق ڈاکٹر کے مشورے سے کیا جاتا ہے، مثلاً تیزاب کم کرنے والی ادویات یا ایچ پائلوری ثابت ہونے پر مخصوص کورس۔',
    },
    nutritionConsiderations: {
      en: 'Eating smaller, frequent, mildly seasoned meals reduces mechanical and chemical irritation on the inflamed stomach lining while healing takes place.',
      ur: 'کم مقدار میں وقفے وقفے سے سادہ، غیر مصالحہ دار اور نرم غذا کھانے سے معدے کی اندرونی سطح پر دباؤ کم رہتا ہے۔',
    },
    triggerFoods: {
      en: ['Spicy red/green chilies and heavy fried foods', 'Strong coffee, carbonated sodas, and citrus juices', 'Very fatty meats and pickled/vinegar items'],
      ur: ['تیز مرچ مصالحے اور تلی ہوئی اشیاء', 'زیادہ کافی، کولا مشروبات اور کھٹے جوس', 'چکنائی والا گوشت اور اچار'],
    },
    suitableFoods: {
      en: ['Cooked oatmeal, soft rice/khichdi, ripe bananas', 'Steamed pumpkin, zucchini, carrots, boiled potatoes', 'Plain probiotic yogurt and skinless poached chicken'],
      ur: ['دلیہ، نرم چاول/کھچڑی، پکا ہوا کیلا', 'ابلا کدو، توری، گاجر اور آلو', 'تازہ سادہ دہی اور ابلا یا بھاپ میں پکا چکن'],
    },
    lifestyle: {
      en: 'Eat slowly, chew food well, avoid lying down for 2–3 hours after meals, and stop smoking.',
      ur: 'آہستہ اور چبا کر کھائیں، کھانے کے بعد کم از کم 2 سے 3 گھنٹے نہ لیٹیں اور تمباکو نوشی ترک کریں۔',
    },
    prevention: {
      en: 'Use painkillers only when necessary with medical advice, practice clean food hygiene to avoid H. pylori, and avoid smoking.',
      ur: 'بغیر مشورے درد کی گولیاں نہ لیں، صاف پانی و خوراک کا خیال رکھیں اور تمباکو نوشی سے بچیں۔',
    },
    whenToSeeDoctor: {
      en: ['Stomach discomfort lasting longer than 1 week', 'Unintended weight loss or persistent nausea', 'Pain starting after starting any pain reliever'],
      ur: ['ایک ہفتے سے زائد تکلیف برقرار رہے', 'وزن میں بلا وجہ کمی یا مسلسل متلی', 'کسی دوا کے بعد معدے میں درد شروع ہو'],
    },
    emergencySigns: {
      en: ['Vomiting blood or material looking like dark coffee grounds', 'Black, tarry stools or dizziness/fainting', 'Sudden severe stabbing abdominal pain'],
      ur: ['قے میں خون یا کافی کے رنگ جیسا مواد آنا', 'سیاہ رنگ کا پاخانہ آنا یا چکر آنا', 'اچانک شدید ناقابلِ برداشت پیٹ درد'],
    },
    faqs: [
      {
        q: { en: 'Can food alone cure gastritis?', ur: 'کیا صرف غذا سے گیسٹرائٹس کا مکمل علاج ہو سکتا ہے؟' },
        a: { en: 'No. Gentle food reduces symptom irritation, while underlying causes like H. pylori or medication injury require proper medical evaluation and treatment.', ur: 'نہیں، نرم غذا صرف علامات میں آرام دیتی ہے؛ اصل وجہ مثلاً ایچ پائلوری یا دوا کے اثر کے لیے ڈاکٹر سے علاج ضروری ہے۔' },
      },
    ],
  },
  {
    id: 'stomach-ulcers',
    name: { en: 'Stomach Ulcers (Gastric Ulcer)', ur: 'معدے کا السر (زخم)' },
    organFocus: 'stomach',
    intro: {
      en: 'Open sores that develop on the inside lining of the stomach when protective mucus weakens against digestive acid.',
      ur: 'معدے کی اندرونی دیوار پر بننے والے زخم جو حفاظتی جھلی کے کمزور ہونے اور تیزابیت کے اثر سے پیدا ہوتے ہیں۔',
    },
    definition: {
      en: 'A mucosal break or erosion extending through the muscularis mucosae of the stomach wall.',
      ur: 'معدے کی اندرونی تہہ میں بننے والا گہرا زخم۔',
    },
    symptoms: {
      en: ['Burning stomach pain between meals or at night', 'Bloating, heartburn, and nausea', 'Feeling full quickly or pain worsening after eating'],
      ur: ['کھانوں کے درمیان یا رات کو معدے میں جلن والا درد', 'اپھارہ، سینے کی جلن اور متلی', 'کھانے کے بعد درد میں اضافہ یا کمی'],
    },
    causes: {
      en: ['H. pylori bacterial infection', 'Regular NSAID use (aspirin, ibuprofen, diclofenac)', 'Rare excess acid disorders'],
      ur: ['ایچ پائلوری بیکٹیریا', 'درد کش ادویات کا باقاعدہ استعمال', 'معدے میں غیر معمولی تیزابیت'],
    },
    riskFactors: {
      en: ['Combining NSAIDs and steroids', 'Smoking (slows ulcer healing)', 'History of prior ulcers'],
      ur: ['درد کش گولیوں اور اسٹیرائڈز کا ساتھ استعمال', 'تمباکو نوشی', 'پہلے سے السر کی تاریخ'],
    },
    diagnosis: {
      en: 'Confirmed via upper endoscopy (EGD) and tested for H. pylori via breath, stool, or tissue biopsy.',
      ur: 'اینڈوسکوپی اور ایچ پائلوری کے ٹیسٹ کے ذریعے تشخیص کی جاتی ہے۔',
    },
    treatment: {
      en: 'Physician-prescribed acid suppression (PPIs), H. pylori eradication regimens if positive, and avoiding ulcer-inducing painkillers.',
      ur: 'معالج کی تجویز کردہ تیزاب کم کرنے والی ادویات اور ضرورت کے مطابق اینٹی بائیوٹکس۔',
    },
    nutritionConsiderations: {
      en: 'Choose soothing, low-acid, non-spicy foods while avoiding caffeine and harsh spices that sting an open ulcer.',
      ur: 'نرم، کم مرچ مصالحے اور کم تیزابیت والی غذائیں زخم پر جلن سے بچاتی ہیں۔',
    },
    triggerFoods: {
      en: ['Chili peppers, black pepper, and spicy chutneys', 'Coffee, strong tea, fizzy colas', 'Deep-fried snacks and citrus juices'],
      ur: ['لال/ہری مرچ اور تیز چٹنیاں', 'تیز کافی، کولا مشروبات', 'تلی ہوئی اشیاء اور کھٹے پھلوں کے رس'],
    },
    suitableFoods: {
      en: ['Boiled rice, oatmeal, ripe banana, stewed apple', 'Plain yogurt, soft scrambled/boiled eggs, steamed squash', 'Mild lentil soup and tender poached chicken'],
      ur: ['ابالے چاول، دلیہ، کیلا، پکا سیب', 'تازہ دہی، ابلا انڈا، کدو اور توری', 'ہلکی دال اور نرم چکن'],
    },
    lifestyle: {
      en: 'Quit smoking completely, manage stress, and take all prescribed medications on schedule.',
      ur: 'تمباکو نوشی مکمل بند کریں اور ڈاکٹر کی تجویز کردہ ادویات وقت پر لیں۔',
    },
    prevention: {
      en: 'Consult a doctor before long-term painkiller use and treat H. pylori promptly when diagnosed.',
      ur: 'درد کش ادویات ڈاکٹر کے مشورے سے لیں اور ایچ پائلوری کا مکمل علاج کروائیں۔',
    },
    whenToSeeDoctor: {
      en: ['Persistent burning upper abdominal pain', 'Pain waking you up at night', 'Difficulty swallowing'],
      ur: ['مسلسل جلن والا درد', 'رات کو نیند سے جگانے والا پیٹ درد', 'نگلنے میں دشواری'],
    },
    emergencySigns: {
      en: ['Vomiting blood or black coffee-ground material', 'Black tarry stools', 'Sudden rigid, severe abdominal pain (possible perforation)'],
      ur: ['خون کی قے یا سیاہ پاخانہ آنا', 'اچانک شدید اور سخت پیٹ درد'],
    },
    faqs: [
      {
        q: { en: 'Does drinking milk heal a stomach ulcer?', ur: 'کیا دودھ پینے سے معدے کا السر ٹھیک ہو جاتا ہے؟' },
        a: { en: 'Cold milk may briefly coat the stomach, but it can stimulate acid production afterward and does not heal ulcers; medical therapy is required.', ur: 'دودھ عارضی سکون دے سکتا ہے لیکن بعد میں تیزابیت بڑھا سکتا ہے اور زخم کو ٹھیک نہیں کرتا؛ علاج کے لیے ادویات ضروری ہیں۔' },
      },
    ],
  },
  {
    id: 'acidity',
    name: { en: 'Acidity (Hyperacidity / Heartburn)', ur: 'معدے کی تیزابیت (سینے کی جلن)' },
    organFocus: 'stomach',
    intro: {
      en: 'Excess gastric acid irritation causing sour burps, upper chest burning, and stomach heaviness.',
      ur: 'معدے میں تیزاب کی زیادتی یا اوپر کی طرف اٹھنے سے سینے کی جلن اور کھٹی ڈکاریں آنا۔',
    },
    definition: {
      en: 'Common discomfort resulting from excess acid irritation or upward splash of gastric acid.',
      ur: 'معدے کے تیزاب سے پیدا ہونے والی جلن اور بے چینی کی عام کیفیت۔',
    },
    symptoms: {
      en: ['Burning behind the breastbone (heartburn)', 'Sour or bitter taste in throat', 'Upper stomach heaviness after rich meals'],
      ur: ['سینے کی ہڈی کے پیچھے جلن', 'منہ میں کھٹا یا کڑوا ذائقہ', 'مرغن کھانے کے بعد بھاری پن'],
    },
    causes: {
      en: ['Large, late-night, or high-fat spicy meals', 'Excess tea/coffee and carbonated drinks', 'Long gaps between meals followed by overeating'],
      ur: ['رات گئے بھاری اور مرغن کھانا', 'زیادہ چائے، کافی اور سافٹ ڈرنکس', 'طویل فاقے کے بعد زیادہ کھانا'],
    },
    riskFactors: {
      en: ['Overweight or abdominal pressure', 'Smoking', 'Lying down immediately after eating'],
      ur: ['زیادہ وزن', 'تمباکو نوشی', 'کھانے کے فوراً بعد لیٹ جانا'],
    },
    diagnosis: {
      en: 'Clinical symptom review; frequent symptoms (>2x/week) warrant physician evaluation for GERD or H. pylori.',
      ur: 'ہفتے میں دو بار سے زیادہ علامات ہونے پر ڈاکٹر سے معائنہ کروائیں۔',
    },
    treatment: {
      en: 'Dietary timing adjustments, plus short-term physician-advised antacids, H2 blockers, or PPIs when needed.',
      ur: 'غذائی عادات کی اصلاح اور ڈاکٹر کے مشورے سے تیزاب کم کرنے والی ادویات۔',
    },
    nutritionConsiderations: {
      en: 'Eat moderate-sized meals, choose low-fat cooking, and leave 3 hours before bedtime.',
      ur: 'متوازن مقدار میں کم چکنائی والا کھانا کھائیں اور سونے سے 3 گھنٹے پہلے کھانا مکمل کر لیں۔',
    },
    triggerFoods: {
      en: ['Deep-fried samosas/pakoras and spicy curries', 'Strong chai/coffee on an empty stomach', 'Carbonated sodas, chocolate, and peppermint'],
      ur: ['تلے ہوئے پکوڑے سموسے اور تیز مصالحے', 'خالی پیٹ کڑک چائے یا کافی', 'کولا مشروبات اور چاکلیٹ'],
    },
    suitableFoods: {
      en: ['Oatmeal, whole wheat roti (dry), boiled rice', 'Cucumber, pumpkin, zucchini, ripe banana, melon', 'Plain yogurt and adequate plain water between meals'],
      ur: ['اوٹس کا دلیہ، سادہ روٹی، ابلے چاول', 'کھیرا، کدو، توری، کیلا، خربوزہ', 'تازہ دہی اور کھانوں کے درمیان سادہ پانی'],
    },
    lifestyle: {
      en: 'Take a gentle 10–15 minute walk after dinner, wear loose waistbands, and sleep on your left side.',
      ur: 'کھانے کے بعد ہلکی چہل قدمی کریں، ڈھیلا لباس پہنیں اور بائیں کروٹ سوئیں۔',
    },
    prevention: {
      en: 'Avoid skipping meals and eating late heavy dinners.',
      ur: 'کھانے کے اوقات مقرر رکھیں اور رات کو بھاری کھانوں سے پرہیز کریں۔',
    },
    whenToSeeDoctor: {
      en: ['Heartburn occurring more than twice weekly', 'Difficulty swallowing or chronic cough', 'Symptoms not improving with basic lifestyle changes'],
      ur: ['ہفتے میں دو بار سے زیادہ جلن ہو', 'نگلنے میں مشکل یا مسلسل کھانسی', 'علامات میں افاقہ نہ ہو'],
    },
    emergencySigns: {
      en: ['Chest pain radiating to jaw, neck, or left arm with sweating (seek emergency cardiac evaluation immediately)'],
      ur: ['سینے کا درد جو جبڑے، گردن یا بازو تک پھیلے اور پسینہ آئے (فوراً ایمرجنسی سے رجوع کریں)'],
    },
    faqs: [
      {
        q: { en: 'Can chest burning sometimes be heart-related?', ur: 'کیا سینے کی جلن کبھی دل کی تکلیف بھی ہو سکتی ہے؟' },
        a: { en: 'Yes—cardiac chest pain can mimic heartburn. Any chest pressure, shortness of breath, arm/jaw pain, or sweating requires immediate emergency medical care.', ur: 'جی ہاں، دل کی تکلیف بھی تیزابیت جیسی لگ سکتی ہے۔ سانس پھولنے، پسینے یا بازو/جبڑے میں درد کی صورت میں فوراً ایمرجنسی جائیں۔' },
      },
    ],
  },
  {
    id: 'gerd',
    name: { en: 'Acid Reflux (GERD)', ur: 'ایسڈ ریفلوکس (GERD)' },
    organFocus: 'esophagus',
    intro: {
      en: 'Gastroesophageal reflux disease occurs when stomach acid repeatedly flows upward into the esophagus, irritating its lining.',
      ur: 'گیسٹرو ایسوفیجل ریفلوکس بیماری (GERD) میں معدے کا تیزاب بار بار خوراک کی نالی میں واپس آ کر جلن پیدا کرتا ہے۔',
    },
    definition: {
      en: 'Chronic backward flow of stomach contents into the esophagus due to lower esophageal sphincter (LES) relaxation or weakness.',
      ur: 'خوراک کی نالی کے نچلے والو کی کمزوری سے تیزاب کا بار بار اوپر آنا۔',
    },
    symptoms: {
      en: ['Frequent heartburn after meals or lying down', 'Acid regurgitation into the mouth', 'Difficulty swallowing, hoarse voice, or chronic dry cough'],
      ur: ['کھانے یا لیٹنے کے بعد سینے کی جلن', 'منہ میں ترش پانی آنا', 'آواز بیٹھنا، خشک کھانسی یا نگلنے میں رکاوٹ'],
    },
    causes: {
      en: ['Relaxation of the lower esophageal sphincter (LES)', 'Hiatal hernia', 'Elevated abdominal pressure'],
      ur: ['خوراک کی نالی کے والو کا ڈھیلا ہونا', 'ہائیٹل ہرنیا', 'پیٹ پر دباؤ بڑھنا'],
    },
    riskFactors: {
      en: ['Obesity or pregnancy', 'Smoking', 'Large evening meals and delayed stomach emptying'],
      ur: ['موٹاپا یا حمل', 'تمباکو نوشی', 'رات کو دیر سے زیادہ کھانا'],
    },
    diagnosis: {
      en: 'Clinical assessment, upper endoscopy (EGD), esophageal pH monitoring, or manometry ordered by a gastroenterologist.',
      ur: 'معدے کے ماہر (Gastroenterologist) کی جانب سے اینڈوسکوپی یا پی ایچ ٹیسٹ۔',
    },
    treatment: {
      en: 'Structured lifestyle elevation plus physician-guided proton pump inhibitors (PPIs), H2 blockers, or surgical repair in select severe cases.',
      ur: 'طرزِ زندگی میں تبدیلی اور معالج کے مشورے سے مخصوص ادویات۔',
    },
    nutritionConsiderations: {
      en: 'Small low-fat meals reduce gastric volume and prevent LES pressure spikes.',
      ur: 'کم چکنائی والی چھوٹی خوراک تیزاب کو اوپر آنے سے روکنے میں مدد دیتی ہے۔',
    },
    triggerFoods: {
      en: ['Fried foods, fatty meats, chocolate, peppermint', 'Tomato sauces, citrus, strong coffee, sodas', 'Chili spices and garlic/raw onion'],
      ur: ['تلی ہوئی اور چرب غذائیں، چاکلیٹ، تیز پودینہ', 'ٹماٹر ساس، کھٹے پھل، کافی، کولا', 'تیز مرچ مصالحہ'],
    },
    suitableFoods: {
      en: ['Oatmeal, brown/white rice, lean steamed chicken or fish', 'Melon, banana, cucumber, steamed vegetables', 'Ginger in mild infusions and plain low-fat yogurt'],
      ur: ['اوٹس، چاول، بھاپ میں پکا چکن یا مچھلی', 'خربوزہ، کیلا، کھیرا، ابلی سبزیاں', 'کم چکنائی والا تازہ دہی'],
    },
    lifestyle: {
      en: 'Raise head of bed by 15 cm (6 inches), avoid eating within 3 hours of sleep, and maintain a healthy waist circumference.',
      ur: 'سوتے وقت سر اور سینہ 6 انچ اونچا رکھیں، سونے سے 3 گھنٹے قبل کھانا بند کریں۔',
    },
    prevention: {
      en: 'Healthy weight, tobacco cessation, and small balanced meals.',
      ur: 'وزن کو متوازن رکھنا، سگریٹ نوشی ترک کرنا اور رات کو ہلکی غذا کھانا۔',
    },
    whenToSeeDoctor: {
      en: ['Symptoms twice a week or more', 'Needing antacids daily for over 2 weeks', 'Food sticking in chest/throat'],
      ur: ['ہفتے میں دو یا زائد بار علامات آنا', 'نگلنے میں تکلیف یا کھانا اٹکنا'],
    },
    emergencySigns: {
      en: ['Chest pressure/pain with shortness of breath or sweating', 'Vomiting blood or black stools'],
      ur: ['سانس کی تنگی یا پسینے کے ساتھ سینے میں درد', 'خون کی قے یا سیاہ پاخانہ'],
    },
    faqs: [
      {
        q: { en: 'Should GERD patients sleep flat after dinner?', ur: 'کیا ریفلوکس کے مریض کھانے کے فوراً بعد سیدھا لیٹ سکتے ہیں؟' },
        a: { en: 'No—waiting 2.5 to 3 hours upright and elevating the head of the bed helps gravity keep stomach acid down.', ur: 'نہیں، کھانے کے بعد 2.5 سے 3 گھنٹے تک سیدھا رہنا اور سوتے وقت سر والا حصہ اونچا رکھنا ضروری ہے۔' },
      },
    ],
  },
  {
    id: 'indigestion',
    name: { en: 'Indigestion (Dyspepsia)', ur: 'بدہضمی' },
    organFocus: 'stomach',
    intro: {
      en: 'General discomfort in the upper abdomen—such as bloating, early fullness, gas, or mild burning—often linked to eating habits.',
      ur: 'کھانے کے بعد پیٹ کے اوپری حصے میں بھاری پن، گیس، جلن یا جلدی پیٹ بھرنے کا احساس۔',
    },
    definition: {
      en: 'Upper gastrointestinal discomfort during or after eating, often non-serious but worth checking if persistent.',
      ur: 'کھانے کے دوران یا بعد میں اوپری پیٹ کی بے چینی۔',
    },
    symptoms: {
      en: ['Early fullness before finishing a normal meal', 'Uncomfortable fullness after eating', 'Bloating, burping, and mild upper abdominal ache'],
      ur: ['تھوڑا کھاتے ہی پیٹ بھر جانا', 'کھانے کے بعد بوجھ محسوس ہونا', 'اپھارہ، گیس اور ہلکا درد'],
    },
    causes: {
      en: ['Eating too quickly or large fatty meals', 'Stress and anxiety', 'Smoking, caffeine, or mild gastritis'],
      ur: ['تیزی سے کھانا یا زیادہ چکنائی کھانا', 'ذہنی دباؤ', 'کیفین یا تمباکو نوشی'],
    },
    riskFactors: {
      en: ['Irregular meal schedules', 'High-fat restaurant foods', 'NSAID medications'],
      ur: ['بے وقت کھانا', 'مرغن بازاری کھانے', 'درد کی ادویات'],
    },
    diagnosis: {
      en: 'Doctors check symptom patterns and rule out ulcers, H. pylori, or gallbladder issues if persistent.',
      ur: 'مسلسل رہنے پر ڈاکٹر السر، ایچ پائلوری یا پتے کی جانچ کر سکتے ہیں۔',
    },
    treatment: {
      en: 'Mindful eating habits and physician-recommended digestive support when appropriate.',
      ur: 'کھانے کی عادات کی درستگی اور ضرورت کے مطابق طبی مشورہ۔',
    },
    nutritionConsiderations: {
      en: 'Warm, cooked, mildly seasoned foods with modest oil are far easier to process than heavy fried platters.',
      ur: 'کم تیل میں پکے ہلکے کھانے اور گرم سوپ آسانی سے ہضم ہوتے ہیں۔',
    },
    triggerFoods: {
      en: ['Deep-fried snacks, heavy biryani/nihari', 'Carbonated drinks during meals', 'Excessive sweets and raw heavy salads late at night'],
      ur: ['تلی ہوئی اشیاء اور زیادہ مرغن کھانے', 'کھانے کے دوران سوڈا پینا', 'رات گئے بھاری مٹھائیاں'],
    },
    suitableFoods: {
      en: ['Moong dal khichdi, plain yogurt, papaya, ripe banana', 'Steamed carrots, zucchini, oatmeal', 'Warm water or mild ginger-fennel infusion'],
      ur: ['مونگ دال کھچڑی، سادہ دہی، پپیتا، کیلا', 'بھاپ میں پکی سبزیاں اور دلیہ', 'ہلکی سونف یا ادرک کا قہوہ'],
    },
    lifestyle: {
      en: 'Chew each bite thoroughly, avoid drinking huge volumes of iced drinks with meals, and take a short walk afterward.',
      ur: 'ہر نوالے کو اچھی طرح چبائیں اور کھانے کے بعد ہلکی چہل قدمی کریں۔',
    },
    prevention: {
      en: 'Eat smaller regular meals and limit fried or heavily spiced dishes.',
      ur: 'کم مقدار میں باقاعدہ کھانا اور تلی ہوئی اشیاء سے پرہیز۔',
    },
    whenToSeeDoctor: {
      en: ['Indigestion starting for the first time after age 50', 'Unintentional weight loss or trouble swallowing', 'Persistent vomiting'],
      ur: ['50 سال کے بعد پہلی بار مسلسل بدہضمی شروع ہو', 'وزن کم ہونا یا نگلنے میں مشکل'],
    },
    emergencySigns: {
      en: ['Black stools, vomiting blood, or chest pain radiating to arm/jaw'],
      ur: ['سیاہ پاخانہ، خون کی قے یا دل جیسا سینے کا درد'],
    },
    faqs: [
      {
        q: { en: 'Does chewing food well help indigestion?', ur: 'کیا کھانا اچھی طرح چبانے سے بدہضمی کم ہوتی ہے؟' },
        a: { en: 'Yes—salivary enzymes begin digestion in the mouth and smaller food particles lighten the stomach’s mechanical workload.', ur: 'جی ہاں، اچھی طرح چبانے سے منہ میں ہی ہاضمے کا عمل شروع ہو جاتا ہے اور معدے پر بوجھ کم پڑتا ہے۔' },
      },
    ],
  },
  {
    id: 'h-pylori',
    name: { en: 'H. pylori Infection', ur: 'ایچ پائلوری (H. pylori) انفیکشن' },
    organFocus: 'stomach',
    intro: {
      en: 'A common spiral bacterium that lives in the stomach lining and is a leading cause of chronic gastritis and peptic ulcers.',
      ur: 'معدے کی اندرونی جھلی میں رہنے والا عام بیکٹیریا جو دائمی گیسٹرائٹس اور معدے کے السر کی بڑی وجہ ہے۔',
    },
    definition: {
      en: 'Gastric colonization by Helicobacter pylori bacteria, which weakens the protective mucosal barrier.',
      ur: 'ہیلیکوبیکٹر پائلوری بیکٹیریا کا معدے میں انفیکشن۔',
    },
    symptoms: {
      en: ['Many carriers have no symptoms', 'Dull or burning upper stomach pain', 'Bloating, nausea, frequent burping, loss of appetite'],
      ur: ['کئی افراد میں کوئی علامت نہیں ہوتی', 'پیٹ کے اوپری حصے میں جلن یا درد', 'اپھارہ، متلی اور بھوک کی کمی'],
    },
    causes: {
      en: ['Contaminated water or food', 'Person-to-person oral/hygiene transmission'],
      ur: ['آلودہ پانی یا خوراک', 'صفائی کی کمی کے باعث منتقلی'],
    },
    riskFactors: {
      en: ['Crowded living conditions', 'Unfiltered or unsafe drinking water', 'Household contact with an infected person'],
      ur: ['غیر صاف پینے کا پانی', 'متاثرہ فرد کے ساتھ برتن یا خوراک کی صفائی کا فقدان'],
    },
    diagnosis: {
      en: 'Urea breath test, stool antigen test, or gastric biopsy during endoscopy (blood antibody tests cannot confirm active infection after treatment).',
      ur: 'یوریا سانس کا ٹیسٹ، پاخانے کا اینٹی جن ٹیسٹ یا اینڈوسکوپی کے دوران بائیوپسی۔',
    },
    treatment: {
      en: 'Requires a complete physician-prescribed antibiotic + acid-suppressing (PPI) eradication regimen, followed by re-testing to confirm cure.',
      ur: 'ڈاکٹر کے تجویز کردہ مخصوص اینٹی بائیوٹکس اور تیزاب کم کرنے والی ادویات کا مکمل کورس لازمی ہے، جس کے بعد دوبارہ ٹیسٹ کیا جاتا ہے۔',
    },
    nutritionConsiderations: {
      en: 'Support stomach comfort during antibiotic therapy with mild, probiotic-containing foods like plain yogurt and gentle cooked vegetables.',
      ur: 'علاج کے دوران سادہ دہی (پروبائیوٹکس) اور ہلکی پکی غذائیں معدے کو سہارا دیتی ہیں، تاہم غذا اینٹی بائیوٹک کا متبادل نہیں۔',
    },
    triggerFoods: {
      en: ['Spicy chilies, vinegar, pickles', 'Strong coffee, alcohol, fried street foods'],
      ur: ['تیز مرچ مصالحے، اچار، سرکہ', 'تلی ہوئی اشیاء اور زیادہ کافی'],
    },
    suitableFoods: {
      en: ['Plain fresh yogurt, oatmeal, boiled rice, cooked vegetables', 'Boiled or poached eggs, skinless chicken, ripe banana'],
      ur: ['تازہ دہی، دلیہ، سادہ چاول، نرم پکی سبزیاں', 'ابلا انڈا، سادہ چکن اور کیلا'],
    },
    lifestyle: {
      en: 'Wash hands thoroughly before eating and after restroom use; drink boiled or properly filtered water.',
      ur: 'کھانے سے پہلے ہاتھ صابن سے دھوئیں اور صاف ابلا ہوا یا فلٹر پانی پئیں۔',
    },
    prevention: {
      en: 'Safe drinking water, clean food preparation, and strict hand hygiene.',
      ur: 'صاف پینے کا پانی اور محفوظ خوراک کا استعمال۔',
    },
    whenToSeeDoctor: {
      en: ['Persistent epigastric pain or family history of stomach ulcer/cancer', 'To get proper testing before starting self-medication'],
      ur: ['مسلسل اوپری پیٹ درد کی صورت میں ٹیسٹ کروائیں اور خود سے ادویات نہ لیں'],
    },
    emergencySigns: {
      en: ['Vomiting blood, black tarry stools, unexplained anemia or weight loss'],
      ur: ['خون کی قے، سیاہ پاخانہ یا تیزی سے وزن میں کمی'],
    },
    faqs: [
      {
        q: { en: 'Can herbs or yogurt cure H. pylori without antibiotics?', ur: 'کیا صرف دہی یا جڑی بوٹیوں سے ایچ پائلوری ختم ہو سکتا ہے؟' },
        a: { en: 'No. Plain yogurt can help support gut comfort during treatment, but confirmed H. pylori eradication requires physician-prescribed combination antibiotics.', ur: 'نہیں، دہی صرف آرام دے سکتا ہے لیکن ایچ پائلوری کے مکمل خاتمے کے لیے ڈاکٹر کی تجویز کردہ اینٹی بائیوٹک ادویات ضروری ہیں۔' },
      },
    ],
  },
  {
    id: 'gastroenteritis',
    name: { en: 'Gastroenteritis (Stomach Flu)', ur: 'گیسٹرواینٹرائٹس (پیٹ کا انفیکشن / اسہال)' },
    organFocus: 'intestines',
    intro: {
      en: 'Short-term inflammation of the stomach and intestines—usually caused by viruses or contaminated food/water—leading to watery diarrhea, cramps, and vomiting.',
      ur: 'وائرس یا آلودہ خوراک/پانی سے معدے اور آنتوں کی سوزش جس سے دست، قے اور پیٹ میں مروڑ ہوتے ہیں۔',
    },
    definition: {
      en: 'Acute infectious inflammation of the stomach and intestinal mucosa.',
      ur: 'معدے اور آنتوں کا شدید انفیکشن۔',
    },
    symptoms: {
      en: ['Watery diarrhea and abdominal cramping', 'Nausea and vomiting', 'Low-grade fever, body aches, and dehydration signs'],
      ur: ['پتلے دست اور پیٹ میں مروڑ', 'متلی اور قے', 'ہلکا بخار، کمزوری اور پانی کی کمی'],
    },
    causes: {
      en: ['Viruses (norovirus, rotavirus)', 'Bacteria (Salmonella, E. coli, Campylobacter) or parasites from unsafe food/water'],
      ur: ['وائرس (نورووائرس، روٹا وائرس)', 'آلودہ خوراک یا پانی میں موجود بیکٹیریا'],
    },
    riskFactors: {
      en: ['Drinking untreated water or eating unwashed raw produce', 'Infants, elderly adults, and immunocompromised individuals (higher dehydration risk)'],
      ur: ['غیر صاف پانی یا کھلی باسی خوراک', 'چھوٹے بچے اور بزرگ افراد پانی کی کمی کے زیادہ خطرے میں ہوتے ہیں'],
    },
    diagnosis: {
      en: 'Usually clinical; stool tests are ordered if high fever, bloody stools, or prolonged duration occurs.',
      ur: 'زیادہ بخار، خون والے دست یا طویل تکلیف کی صورت میں پاخانے کا ٹیسٹ کیا جاتا ہے۔',
    },
    treatment: {
      en: 'Primary priority is Oral Rehydration Solution (ORS / نمکول) in frequent small sips to replace lost fluids and electrolytes; doctors treat bacterial/parasitic cases if indicated.',
      ur: 'سب سے اہم اقدام تھوڑے تھوڑے وقفے سے او آر ایس (نمکول) پینا ہے تاکہ جسم میں پانی اور نمکیات پورے رہیں؛ بیکٹیریل انفیکشن میں ڈاکٹر علاج تجویز کرتے ہیں۔',
    },
    nutritionConsiderations: {
      en: 'Start with frequent sips of ORS, then advance to soft, bland, low-fat foods as vomiting settles.',
      ur: 'پہلے او آر ایس کے چھوٹے گھونٹ لیں اور قے رکنے پر نرم اور ہلکی غذا شروع کریں۔',
    },
    triggerFoods: {
      en: ['Spicy curries, fried snacks, heavy dairy/milk during acute diarrhea', 'Sugary fruit juices and caffeinated drinks'],
      ur: ['تلے ہوئے اور مصالحہ دار کھانے، کچا دودھ', 'میٹھے سوڈے اور چائے/کافی'],
    },
    suitableFoods: {
      en: ['WHO Oral Rehydration Solution (ORS)', 'Soft white rice, moong khichdi, ripe banana, plain toast', 'Stewed peeled apple and diluted plain yogurt when tolerated'],
      ur: ['او آر ایس (نمکول)', 'نرم سفید چاول، مونگ دال کھچڑی، کیلا، سادہ ٹوسٹ', 'ابلا سیب اور ہلکا دہی'],
    },
    lifestyle: {
      en: 'Rest, wash hands frequently with soap, and disinfect bathroom surfaces.',
      ur: 'آرام کریں اور بار بار صابن سے ہاتھ دھوئیں۔',
    },
    prevention: {
      en: 'Boil or filter drinking water, wash fruits/vegetables thoroughly, and refrigerate cooked food promptly.',
      ur: 'صاف پانی پئیں، سبزیاں و پھل اچھی طرح دھوئیں اور باسی کھانے سے بچیں۔',
    },
    whenToSeeDoctor: {
      en: ['Diarrhea lasting more than 2–3 days', 'Inability to keep fluids down for 24 hours', 'Infants or elderly showing dry mouth or lethargy'],
      ur: ['دست 2 سے 3 دن سے زیادہ جاری رہیں', 'پانی یا او آر ایس بھی پیٹ میں نہ ٹکے', 'بچوں یا بزرگوں میں سستی اور منہ خشک ہونا'],
    },
    emergencySigns: {
      en: ['Severe dehydration (no urine for 8+ hours, sunken eyes, confusion)', 'Bloody diarrhea or high fever (>38.9°C / 102°F)'],
      ur: ['شدید پانی کی کمی (پیشاب بند ہونا، آنکھیں دھنسنا، غنودگی)', 'پاخانے میں خون یا تیز بخار'],
    },
    faqs: [
      {
        q: { en: 'What is the most important first step during stomach flu?', ur: 'پیٹ کے انفیکشن میں سب سے اہم ابتدائی قدم کیا ہے؟' },
        a: { en: 'Preventing dehydration with small, frequent sips of Oral Rehydration Solution (ORS).', ur: 'جسم میں پانی اور نمکیات کی کمی سے بچاؤ کے لیے تھوڑے تھوڑے وقفے سے او آر ایس (نمکول) پینا۔' },
      },
    ],
  },
  {
    id: 'stomach-infections',
    name: { en: 'Stomach & Foodborne Infections', ur: 'معدے کے جراثیمی انفیکشن' },
    organFocus: 'intestines',
    intro: {
      en: 'Bacterial, viral, or parasitic infections acquired through unsafe water or improperly handled food.',
      ur: 'آلودہ پانی یا غیر محفوظ خوراک سے لگنے والے بیکٹیریل، وائرل یا پیراسائٹ انفیکشن۔',
    },
    definition: {
      en: 'Gastrointestinal infection triggered by ingesting pathogens or bacterial toxins.',
      ur: 'جراثیم یا خوراک کے زہریلے مادوں سے ہونے والا پیٹ کا انفیکشن۔',
    },
    symptoms: {
      en: ['Sudden nausea, vomiting, or watery/mucoid stools', 'Abdominal cramps, fever, chills', 'Fatigue and dehydration'],
      ur: ['اچانک متلی، قے یا دست', 'پیٹ میں مروڑ، بخار اور سردی لگنا', 'جسمانی کمزوری'],
    },
    causes: {
      en: ['Undercooked poultry/meat or unpasteurized dairy', 'Unwashed raw salads rinsed in unsafe water', 'Leftover rice/curries stored unrefrigerated'],
      ur: ['ادھ کچا گوشت یا کچا دودھ', 'غیر محفوظ پانی سے دھلے کچے سلاد', 'فریج کے بغیر دیر تک رکھا باسی کھانا'],
    },
    riskFactors: {
      en: ['Street food prepared in warm weather without refrigeration', 'Young children, pregnant women, elderly'],
      ur: ['گرمیوں میں کھلے اور غیر محفوظ بازاری کھانے', 'بچے، حاملہ خواتین اور بزرگ'],
    },
    diagnosis: {
      en: 'Stool routine/culture/ova-parasite testing and hydration assessment by a doctor.',
      ur: 'ڈاکٹر کی ہدایت پر پاخانے کا ٹیسٹ اور کلچر۔',
    },
    treatment: {
      en: 'Rehydration with ORS; targeted antimicrobial therapy ONLY when prescribed after medical evaluation.',
      ur: 'او آر ایس کے ذریعے پانی کی بحالی اور ڈاکٹر کے معائنے کے بعد ضرورت کے مطابق ادویات۔',
    },
    nutritionConsiderations: {
      en: 'Avoid raw unpeeled produce and heavy spicy foods during recovery; eat freshly cooked simple foods.',
      ur: 'صحت یابی تک کچے سلاد اور تیز مصالحوں سے بچیں؛ تازہ پکی سادہ غذا لیں۔',
    },
    triggerFoods: {
      en: ['Raw street salads/chutneys, unboiled milk, oily street snacks'],
      ur: ['کچی چٹنیاں، بغیر ابلا دودھ اور تلی بازاری اشیاء'],
    },
    suitableFoods: {
      en: ['ORS, boiled water, khichdi, banana, soft toast, plain yogurt'],
      ur: ['نمکول، ابلا ہوا پانی، کھچڑی، کیلا، سادہ دہی'],
    },
    lifestyle: {
      en: 'Follow strict food temperature safety (cook thoroughly, refrigerate leftovers promptly).',
      ur: 'کھانا تازہ پکائیں اور بچا ہوا کھانا فوراً فریج میں رکھیں۔',
    },
    prevention: {
      en: 'Wash hands, separate raw meat from produce, wash vegetables under clean water, boil raw milk.',
      ur: 'ہاتھوں کی صفائی، کچے گوشت کی الگ کٹنگ اور صاف پانی کا استعمال۔',
    },
    whenToSeeDoctor: {
      en: ['Symptoms lasting >48 hours, persistent fever, or pregnant/elderly patients'],
      ur: ['48 گھنٹے سے زائد تکلیف، مسلسل بخار یا حمل کی حالت'],
    },
    emergencySigns: {
      en: ['Blood or mucus in stool, severe dehydration, dizziness, severe abdominal pain'],
      ur: ['پاخانے میں خون، شدید چکر یا پانی کی کمی'],
    },
    faqs: [
      {
        q: { en: 'Should antibiotics be taken immediately for every stomach upset?', ur: 'کیا ہر پیٹ خراب ہونے پر فوراً اینٹی بائیوٹک کھا لینی چاہیے؟' },
        a: { en: 'No. Most acute stomach infections are viral or self-limiting; unnecessary antibiotics disrupt healthy gut bacteria and should only be taken when prescribed.', ur: 'نہیں، اکثر پیٹ کے انفیکشن وائرل ہوتے ہیں؛ بلا ضرورت اینٹی بائیوٹک آنتوں کے مفید بیکٹیریا کو نقصان پہنچاتی ہے، اس لیے صرف ڈاکٹر کے مشورے سے لیں۔' },
      },
    ],
  },
  {
    id: 'functional-dyspepsia',
    name: { en: 'Functional Dyspepsia', ur: 'فنکشنل ڈسپیپسیا (اعصابی بدہضمی)' },
    organFocus: 'stomach',
    intro: {
      en: 'Recurring upper abdominal indigestion symptoms where standard endoscopy finds no visible ulcer or structural damage.',
      ur: 'اوپری پیٹ کی مسلسل تکلیف اور جلدی پیٹ بھرنے کا احساس جس میں اینڈوسکوپی کے باوجود کوئی زخم یا ساختی خرابی نہ ملے۔',
    },
    definition: {
      en: 'Chronic indigestion arising from gut-brain sensitivity and subtle stomach motility differences rather than a visible ulcer.',
      ur: 'معدے کی حرکت اور اعصابی حساسیت سے جڑی دائمی بدہضمی۔',
    },
    symptoms: {
      en: ['Early satiety (feeling full after a few bites)', 'Post-meal heaviness or epigastric burning', 'Symptoms fluctuating with stress'],
      ur: ['چند نوالوں کے بعد پیٹ بھر جانا', 'کھانے کے بعد بوجھ یا جلن', 'ذہنی دباؤ کے ساتھ علامات کا بڑھنا'],
    },
    causes: {
      en: ['Heightened gut-nerve sensitivity', 'Slightly slower gastric relaxation', 'Post-infectious gut changes and stress'],
      ur: ['معدے کے اعصاب کی حساسیت', 'معدے کے پھیلاؤ میں سستی', 'ذہنی دباؤ'],
    },
    riskFactors: {
      en: ['High stress or poor sleep', 'History of stomach infection'],
      ur: ['ذہنی دباؤ یا نیند کی کمی', 'ماضی میں پیٹ کا انفیکشن'],
    },
    diagnosis: {
      en: 'Diagnosed by a physician after ruling out H. pylori, ulcers, and celiac/gallbladder causes.',
      ur: 'معالج ایچ پائلوری، السر اور دیگر وجوہات خارج کرنے کے بعد اس کی تشخیص کرتے ہیں۔',
    },
    treatment: {
      en: 'Combination of small frequent meals, stress management, and physician-guided acid/motility/nerve-modulating medications.',
      ur: 'چھوٹی خوراک، ذہنی سکون اور ڈاکٹر کی تجویز کردہ مخصوص ادویات۔',
    },
    nutritionConsiderations: {
      en: 'Splitting 3 heavy meals into 5–6 smaller low-fat meals dramatically eases early fullness.',
      ur: 'تین بڑے کھانوں کے بجائے دن میں 5 تا 6 بار کم مقدار کھانا بہت مددگار ہوتا ہے۔',
    },
    triggerFoods: {
      en: ['Greasy fried foods, very spicy dishes, carbonated drinks, excess caffeine'],
      ur: ['چکنائی والے تلے کھانے، تیز مرچیں، سوڈا اور زیادہ کافی'],
    },
    suitableFoods: {
      en: ['Oatmeal, boiled rice, steamed vegetables, ripe banana, yogurt, poached fish/chicken'],
      ur: ['دلیہ، سادہ چاول، بھاپ میں پکی سبزیاں، کیلا، دہی اور نرم چکن/مچھلی'],
    },
    lifestyle: {
      en: 'Regular sleep, gentle daily walking, breathing exercises, and unhurried meal times.',
      ur: 'پوری نیند، روزانہ ہلکی چہل قدمی اور اطمینان سے کھانا۔',
    },
    prevention: {
      en: 'Consistent meal routines and stress hygiene.',
      ur: 'کھانے کے اوقات کی پابندی اور ذہنی تناؤ میں کمی۔',
    },
    whenToSeeDoctor: {
      en: ['Persistent symptoms >4 weeks or any weight loss/anemia'],
      ur: ['4 ہفتے سے زیادہ علامات رہیں یا وزن کم ہو'],
    },
    emergencySigns: {
      en: ['Vomiting blood, black stools, progressive difficulty swallowing'],
      ur: ['خون کی قے، سیاہ پاخانہ یا نگلنے میں بڑھتی ہوئی دشواری'],
    },
    faqs: [
      {
        q: { en: 'Is functional dyspepsia dangerous?', ur: 'کیا فنکشنل ڈسپیپسیا خطرناک بیماری ہے؟' },
        a: { en: 'It is a benign condition without structural damage, though medical evaluation is essential to rule out ulcers and personalize relief.', ur: 'اس میں معدے کو ساختی نقصان نہیں ہوتا، تاہم دیگر مسائل کو خارج کرنے کے لیے ڈاکٹر سے معائنہ ضروری ہے۔' },
      },
    ],
  },
  {
    id: 'gastroparesis',
    name: { en: 'Gastroparesis (Delayed Stomach Emptying)', ur: 'گیسٹروپیرسس (معدے کا دیر سے خالی ہونا)' },
    organFocus: 'stomach',
    intro: {
      en: 'A condition where stomach muscles move food into the small intestine more slowly than normal without any physical blockage.',
      ur: 'ایسی حالت جس میں کسی رکاوٹ کے بغیر معدے کے پٹھے خوراک کو آگے دھکیلنے میں سست ہو جاتے ہیں۔',
    },
    definition: {
      en: 'Delayed gastric emptying caused by impaired stomach neuromuscular motility or vagus nerve signaling.',
      ur: 'معدے کے خالی ہونے کی رفتار میں سستی۔',
    },
    symptoms: {
      en: ['Nausea and vomiting undigested food hours after eating', 'Feeling extremely full after just a few bites', 'Bloating and erratic blood sugar in diabetes'],
      ur: ['کھانے کے کئی گھنٹے بعد متلی یا قے', 'چند نوالوں میں پیٹ بھر جانا', 'اپھارہ اور شوگر کے مریضوں میں شوگر کا اتار چڑھاؤ'],
    },
    causes: {
      en: ['Long-standing diabetes affecting vagus nerve function', 'Post-surgical nerve injury or post-viral idiopathic causes'],
      ur: ['طویل مدتی ذیابیطس کا اعصاب پر اثر', 'سرجری یا وائرل انفیکشن کے بعد کی کیفیت'],
    },
    riskFactors: {
      en: ['Uncontrolled diabetes', 'Certain medications that slow gut motility'],
      ur: ['غیر متوازن ذیابیطس', 'معدے کی حرکت سست کرنے والی بعض ادویات'],
    },
    diagnosis: {
      en: 'Gastric emptying study after endoscopy rules out mechanical obstruction.',
      ur: 'اینڈوسکوپی کے بعد معدے کے خالی ہونے کا خصوصی ٹیسٹ۔',
    },
    treatment: {
      en: 'Blood glucose optimization, dietary texture modification, and physician-prescribed prokinetic/anti-nausea medications.',
      ur: 'شوگر کنٹرول، نرم خوراک اور معالج کی تجویز کردہ ادویات۔',
    },
    nutritionConsiderations: {
      en: 'Unlike standard high-fiber advice, gastroparesis often requires LOW-fat, LOW-insoluble-fiber, well-cooked/blended small meals 5–6 times daily.',
      ur: 'عام خوراک کے برعکس اس حالت میں کم چکنائی اور کم سخت فائبر والی نرم یا بلینڈ کی ہوئی چھوٹی خوراکیں دن میں 5 سے 6 بار بہتر رہتی ہیں۔',
    },
    triggerFoods: {
      en: ['High-fat fried foods and tough fibrous raw vegetables/skins', 'Whole nuts/seeds and large carbonated drinks'],
      ur: ['زیادہ چکنائی والی تلی اشیاء، کچے سخت چھلکے والی سبزیاں', 'ثابت گری دار میوہ جات اور سوڈا'],
    },
    suitableFoods: {
      en: ['Blended vegetable soups, mashed potato, soft white rice', 'Plain yogurt, smoothies, soft scrambled eggs, well-cooked peeled fruit'],
      ur: ['بلینڈ کیے ہوئے سبزی کے سوپ، میشڈ آلو، نرم چاول', 'دہی، اسموتھی، نرم انڈا اور چھیلا ہوا پکا پھل'],
    },
    lifestyle: {
      en: 'Stay upright for 1–2 hours after meals and take gentle walks.',
      ur: 'کھانے کے بعد 1 سے 2 گھنٹے سیدھے بیٹھیں یا ہلکی چہل قدمی کریں۔',
    },
    prevention: {
      en: 'Consistent blood sugar control in diabetes.',
      ur: 'ذیابیطس کے مریضوں میں شوگر کو قابو میں رکھنا۔',
    },
    whenToSeeDoctor: {
      en: ['Repeated vomiting of older food or inability to stay hydrated'],
      ur: ['پرانے کھانے کی قے یا پانی کی کمی کی صورت میں فوراً معالج سے ملیں'],
    },
    emergencySigns: {
      en: ['Severe dehydration, diabetic ketoacidosis signs, or severe abdominal pain'],
      ur: ['شدید پانی کی کمی یا شدید پیٹ درد'],
    },
    faqs: [
      {
        q: { en: 'Why is raw high-fiber salad hard for gastroparesis?', ur: 'گیسٹروپیرسس میں کچا زیادہ فائبر مشکل کیوں ہوتا ہے؟' },
        a: { en: 'Fat and tough insoluble fiber delay stomach emptying further; soft, well-cooked, low-fat foods pass into the intestine more easily.', ur: 'چکنائی اور سخت فائبر معدے میں زیادہ دیر رکتے ہیں؛ نرم اور کم چکنائی والی غذا آسانی سے آگے بڑھتی ہے۔' },
      },
    ],
  },
  {
    id: 'peptic-ulcer-disease',
    name: { en: 'Peptic Ulcer Disease', ur: 'پیپٹک السر بیماری' },
    organFocus: 'duodenum',
    intro: {
      en: 'Ulcers occurring in either the stomach lining (gastric) or the first part of the small intestine (duodenal ulcer).',
      ur: 'معدے کی اندرونی دیوار یا چھوٹی آنت کے ابتدائی حصے (ڈیوڈینم) میں بننے والے زخم۔',
    },
    definition: {
      en: 'Acid-peptic mucosal defects of the stomach or proximal duodenum.',
      ur: 'معدے اور ڈیوڈینم کی اندرونی سطح کے زخم۔',
    },
    symptoms: {
      en: ['Gnawing burning pain—duodenal pain often improves briefly with food and returns 2–3 hours later', 'Nighttime pain, bloating, nausea'],
      ur: ['پیٹ میں کترنے والا یا جلن دار درد جو خالی پیٹ یا رات کو بڑھ سکتا ہے', 'اپھارہ اور متلی'],
    },
    causes: {
      en: ['H. pylori infection (~70–80% of duodenal ulcers)', 'NSAID medications'],
      ur: ['ایچ پائلوری انفیکشن', 'درد کش ادویات (NSAIDs)'],
    },
    riskFactors: {
      en: ['Smoking, NSAIDs, H. pylori'],
      ur: ['تمباکو نوشی، درد کش گولیاں، ایچ پائلوری'],
    },
    diagnosis: {
      en: 'Endoscopy (EGD) and H. pylori diagnostic testing.',
      ur: 'اینڈوسکوپی اور ایچ پائلوری ٹیسٹ۔',
    },
    treatment: {
      en: 'Medical acid suppression plus H. pylori eradication when present and discontinuation of NSAIDs.',
      ur: 'تیزاب روکنے والی ادویات اور ایچ پائلوری کا مکمل علاج۔',
    },
    nutritionConsiderations: {
      en: 'Balanced gentle meals avoid empty-stomach acid irritation without provoking pain.',
      ur: 'متوازن وقفوں سے ہلکی غذا معدے میں خالی پیٹ تیزاب کی جلن کو کم رکھتی ہے۔',
    },
    triggerFoods: {
      en: ['Chilies, fried food, caffeine, citrus juice, alcohol'],
      ur: ['مرچ مصالحہ، تلی اشیاء، کافی، کھٹے جوس'],
    },
    suitableFoods: {
      en: ['Oatmeal, boiled rice, cooked carrots/pumpkin, banana, plain yogurt, boiled eggs'],
      ur: ['دلیہ، چاول، پکی گاجر/کدو، کیلا، سادہ دہی، ابلا انڈا'],
    },
    lifestyle: {
      en: 'Avoid smoking and late-night spicy eating.',
      ur: 'سگریٹ نوشی اور رات گئے مرغن کھانے ترک کریں۔',
    },
    prevention: {
      en: 'Safe medication use and H. pylori screening when symptomatic.',
      ur: 'درد کش گولیوں کا احتیاط سے استعمال۔',
    },
    whenToSeeDoctor: {
      en: ['Recurring burning stomach pain'],
      ur: ['بار بار معدے میں جلن کا درد'],
    },
    emergencySigns: {
      en: ['Vomiting blood, black tarry stools, sudden sharp rigid abdomen'],
      ur: ['خون کی قے، سیاہ پاخانہ، اچانک شدید پیٹ درد'],
    },
    faqs: [
      {
        q: { en: 'What is the difference between gastric and duodenal ulcers?', ur: 'گیسٹرک اور ڈیوڈینل السر میں کیا فرق ہے؟' },
        a: { en: 'Gastric ulcers occur inside the stomach; duodenal ulcers occur in the upper small intestine just past the stomach.', ur: 'گیسٹرک السر معدے میں جبکہ ڈیوڈینل السر معدے کے فوراً بعد چھوٹی آنت کے ابتدائی حصے میں ہوتا ہے۔' },
      },
    ],
  },
  {
    id: 'stomach-cancer',
    name: { en: 'Stomach Cancer (Educational Overview)', ur: 'معدے کا کینسر (آگاہی معلومات)' },
    organFocus: 'stomach',
    intro: {
      en: 'Abnormal malignant cell growth in the stomach lining; early medical evaluation of persistent warning symptoms is crucial.',
      ur: 'معدے کی اندرونی دیوار میں خلیوں کی غیر معمولی افزائش؛ ابتدائی علامات پر بروقت طبی معائنہ نہایت اہم ہے۔',
    },
    definition: {
      en: 'Malignant neoplasm arising most commonly from the gastric mucosal glands (adenocarcinoma).',
      ur: 'معدے کے خلیوں کی خطرناک رسولی۔',
    },
    symptoms: {
      en: ['Early stages often have mild or no symptoms', 'Persistent indigestion, early fullness after small amounts', 'Unexplained weight loss, poor appetite, persistent nausea/vomiting, fatigue from anemia'],
      ur: ['ابتدائی مراحل میں علامات ہلکی ہو سکتی ہیں', 'مسلسل بدہضمی یا تھوڑے کھانے میں پیٹ بھر جانا', 'بلا وجہ وزن میں تیزی سے کمی، بھوک نہ لگنا، خون کی کمی'],
    },
    causes: {
      en: ['Long-standing untreated H. pylori gastritis', 'Smoking, heavy salted/smoked/pickled diets, genetic susceptibility'],
      ur: ['طویل عرصے تک نظر انداز کیا گیا ایچ پائلوری انفیکشن', 'تمباکو نوشی، زیادہ نمکین اور محفوظ شدہ گوشت، خاندانی رجحان'],
    },
    riskFactors: {
      en: ['Age >55, chronic H. pylori, smoking, pernicious anemia, family history'],
      ur: ['55 سال سے زائد عمر، تمباکو نوشی، خاندانی تاریخ'],
    },
    diagnosis: {
      en: 'Upper GI endoscopy (EGD) with biopsy and CT/staging imaging performed by oncology/gastroenterology specialists.',
      ur: 'اینڈوسکوپی، بائیوپسی اور اسکین کے ذریعے ماہرین تشخیص کرتے ہیں۔',
    },
    treatment: {
      en: 'Managed strictly by specialized oncology teams using surgery, chemotherapy, targeted therapy, radiation, and clinical nutrition support.',
      ur: 'علاج صرف ماہرِ کینسر اور سرجن کی نگرانی میں سرجری، کیموتھراپی اور خصوصی غذائی مدد سے ہوتا ہے۔',
    },
    nutritionConsiderations: {
      en: 'Under clinical dietitian supervision, small high-protein, nutrient-dense soft meals help maintain weight and strength during treatment. Food never replaces cancer treatment.',
      ur: 'علاج کے دوران ماہرِ غذائیت کی نگرانی میں زیادہ پروٹین اور توانائی والی نرم غذائیں طاقت برقرار رکھنے میں مدد دیتی ہیں۔ خوراک علاج کا متبادل نہیں ہے۔',
    },
    triggerFoods: {
      en: ['Charred, heavily smoked, and heavily salted pickled meats', 'Tobacco and alcohol'],
      ur: ['زیادہ جلے ہوئے، دھواں دیے اور زیادہ نمکین محفوظ شدہ گوشت', 'تمباکو اور الکحل'],
    },
    suitableFoods: {
      en: ['Fresh vegetables, fruits, lean proteins, and dietitian-tailored soft nourishing meals'],
      ur: ['تازہ سبزیاں، پھل اور ماہرِ غذائیت کی تجویز کردہ پروٹین سے بھرپور نرم غذائیں'],
    },
    lifestyle: {
      en: 'Avoid smoking, eat plenty of fresh produce, limit heavily salted preserved foods, and treat H. pylori promptly.',
      ur: 'تمباکو نوشی سے بچیں، تازہ پھل و سبزیاں کھائیں اور ایچ پائلوری کا وقت پر علاج کروائیں۔',
    },
    prevention: {
      en: 'Fresh diet rich in fruits/vegetables, safe water, H. pylori management, and smoking cessation.',
      ur: 'تازہ متوازن غذا، صاف پانی اور تمباکو نوشی سے اجتناب۔',
    },
    whenToSeeDoctor: {
      en: ['New persistent indigestion over age 50, unexplained weight loss, persistent trouble swallowing, or unexplained iron-deficiency anemia'],
      ur: ['50 سال کے بعد نئی مسلسل بدہضمی، بلا وجہ وزن گرنا، نگلنے میں دشواری یا خون کی کمی'],
    },
    emergencySigns: {
      en: ['Vomiting blood, black tarry stools, severe persistent vomiting unable to keep liquids down'],
      ur: ['خون کی قے، سیاہ پاخانہ یا مسلسل شدید قے'],
    },
    faqs: [
      {
        q: { en: 'Does having indigestion mean stomach cancer?', ur: 'کیا بدہضمی کا مطلب معدے کا کینسر ہوتا ہے؟' },
        a: { en: 'No—most indigestion is caused by common, treatable issues like acidity, gastritis, or functional dyspepsia. Still, persistent symptoms or weight loss must be evaluated by a physician.', ur: 'نہیں، زیادہ تر بدہضمی عام تیزابیت یا گیسٹرائٹس کی وجہ سے ہوتی ہے، تاہم مسلسل علامات یا وزن کی کمی پر ڈاکٹر سے چیک اپ کروانا ضروری ہے۔' },
      },
    ],
  },
];
