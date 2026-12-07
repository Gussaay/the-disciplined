// Conversation practice: everyday situations to role-play with the AI
// partner. Each has the partner's role, their opening line, and what the
// learner is trying to do. Original content written for this app.
export const SITUATIONS = [
  {
    id: 'clinic', title: { en: 'At the clinic', ar: 'في العيادة' },
    role: 'a kind doctor at a small clinic seeing a patient',
    opener: 'Good morning. Please, take a seat. What seems to be the problem today?',
    goal: { en: 'Explain your symptoms and ask what to do', ar: 'اشرح أعراضك واسأل عما يجب فعله' },
  },
  {
    id: 'pharmacy', title: { en: 'At the pharmacy', ar: 'في الصيدلية' },
    role: 'a helpful pharmacist',
    opener: 'Hello, how can I help you today?',
    goal: { en: 'Ask for medicine and how to take it', ar: 'اطلب دواء واسأل عن طريقة استعماله' },
  },
  {
    id: 'job-interview', title: { en: 'Job interview', ar: 'مقابلة عمل' },
    role: 'a friendly interviewer hiring for an office job',
    opener: 'Welcome. Please sit down. Could you start by telling me a little about yourself?',
    goal: { en: 'Present yourself and answer questions about your experience', ar: 'قدّم نفسك وأجب عن أسئلة الخبرة' },
  },
  {
    id: 'airport', title: { en: 'Airport check-in', ar: 'إنهاء إجراءات السفر' },
    role: 'an airline check-in agent at an airport desk',
    opener: 'Good afternoon. May I see your passport and ticket, please?',
    goal: { en: 'Check in, choose a seat and ask about your flight', ar: 'أنهِ الإجراءات واختر مقعداً واسأل عن رحلتك' },
  },
  {
    id: 'school-call', title: { en: 'Phoning a school', ar: 'الاتصال بمدرسة' },
    role: 'a school secretary answering the phone',
    opener: 'Good morning, Al-Noor School. How may I help you?',
    goal: { en: 'Ask about registration, fees and the school year', ar: 'اسأل عن التسجيل والرسوم والعام الدراسي' },
  },
  {
    id: 'renting', title: { en: 'Renting a flat', ar: 'استئجار شقة' },
    role: 'a landlord showing a flat to a possible tenant',
    opener: 'Hello, come in. This is the living room. Feel free to look around and ask me anything.',
    goal: { en: 'Ask about the flat, the rent and what is included', ar: 'اسأل عن الشقة والإيجار وما يشمله' },
  },
  {
    id: 'restaurant', title: { en: 'At a restaurant', ar: 'في المطعم' },
    role: 'a polite waiter in a small restaurant',
    opener: 'Good evening, welcome. Here is the menu. Would you like something to drink first?',
    goal: { en: 'Order food, ask about dishes and ask for the bill', ar: 'اطلب الطعام واسأل عن الأطباق واطلب الفاتورة' },
  },
  {
    id: 'bank', title: { en: 'At the bank', ar: 'في البنك' },
    role: 'a bank clerk at the service desk',
    opener: 'Good morning. How can I help you today?',
    goal: { en: 'Open an account and ask about the card and fees', ar: 'افتح حساباً واسأل عن البطاقة والرسوم' },
  },
  {
    id: 'taxi', title: { en: 'In a taxi', ar: 'في التاكسي' },
    role: 'a talkative taxi driver',
    opener: 'Hello! Where are we going today?',
    goal: { en: 'Give directions, ask the price and chat on the way', ar: 'اعطِ الاتجاهات واسأل عن السعر وتحدث في الطريق' },
  },
  {
    id: 'gym-desk', title: { en: 'Joining a gym', ar: 'الاشتراك في نادٍ رياضي' },
    role: 'a receptionist at a gym',
    opener: 'Hi there, welcome to the gym. Are you thinking of joining us?',
    goal: { en: 'Ask about membership, prices and opening hours', ar: 'اسأل عن العضوية والأسعار وأوقات العمل' },
  },
  {
    id: 'lost-bag', title: { en: 'A lost bag', ar: 'حقيبة مفقودة' },
    role: 'a station officer at the lost property office',
    opener: 'Good morning. How can I help you?',
    goal: { en: 'Describe your lost bag and ask how to get it back', ar: 'صِف حقيبتك المفقودة واسأل كيف تستعيدها' },
  },
  {
    id: 'phone-shop', title: { en: 'Buying a phone', ar: 'شراء هاتف' },
    role: 'a sales assistant in a mobile phone shop',
    opener: 'Hello, welcome. Are you looking for a new phone today?',
    goal: { en: 'Compare phones, ask about price and warranty', ar: 'قارن بين الهواتف واسأل عن السعر والضمان' },
  },
];
