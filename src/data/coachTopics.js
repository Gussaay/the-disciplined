// Speaking-coach topics: one a day, IELTS Part 1 style. Each topic has
// three short questions and a small bank of useful words with Arabic
// glosses. Original content written for this app, graded around B1–B2.
export const TOPICS = [
  {
    id: 'hometown', title: { en: 'Your hometown', ar: 'مدينتك' },
    questions: ['Where is your hometown?', 'What do you like most about it?', 'Has it changed much in recent years?'],
    words: [{ w: 'hometown', ar: 'مسقط الرأس' }, { w: 'crowded', ar: 'مزدحم' }, { w: 'peaceful', ar: 'هادئ' }, { w: 'grow up', ar: 'ينشأ / يكبر' }, { w: 'neighbourhood', ar: 'الحي' }],
  },
  {
    id: 'daily-routine', title: { en: 'Daily routine', ar: 'الروتين اليومي' },
    questions: ['What time do you usually get up?', 'What is the busiest part of your day?', 'How do you relax in the evening?'],
    words: [{ w: 'routine', ar: 'روتين' }, { w: 'usually', ar: 'عادةً' }, { w: 'busy schedule', ar: 'جدول مزدحم' }, { w: 'wind down', ar: 'يسترخي' }, { w: 'early bird', ar: 'شخص يصحو مبكراً' }],
  },
  {
    id: 'work', title: { en: 'Work', ar: 'العمل' },
    questions: ['What do you do for a living?', 'What do you enjoy about your job?', 'Would you like to change anything about your work?'],
    words: [{ w: 'colleague', ar: 'زميل عمل' }, { w: 'responsibility', ar: 'مسؤولية' }, { w: 'salary', ar: 'راتب' }, { w: 'career', ar: 'مسار مهني' }, { w: 'demanding', ar: 'يتطلب جهداً' }],
  },
  {
    id: 'family', title: { en: 'Family', ar: 'الأسرة' },
    questions: ['Do you come from a large family?', 'Who are you closest to in your family?', 'How often do you spend time together?'],
    words: [{ w: 'relative', ar: 'قريب (من الأهل)' }, { w: 'close to', ar: 'مقرّب من' }, { w: 'bring up', ar: 'يربّي' }, { w: 'supportive', ar: 'داعم' }, { w: 'generation', ar: 'جيل' }],
  },
  {
    id: 'food', title: { en: 'Food', ar: 'الطعام' },
    questions: ['What is your favourite dish?', 'Do you prefer eating at home or in restaurants?', 'Can you cook? What can you make?'],
    words: [{ w: 'dish', ar: 'طبق / أكلة' }, { w: 'ingredient', ar: 'مكوّن' }, { w: 'spicy', ar: 'حار / متبّل' }, { w: 'recipe', ar: 'وصفة' }, { w: 'appetite', ar: 'شهية' }],
  },
  {
    id: 'health', title: { en: 'Health', ar: 'الصحة' },
    questions: ['What do you do to stay healthy?', 'How often do you exercise?', 'Do you sleep enough?'],
    words: [{ w: 'exercise', ar: 'يتمرن' }, { w: 'balanced diet', ar: 'غذاء متوازن' }, { w: 'habit', ar: 'عادة' }, { w: 'energy', ar: 'طاقة' }, { w: 'regularly', ar: 'بانتظام' }],
  },
  {
    id: 'travel', title: { en: 'Travel', ar: 'السفر' },
    questions: ['Do you like travelling?', 'Which place would you most like to visit?', 'Do you prefer travelling alone or with others?'],
    words: [{ w: 'destination', ar: 'وجهة' }, { w: 'journey', ar: 'رحلة' }, { w: 'abroad', ar: 'في الخارج' }, { w: 'book a flight', ar: 'يحجز طيراناً' }, { w: 'sightseeing', ar: 'مشاهدة المعالم' }],
  },
  {
    id: 'weather', title: { en: 'Weather and seasons', ar: 'الطقس والفصول' },
    questions: ['What is the weather like in your country?', 'Which season do you like best?', 'Does the weather change your mood?'],
    words: [{ w: 'season', ar: 'فصل (من السنة)' }, { w: 'humid', ar: 'رطب' }, { w: 'breeze', ar: 'نسيم' }, { w: 'forecast', ar: 'نشرة الطقس' }, { w: 'temperature', ar: 'درجة الحرارة' }],
  },
  {
    id: 'technology', title: { en: 'Technology', ar: 'التقنية' },
    questions: ['How much time do you spend on your phone?', 'Which app do you use most?', 'Has technology made life easier?'],
    words: [{ w: 'device', ar: 'جهاز' }, { w: 'screen time', ar: 'وقت الشاشة' }, { w: 'convenient', ar: 'مريح / عملي' }, { w: 'social media', ar: 'وسائل التواصل' }, { w: 'addicted', ar: 'مدمن' }],
  },
  {
    id: 'free-time', title: { en: 'Free time', ar: 'وقت الفراغ' },
    questions: ['What do you do in your free time?', 'Do you have enough free time?', 'What hobby would you like to try?'],
    words: [{ w: 'hobby', ar: 'هواية' }, { w: 'spare time', ar: 'وقت فراغ' }, { w: 'take up', ar: 'يبدأ هواية' }, { w: 'relaxing', ar: 'مريح' }, { w: 'indoor', ar: 'داخلي' }],
  },
  {
    id: 'friends', title: { en: 'Friends', ar: 'الأصدقاء' },
    questions: ['Do you have many friends?', 'What do you usually do with your friends?', 'What makes a good friend?'],
    words: [{ w: 'friendship', ar: 'صداقة' }, { w: 'trust', ar: 'يثق' }, { w: 'hang out', ar: 'يخرج مع الأصدقاء' }, { w: 'loyal', ar: 'وفيّ' }, { w: 'in common', ar: 'مشترك' }],
  },
  {
    id: 'learning-english', title: { en: 'Learning English', ar: 'تعلّم الإنجليزية' },
    questions: ['Why are you learning English?', 'What is the hardest part of English for you?', 'How do you practise speaking?'],
    words: [{ w: 'fluent', ar: 'طليق' }, { w: 'pronunciation', ar: 'نطق' }, { w: 'vocabulary', ar: 'مفردات' }, { w: 'improve', ar: 'يتحسّن' }, { w: 'confidence', ar: 'ثقة' }],
  },
  {
    id: 'home', title: { en: 'Home', ar: 'البيت' },
    questions: ['Do you live in a house or a flat?', 'Which is your favourite room?', 'Would you like to move one day?'],
    words: [{ w: 'flat', ar: 'شقة' }, { w: 'furniture', ar: 'أثاث' }, { w: 'cosy', ar: 'دافئ ومريح' }, { w: 'rent', ar: 'يستأجر' }, { w: 'balcony', ar: 'شرفة' }],
  },
  {
    id: 'transport', title: { en: 'Getting around', ar: 'المواصلات' },
    questions: ['How do you usually travel to work?', 'Is traffic a problem in your city?', 'Do you enjoy driving?'],
    words: [{ w: 'traffic jam', ar: 'زحمة مرور' }, { w: 'public transport', ar: 'مواصلات عامة' }, { w: 'passenger', ar: 'راكب' }, { w: 'journey', ar: 'رحلة' }, { w: 'on foot', ar: 'مشياً' }],
  },
  {
    id: 'shopping', title: { en: 'Shopping', ar: 'التسوق' },
    questions: ['Do you enjoy shopping?', 'Do you prefer shops or online shopping?', 'What was the last thing you bought?'],
    words: [{ w: 'customer', ar: 'زبون' }, { w: 'discount', ar: 'خصم' }, { w: 'price', ar: 'سعر' }, { w: 'deliver', ar: 'يوصّل' }, { w: 'bargain', ar: 'صفقة جيدة' }],
  },
  {
    id: 'movies', title: { en: 'Films and series', ar: 'الأفلام والمسلسلات' },
    questions: ['What kind of films do you like?', 'Do you prefer the cinema or watching at home?', 'Which film have you seen more than once?'],
    words: [{ w: 'genre', ar: 'نوع (فني)' }, { w: 'actor', ar: 'ممثل' }, { w: 'subtitle', ar: 'ترجمة' }, { w: 'episode', ar: 'حلقة' }, { w: 'recommend', ar: 'يرشّح / ينصح بـ' }],
  },
  {
    id: 'music', title: { en: 'Music', ar: 'الموسيقى' },
    questions: ['What music do you listen to?', 'When do you usually listen to music?', 'Can you play an instrument?'],
    words: [{ w: 'melody', ar: 'لحن' }, { w: 'lyrics', ar: 'كلمات الأغنية' }, { w: 'instrument', ar: 'آلة موسيقية' }, { w: 'perform', ar: 'يؤدي / يعزف' }, { w: 'rhythm', ar: 'إيقاع' }],
  },
  {
    id: 'sport', title: { en: 'Sport', ar: 'الرياضة' },
    questions: ['Do you play any sports?', 'Which sport do you like watching?', 'Is sport important for children?'],
    words: [{ w: 'team', ar: 'فريق' }, { w: 'match', ar: 'مباراة' }, { w: 'coach', ar: 'مدرب' }, { w: 'compete', ar: 'يتنافس' }, { w: 'championship', ar: 'بطولة' }],
  },
  {
    id: 'books', title: { en: 'Reading', ar: 'القراءة' },
    questions: ['Do you read much?', 'What was the last book you read?', 'Do you prefer paper books or e-books?'],
    words: [{ w: 'novel', ar: 'رواية' }, { w: 'author', ar: 'مؤلف' }, { w: 'chapter', ar: 'فصل (من كتاب)' }, { w: 'borrow', ar: 'يستعير' }, { w: 'knowledge', ar: 'معرفة' }],
  },
  {
    id: 'weekend', title: { en: 'Weekends', ar: 'عطلة نهاية الأسبوع' },
    questions: ['What do you usually do at the weekend?', 'Is the weekend long enough?', 'What did you do last weekend?'],
    words: [{ w: 'day off', ar: 'يوم إجازة' }, { w: 'plan ahead', ar: 'يخطط مسبقاً' }, { w: 'gathering', ar: 'تجمع' }, { w: 'lazy', ar: 'كسول' }, { w: 'outdoors', ar: 'في الهواء الطلق' }],
  },
  {
    id: 'childhood', title: { en: 'Childhood', ar: 'الطفولة' },
    questions: ['Where did you spend your childhood?', 'What games did you play as a child?', 'What was your favourite subject at school?'],
    words: [{ w: 'childhood', ar: 'طفولة' }, { w: 'memory', ar: 'ذكرى' }, { w: 'playground', ar: 'ساحة لعب' }, { w: 'subject', ar: 'مادة دراسية' }, { w: 'miss', ar: 'يفتقد' }],
  },
  {
    id: 'money', title: { en: 'Money', ar: 'المال' },
    questions: ['Are you good at saving money?', 'What do you spend most money on?', 'Is money important for happiness?'],
    words: [{ w: 'save up', ar: 'يدّخر' }, { w: 'spend', ar: 'ينفق' }, { w: 'expensive', ar: 'غالي' }, { w: 'afford', ar: 'يتحمل التكلفة' }, { w: 'budget', ar: 'ميزانية' }],
  },
  {
    id: 'future-plans', title: { en: 'Future plans', ar: 'خطط المستقبل' },
    questions: ['What are your plans for next year?', 'Where do you see yourself in five years?', 'Is there a skill you want to learn?'],
    words: [{ w: 'goal', ar: 'هدف' }, { w: 'achieve', ar: 'يحقق' }, { w: 'plan', ar: 'خطة' }, { w: 'opportunity', ar: 'فرصة' }, { w: 'look forward to', ar: 'يتطلع إلى' }],
  },
  {
    id: 'clothes', title: { en: 'Clothes and style', ar: 'الملابس' },
    questions: ['What kind of clothes do you usually wear?', 'Do you follow fashion?', 'What do you wear for work?'],
    words: [{ w: 'outfit', ar: 'طقم ملابس' }, { w: 'comfortable', ar: 'مريح' }, { w: 'fashionable', ar: 'على الموضة' }, { w: 'size', ar: 'مقاس' }, { w: 'fit', ar: 'يناسب المقاس' }],
  },
  {
    id: 'animals', title: { en: 'Animals and pets', ar: 'الحيوانات' },
    questions: ['Do you have a pet?', 'Which animal do you find most interesting?', 'Are pets good for children?'],
    words: [{ w: 'pet', ar: 'حيوان أليف' }, { w: 'feed', ar: 'يطعم' }, { w: 'wild', ar: 'بري' }, { w: 'species', ar: 'نوع / فصيلة' }, { w: 'take care of', ar: 'يعتني بـ' }],
  },
  {
    id: 'internet', title: { en: 'The internet', ar: 'الإنترنت' },
    questions: ['What do you mostly use the internet for?', 'Could you live without the internet?', 'Is the internet safe for children?'],
    words: [{ w: 'search', ar: 'يبحث' }, { w: 'website', ar: 'موقع' }, { w: 'download', ar: 'ينزّل' }, { w: 'password', ar: 'كلمة سر' }, { w: 'online', ar: 'عبر الإنترنت' }],
  },
  {
    id: 'holidays', title: { en: 'Holidays', ar: 'الإجازات' },
    questions: ['How do you spend public holidays?', 'What is your favourite holiday of the year?', 'Do you travel during holidays?'],
    words: [{ w: 'celebrate', ar: 'يحتفل' }, { w: 'festival', ar: 'مهرجان / عيد' }, { w: 'tradition', ar: 'تقليد' }, { w: 'gather', ar: 'يجتمع' }, { w: 'occasion', ar: 'مناسبة' }],
  },
  {
    id: 'study', title: { en: 'Study and school', ar: 'الدراسة' },
    questions: ['What did you study?', 'Did you enjoy school?', 'How do you learn best: alone or in a group?'],
    words: [{ w: 'degree', ar: 'شهادة جامعية' }, { w: 'exam', ar: 'امتحان' }, { w: 'concentrate', ar: 'يركّز' }, { w: 'revise', ar: 'يراجع دروسه' }, { w: 'qualification', ar: 'مؤهل' }],
  },
  {
    id: 'city-village', title: { en: 'City or village life', ar: 'حياة المدينة والقرية' },
    questions: ['Do you prefer the city or the countryside?', 'What are the advantages of city life?', 'Where would you like to live when you are older?'],
    words: [{ w: 'countryside', ar: 'الريف' }, { w: 'advantage', ar: 'ميزة' }, { w: 'crowded', ar: 'مزدحم' }, { w: 'fresh air', ar: 'هواء نقي' }, { w: 'facility', ar: 'مرفق / خدمة' }],
  },
  {
    id: 'communication', title: { en: 'Staying in touch', ar: 'التواصل مع الناس' },
    questions: ['How do you keep in touch with friends far away?', 'Do you prefer calls or messages?', 'How often do you meet friends face to face?'],
    words: [{ w: 'keep in touch', ar: 'يبقى على تواصل' }, { w: 'message', ar: 'رسالة' }, { w: 'face to face', ar: 'وجهاً لوجه' }, { w: 'reply', ar: 'يرد' }, { w: 'conversation', ar: 'محادثة' }],
  },
];
