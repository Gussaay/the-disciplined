// Original graded readers, one per level, with comprehension questions.
// Written for The Disciplined; grow this list level by level.
export const GRADED_READERS = [
  {
    id: 'reader-a1-market', level: 'A1',
    title: { en: 'Sara at the Market', ar: 'سارة في السوق' },
    text: 'Sara goes to the market in the morning. She buys bread, milk, and eggs. The man smiles and says, "Good morning!" Sara pays ten pounds. She walks home and makes breakfast for her family.',
    words: [{ w: 'market', ar: 'سوق' }, { w: 'buys', ar: 'تشتري' }, { w: 'pays', ar: 'تدفع' }],
    questions: [
      { q: 'When does Sara go to the market?', options: ['In the morning', 'At night', 'At noon'], answer: 0 },
      { q: 'What does she buy?', options: ['Rice and tea', 'Bread, milk, and eggs', 'Fruit only'], answer: 1 },
    ],
  },
  {
    id: 'reader-a2-bus', level: 'A2',
    title: { en: 'The Late Bus', ar: 'الحافلة المتأخرة' },
    text: 'Omar waited for the bus for twenty minutes, but it did not come. He was worried because his class started at nine. Finally, a taxi stopped, and the driver took him to the university. He arrived five minutes late, but the teacher smiled and let him in.',
    words: [{ w: 'waited', ar: 'انتظر' }, { w: 'worried', ar: 'قلق' }, { w: 'finally', ar: 'أخيراً' }],
    questions: [
      { q: 'How long did Omar wait?', options: ['Five minutes', 'Twenty minutes', 'One hour'], answer: 1 },
      { q: 'How did he reach the university?', options: ['By bus', 'On foot', 'By taxi'], answer: 2 },
    ],
  },
  {
    id: 'reader-b1-clinic', level: 'B1',
    title: { en: 'A Busy Morning at the Clinic', ar: 'صباح مزدحم في العيادة' },
    text: 'Dr Layla arrived at the clinic early because many children were waiting. A mother explained that her son had a fever since the night before. Layla examined the boy carefully, asked about his appetite, and prescribed medicine. Before leaving, the mother thanked her and promised to return in three days if the fever continued.',
    words: [{ w: 'examined', ar: 'فحصت' }, { w: 'appetite', ar: 'شهية' }, { w: 'prescribed', ar: 'وصفت دواء' }],
    questions: [
      { q: 'Why did Dr Layla arrive early?', options: ['Many children were waiting', 'She had a meeting', 'The clinic was closed'], answer: 0 },
      { q: 'When should the mother return?', options: ['Tomorrow', 'In three days if fever continues', 'Next month'], answer: 1 },
    ],
  },
  {
    id: 'reader-b2-habits', level: 'B2',
    title: { en: 'Why Small Habits Win', ar: 'لماذا تنتصر العادات الصغيرة' },
    text: 'People often overestimate what they can achieve in a week and underestimate what steady effort produces in a year. A learner who reads ten minutes daily will finish several books, while another who waits for a free month may never begin. The secret is not intensity but consistency: small actions, repeated without negotiation, quietly compound into skill.',
    words: [{ w: 'overestimate', ar: 'يبالغ في التقدير' }, { w: 'steady', ar: 'ثابت' }, { w: 'compound', ar: 'يتراكم' }],
    questions: [
      { q: 'What is the main idea?', options: ['Intensity matters most', 'Consistency beats intensity', 'Reading is easy'], answer: 1 },
      { q: 'What happens to ten minutes daily?', options: ['It is wasted', 'It compounds into skill', 'It causes stress'], answer: 1 },
    ],
  },
];

// Short level exam: pass at 70% to earn the in-app certificate.
export const LEVEL_EXAMS = {
  A1: [
    { q: 'She ___ a doctor.', options: ['is', 'are', 'am'], answer: 0 },
    { q: 'I have two ___.', options: ['child', 'children', 'childs'], answer: 1 },
    { q: '___ you like tea?', options: ['Does', 'Do', 'Is'], answer: 1 },
    { q: 'The book is ___ the table.', options: ['on', 'in Monday', 'at yesterday'], answer: 0 },
    { q: 'He ___ to school every day.', options: ['go', 'goes', 'going'], answer: 1 },
  ],
  A2: [
    { q: 'We ___ to Cairo last week.', options: ['go', 'went', 'gone'], answer: 1 },
    { q: 'She is taller ___ her sister.', options: ['then', 'than', 'that'], answer: 1 },
    { q: 'I have lived here ___ 2020.', options: ['for', 'since', 'from'], answer: 1 },
    { q: 'You ___ smoke in the hospital.', options: ['must not', 'need not to', 'not must'], answer: 0 },
    { q: 'If it rains, we ___ at home.', options: ['stay', 'will stay', 'stayed'], answer: 1 },
  ],
  B1: [
    { q: 'I have just ___ my homework.', options: ['finish', 'finished', 'finishing'], answer: 1 },
    { q: 'The report ___ yesterday.', options: ['wrote', 'was written', 'has write'], answer: 1 },
    { q: 'She asked me where I ___.', options: ['live', 'lived', 'lives'], answer: 1 },
    { q: 'Despite ___ tired, he continued.', options: ['be', 'being', 'been'], answer: 1 },
    { q: 'You had better ___ early.', options: ['to leave', 'leave', 'leaving'], answer: 1 },
  ],
  B2: [
    { q: 'Had I known, I ___ differently.', options: ['will act', 'would have acted', 'act'], answer: 1 },
    { q: 'The findings are consistent ___ earlier studies.', options: ['with', 'to', 'for'], answer: 0 },
    { q: 'Scarcely ___ when the phone rang.', options: ['he had arrived', 'had he arrived', 'he arrives'], answer: 1 },
    { q: 'The drug is contraindicated ___ pregnancy.', options: ['in', 'on', 'at'], answer: 0 },
    { q: 'It is essential that he ___ present.', options: ['is', 'be', 'was'], answer: 1 },
  ],
};
