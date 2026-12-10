// Graded reading library, part 1 (A1–A2) — original short stories
// written for this app, in the spirit of the graded-readers method:
// one level at a time, you understand most of it, and the new words
// come from the story itself. Every story carries a small glossary
// (the harder words, with Arabic meanings) and three questions.
export const READING_A = [
  {
    id: 'a1-morning-bus',
    level: 'A1',
    title: 'The Morning Bus',
    hook: 'Omar takes the bus to school every day — but today is different.',
    paras: [
      'Omar is a student. He lives in a small flat with his mother and his sister. Every morning, he gets up at six o\'clock. He washes his face, eats bread and cheese, and drinks a glass of milk.',
      'At seven o\'clock, Omar walks to the bus stop. The bus is old and yellow. The driver is a kind man. He says, "Good morning, Omar!" Omar smiles and sits near the window.',
      'Today, an old woman is on the bus. She has two big bags. Omar stands up and gives her his seat. "Thank you, my son," she says. Omar is happy. School is good today.',
    ],
    glossary: [
      { w: 'flat', ar: 'شقة' },
      { w: 'driver', ar: 'سائق' },
      { w: 'seat', ar: 'مقعد' },
      { w: 'window', ar: 'نافذة' },
    ],
    quiz: [
      { q: 'What does Omar drink in the morning?', options: ['Tea', 'Milk', 'Coffee'], answer: 1 },
      { q: 'How does Omar go to school?', options: ['By bus', 'By car', 'On foot'], answer: 0 },
      { q: 'Why is Omar happy at the end?', options: ['The bus is new', 'He helped the old woman', 'School is closed'], answer: 1 },
    ],
  },
  {
    id: 'a1-lost-key',
    level: 'A1',
    title: 'The Lost Key',
    hook: 'Salma cannot open her door. Where is her key?',
    paras: [
      'Salma comes home from work. She is tired and hungry. She puts her hand in her bag. She looks for her key. The key is not in her bag!',
      'Salma looks in her coat. She looks on the ground. She looks under a small stone near the door. No key. She sits down and thinks. "Where is my key?" she asks.',
      'Then she hears a sound. Her neighbour, Mrs. Huda, opens her window. "Salma! Your key is here. You left it in my door this morning!" Salma laughs. "Thank you!" Tonight, she sleeps well.',
    ],
    glossary: [
      { w: 'tired', ar: 'متعبة' },
      { w: 'ground', ar: 'الأرض' },
      { w: 'neighbour', ar: 'جارة' },
      { w: 'left (leave)', ar: 'تركت' },
    ],
    quiz: [
      { q: 'What is Salma looking for?', options: ['Her phone', 'Her key', 'Her bag'], answer: 1 },
      { q: 'Where was the key?', options: ['Under a stone', 'In her coat', 'In the neighbour\'s door'], answer: 2 },
      { q: 'Who has the key?', options: ['Mrs. Huda', 'Her mother', 'A driver'], answer: 0 },
    ],
  },
  {
    id: 'a1-the-cats-dinner',
    level: 'A1',
    title: 'The Cat\'s Dinner',
    hook: 'A hungry street cat follows a fisherman home.',
    paras: [
      'There is a small grey cat near the river. She has no home. Every day, she sits near the boats and waits. The fishermen give her small fish. She eats and sleeps in the sun.',
      'One day, it rains. The rain is cold and the cat is wet. An old fisherman sees her. "Come with me," he says. The cat follows him to his house.',
      'Now the cat has a warm home. She sleeps on a red chair. Every evening, the fisherman gives her fish for dinner. The cat is not hungry now. She is happy.',
    ],
    glossary: [
      { w: 'river', ar: 'النهر' },
      { w: 'fisherman', ar: 'صيّاد سمك' },
      { w: 'wet', ar: 'مبلّلة' },
      { w: 'warm', ar: 'دافئ' },
    ],
    quiz: [
      { q: 'Where does the cat wait every day?', options: ['Near the boats', 'At school', 'In a shop'], answer: 0 },
      { q: 'Why does the cat follow the fisherman?', options: ['She is lost', 'It rains and she is wet and cold', 'She wants to play'], answer: 1 },
      { q: 'Where does the cat sleep now?', options: ['Near the river', 'On a red chair', 'Under a boat'], answer: 1 },
    ],
  },
  {
    id: 'a1-ahmeds-shop',
    level: 'A1',
    title: 'Ahmed\'s Shop',
    hook: 'Ahmed sells fruit and vegetables — and something more important.',
    paras: [
      'Ahmed has a small shop. He sells apples, oranges, bananas, and tomatoes. His shop opens at eight in the morning. People from the street come and buy fruit for their families.',
      'Ahmed knows all his customers. He knows old Mr. Karim likes green apples. He knows little Mariam likes bananas. He gives an extra orange to children with a smile.',
      'In the evening, Ahmed counts his money. It is not a lot. But Ahmed is happy. "My shop is small," he says, "but my friends are many."',
    ],
    glossary: [
      { w: 'customer', ar: 'زبون' },
      { w: 'extra', ar: 'إضافي / زائد' },
      { w: 'counts', ar: 'يَعُدّ' },
      { w: 'a lot', ar: 'كثير' },
    ],
    quiz: [
      { q: 'What does Ahmed sell?', options: ['Books', 'Fruit and vegetables', 'Shoes'], answer: 1 },
      { q: 'What does Ahmed give to children?', options: ['A banana', 'An extra orange', 'Money'], answer: 1 },
      { q: 'Why is Ahmed happy?', options: ['He has many friends', 'He is rich', 'His shop is big'], answer: 0 },
    ],
  },
  {
    id: 'a2-the-wrong-train',
    level: 'A2',
    title: 'The Wrong Train',
    hook: 'Karim is in a hurry — and hurries onto the wrong train.',
    paras: [
      'Karim had an important exam at the university. He woke up late, dressed quickly, and ran to the station. Two trains were waiting there. He jumped on the first one and sat down, breathing hard.',
      'After ten minutes, Karim looked out of the window. The buildings were strange. This was not the way to the university! He asked the man next to him, "Excuse me, where does this train go?" The man smiled. "To Alexandria," he said. Karim\'s face went white. His university was in the opposite direction.',
      'Karim got off at the next station and took a taxi. He arrived at the exam twenty minutes late, but the teacher let him in. He passed the exam — and he learned something more important: always read the sign before you run.',
    ],
    glossary: [
      { w: 'in a hurry', ar: 'في عجلة من أمره' },
      { w: 'opposite', ar: 'المقابل / المعاكس' },
      { w: 'direction', ar: 'اتجاه' },
      { w: 'arrived', ar: 'وصل' },
    ],
    quiz: [
      { q: 'Why did Karim run to the station?', options: ['He had an exam', 'He wanted to travel', 'He was meeting a friend'], answer: 0 },
      { q: 'Where was the train going?', options: ['To the university', 'To Alexandria', 'To his home'], answer: 1 },
      { q: 'How did Karim get to the exam in the end?', options: ['By bus', 'By taxi', 'On foot'], answer: 1 },
    ],
  },
  {
    id: 'a2-grandmothers-garden',
    level: 'A2',
    title: 'Grandmother\'s Garden',
    hook: 'Every Friday, Layla helps in a garden that feeds the whole street.',
    paras: [
      'Layla\'s grandmother had a small garden behind her house. She grew tomatoes, cucumbers, mint, and red roses. Every Friday, Layla went to help her. They worked together in the cool morning air, and grandmother told stories while they picked vegetables.',
      'One summer, grandmother was ill and could not work in the garden. Layla came every day after school. She watered the plants and cleaned the ground. The neighbours began to help too — one brought seeds, another fixed the old door.',
      'When grandmother was well again, the garden was more beautiful than before. She looked at the tomatoes and the roses and said, "A garden is like a family. When many hands care for it, it grows."',
    ],
    glossary: [
      { w: 'seeds', ar: 'بذور' },
      { w: 'watered', ar: 'سقت (النبات)' },
      { w: 'ill', ar: 'مريضة' },
      { w: 'care for', ar: 'يعتني بـ' },
    ],
    quiz: [
      { q: 'When did Layla usually help her grandmother?', options: ['Every Friday', 'Every day', 'Every summer'], answer: 0 },
      { q: 'What did Layla do when her grandmother was ill?', options: ['She sold the garden', 'She cared for the garden every day', 'She asked a worker'], answer: 1 },
      { q: 'How did the neighbours help?', options: ['With money only', 'One brought seeds, another fixed the door', 'They cooked food'], answer: 1 },
    ],
  },
  {
    id: 'a2-the-night-baker',
    level: 'A2',
    title: 'The Night Baker',
    hook: 'While the city sleeps, Youssef is making its morning bread.',
    paras: [
      'Youssef worked in a bakery, but he did not work in the day. He started at midnight, when the streets were empty and quiet. He mixed flour, water, and salt, and made the dough for hundreds of loaves.',
      'The work was hard and hot, but Youssef liked the quiet hours. He listened to the radio and thought about his children. At five in the morning, the first customers knocked on the door. The smell of warm bread filled the street.',
      'One cold morning, a small boy came with no money. "My mother is ill," he said. Youssef gave him two loaves and smiled. "Tell her the baker says: get well soon." The boy ran home, and Youssef felt the morning was warmer.',
    ],
    glossary: [
      { w: 'bakery', ar: 'مخبز' },
      { w: 'midnight', ar: 'منتصف الليل' },
      { w: 'dough', ar: 'عجين' },
      { w: 'loaves', ar: 'أرغفة' },
    ],
    quiz: [
      { q: 'When did Youssef start work?', options: ['At five in the morning', 'At midnight', 'At noon'], answer: 1 },
      { q: 'What did the first customers smell?', options: ['Coffee', 'Warm bread', 'Flowers'], answer: 1 },
      { q: 'Why did Youssef give the boy bread?', options: ['The boy\'s mother was ill and he had no money', 'The boy worked at the bakery', 'The bread was old'], answer: 0 },
    ],
  },
  {
    id: 'a2-a-letter-from-khartoum',
    level: 'A2',
    title: 'A Letter from Khartoum',
    hook: 'An old letter travels across the sea and arrives forty years late.',
    paras: [
      'One morning, an old man named Hajj Osman received a letter. The paper was yellow and the stamp was very old. He opened it carefully and began to read. His hands started to shake.',
      'The letter was from his brother. His brother had written it forty years ago, before he travelled to work in another country. "I am well," the letter said. "I think of you every day. One day, I will come home." But the brother never came home, and the family lost contact with him.',
      'At the bottom of the letter there was an address. Hajj Osman\'s grandson searched for the address on the internet. A week later, a phone call came from far away. An old voice said, "Osman? Is that you, my brother?" After forty years, the two brothers were talking again.',
    ],
    glossary: [
      { w: 'stamp', ar: 'طابع بريد' },
      { w: 'carefully', ar: 'بعناية' },
      { w: 'shake', ar: 'ترتجف' },
      { w: 'lost contact', ar: 'انقطع الاتصال بينهم' },
    ],
    quiz: [
      { q: 'Who wrote the letter?', options: ['His grandson', 'His brother', 'A friend'], answer: 1 },
      { q: 'How old was the letter?', options: ['Four years old', 'Forty years old', 'Fourteen years old'], answer: 1 },
      { q: 'How did the brothers talk again?', options: ['By letter', 'The grandson found the address and a phone call came', 'They met at the airport'], answer: 1 },
    ],
  },
];
