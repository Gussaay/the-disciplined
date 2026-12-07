// IELTS practice material: question-type mini-lessons, two listening
// parts (the script is spoken by the device TTS), two reading passages,
// Writing Task 1 charts and Task 2 prompts, and full speaking-test
// sets. All texts are original, written for this app at roughly band
// 6–7 difficulty. Answers always carry a reason, because in IELTS the
// reason is where the learning is.

export const QUESTION_TYPES = [
  {
    skill: 'listening', type: 'Form completion',
    steps: ['Read the form before the recording starts and guess the kind of word missing (a name? a number? a day?).', 'Listen for the exact words around the gap — the answer usually comes right after them.', 'Write at most the number of words allowed, and check spelling at the end.'],
    mistakes: ['Writing more words than the instruction allows.', 'Leaving an answer blank — always guess.', 'Missing plurals: “tickets” and “ticket” are different answers.'],
  },
  {
    skill: 'listening', type: 'Multiple choice',
    steps: ['Read the questions and options during the pause, and underline key words.', 'Expect paraphrase: the recording rarely uses the same words as the options.', 'Listen to the whole section before deciding — the first thing you hear is often a trap.'],
    mistakes: ['Choosing an option just because you heard its words.', 'Changing an answer without a clear reason.', 'Spending too long on one question and missing the next.'],
  },
  {
    skill: 'listening', type: 'Matching',
    steps: ['Read all the options first; the recording follows the order of the questions, not the options.', 'Cross out each option as you use it (unless the task says an option may be used twice).', 'Listen for opinions and reasons, not single matching words.'],
    mistakes: ['Waiting for the options in order — they are shuffled on purpose.', 'Using the same option twice when the task forbids it.', 'Guessing early instead of listening to the end of each part.'],
  },
  {
    skill: 'reading', type: 'True / False / Not Given',
    steps: ['Find the part of the passage the statement comes from before you decide.', 'TRUE means the passage agrees; FALSE means it says the opposite; NOT GIVEN means the information simply is not there.', 'Compare meaning, not words: synonyms decide most answers.'],
    mistakes: ['Marking NOT GIVEN as FALSE — “not said” is not “said no”.', 'Using your own knowledge instead of the passage.', 'Deciding from one matching word without reading the sentence.'],
  },
  {
    skill: 'reading', type: 'Matching headings',
    steps: ['Read the headings first and note how they differ.', 'Read each paragraph for its main idea — the first and last sentences usually carry it.', 'Do the sure paragraphs first and cross headings out as you use them.'],
    mistakes: ['Matching a heading because it shares a word with the paragraph.', 'Spending ten minutes on one paragraph — move on and come back.', 'Choosing a heading about a small detail instead of the main idea.'],
  },
  {
    skill: 'reading', type: 'Multiple choice',
    steps: ['Read the question and find its paragraph before reading the options.', 'Cross out options that are too extreme (“always”, “never”) unless the passage says so.', 'Check each option against the passage; three are wrong for a reason you can point to.'],
    mistakes: ['Reading all four options first and forgetting the question.', 'Choosing the option with the most familiar words.', 'Answering from the first line when the answer is at the end.'],
  },
];

export const LISTENING_PARTS = [
  {
    id: 'l-sports-centre', title: 'Part 1 · Joining a sports centre',
    intro: 'A woman phones a sports centre to join. Listen and answer the ten questions.',
    script: [
      'Good morning, City Sports Centre. How can I help you?',
      'Good morning. I would like to join the centre, please.',
      'Of course. Can I take your full name first?',
      'Yes, it is Mariam Hassan. That is M-A-R-I-A-M, Hassan with double S.',
      'Thank you, Mariam. And what is your date of birth?',
      'The fourteenth of March, nineteen ninety-eight.',
      'Great. Now, we have three membership types. The basic membership costs thirty pounds a month, and it includes the gym only. The standard membership is forty-five pounds, and it includes the gym and the swimming pool. The premium is sixty pounds a month, with everything, including all classes.',
      'I think the standard one is best for me. I mainly want the gym and the pool.',
      'Good choice. Most new members choose standard. Now, the centre opens at six in the morning and closes at ten at night, but the pool closes one hour earlier, at nine.',
      'That is fine. And do I need to bring anything for my first visit?',
      'Just comfortable clothes and a towel. We provide lockers, but you need your own small lock, or you can buy one here for three pounds.',
      'And when can I start?',
      'Your membership starts on Monday the third. You will receive your card at reception when you arrive. Oh, and one more thing: the car park is free for members, but it is very busy after six in the evening.',
      'That is good to know. I usually come in the morning anyway. Thank you very much.',
      'You are welcome, Mariam. We look forward to seeing you on Monday.',
    ],
    questions: [
      { type: 'Form completion', q: 'The woman’s family name is…', options: ['Hasan', 'Hassan', 'Hassam', 'Hasaan'], answer: 1, reason: 'She spells it: “Hassan with double S”.' },
      { type: 'Form completion', q: 'Her date of birth is 14 March…', options: ['1989', '1998', '1999', '1988'], answer: 1, reason: 'She says “nineteen ninety-eight”.' },
      { type: 'Multiple choice', q: 'The basic membership includes…', options: ['the gym and the pool', 'classes only', 'the gym only', 'everything'], answer: 2, reason: 'Basic = “the gym only”.' },
      { type: 'Multiple choice', q: 'How much is the standard membership per month?', options: ['£30', '£45', '£60', '£40'], answer: 1, reason: 'Standard is forty-five pounds a month.' },
      { type: 'Multiple choice', q: 'The woman chooses standard because she wants…', options: ['the gym and classes', 'the gym and the pool', 'only the pool', 'the cheapest price'], answer: 1, reason: '“I mainly want the gym and the pool.”' },
      { type: 'Form completion', q: 'The swimming pool closes at…', options: ['ten at night', 'six in the morning', 'nine at night', 'eight at night'], answer: 2, reason: 'The pool closes one hour before the centre: at nine.' },
      { type: 'Multiple choice', q: 'For her first visit she must bring…', options: ['her passport', 'comfortable clothes and a towel', 'a doctor’s letter', 'her own weights'], answer: 1, reason: '“Just comfortable clothes and a towel.”' },
      { type: 'Form completion', q: 'A lock for the locker costs…', options: ['£13', '£30', '£3', '£5'], answer: 2, reason: '“You can buy one here for three pounds.”' },
      { type: 'Multiple choice', q: 'Her membership starts on…', options: ['Friday the third', 'Monday the third', 'Monday the thirtieth', 'today'], answer: 1, reason: '“Your membership starts on Monday the third.”' },
      { type: 'Multiple choice', q: 'The car park is busiest…', options: ['early in the morning', 'at lunchtime', 'after six in the evening', 'on Mondays'], answer: 2, reason: '“Very busy after six in the evening.”' },
    ],
  },
  {
    id: 'l-library-talk', title: 'Part 2 · A talk about the new city library',
    intro: 'A guide talks to visitors about the new city library. Listen and answer the ten questions.',
    script: [
      'Welcome, everyone, to the new Central Library. My name is David, and in the next few minutes I will tell you what you can find here and how to use it.',
      'The library opened last month, in April, after three years of building work. We are open seven days a week. From Monday to Friday we open at eight in the morning and close at eight in the evening. At weekends we close earlier, at five.',
      'On the ground floor you will find the children’s section, with story books and a small play area, and the café, which serves coffee and light meals. The first floor is for study: there are two hundred desks, and it is a quiet floor, so please keep your phones on silent there.',
      'The second floor holds our computer room, with forty computers that members can book for up to two hours a day. Printing is available, at ten pence per page for black and white.',
      'Now, about borrowing. Members can borrow up to eight books at a time, for three weeks. You can renew books online if nobody else is waiting for them. If a book is late, the fine is fifty pence per day, so please return books on time.',
      'We also run free classes. On Tuesday evenings there is a computer class for beginners, and on Saturday mornings we have story time for children under five. Our most popular class is the English conversation class on Thursday evenings — it is completely free, but you must book a place because only fifteen people can join.',
      'Finally, if you want to become a member, just bring a photo ID and something with your address on it, like a bank letter. Membership is free for people who live in the city. Visitors from outside the city pay a small fee of ten pounds a year.',
      'Thank you for listening. Please feel free to look around, and ask any of the staff if you need help.',
    ],
    questions: [
      { type: 'Multiple choice', q: 'The library opened…', options: ['last year', 'in April', 'three years ago', 'in May'], answer: 1, reason: '“Opened last month, in April.” The three years were the building time — a classic trap.' },
      { type: 'Multiple choice', q: 'On Saturdays the library closes at…', options: ['eight', 'six', 'five', 'nine'], answer: 2, reason: 'Weekends close earlier, at five.' },
      { type: 'Matching', q: 'The children’s section is on…', options: ['the second floor', 'the first floor', 'the ground floor', 'the roof'], answer: 2, reason: '“On the ground floor you will find the children’s section.”' },
      { type: 'Matching', q: 'The quiet study floor is…', options: ['the ground floor', 'the first floor', 'the second floor', 'the café'], answer: 1, reason: '“The first floor is for study… a quiet floor.”' },
      { type: 'Multiple choice', q: 'How many computers are in the computer room?', options: ['14', '40', '400', '24'], answer: 1, reason: '“Forty computers.”' },
      { type: 'Form completion', q: 'Members can keep a book for…', options: ['two weeks', 'eight weeks', 'three weeks', 'one week'], answer: 2, reason: '“For three weeks.” The eight was the number of books.' },
      { type: 'Form completion', q: 'The late fine is … per day.', options: ['15 pence', '50 pence', '£15', '£50'], answer: 1, reason: '“Fifty pence per day.”' },
      { type: 'Multiple choice', q: 'The English conversation class is on…', options: ['Tuesday evening', 'Saturday morning', 'Thursday evening', 'Friday evening'], answer: 2, reason: '“On Thursday evenings.” Tuesday is the computer class.' },
      { type: 'Multiple choice', q: 'Why must you book the English class?', options: ['it costs money', 'only fifteen people can join', 'it is very long', 'you need a test first'], answer: 1, reason: '“Only fifteen people can join.”' },
      { type: 'Multiple choice', q: 'Membership is free for…', options: ['everyone', 'students only', 'people who live in the city', 'children under five'], answer: 2, reason: '“Free for people who live in the city”; outsiders pay £10 a year.' },
    ],
  },
];

export const READING_PASSAGES = [
  {
    id: 'r-tea', title: 'The story of tea',
    passage: [
      'Tea is the most popular drink in the world after water, but its history began almost by accident. According to Chinese legend, in 2737 BCE the emperor Shen Nung was sitting under a tree while his servant boiled drinking water, when some leaves blew into the water. The emperor, a famous herbalist, tried the drink and found it refreshing. Whether or not the story is true, tea was certainly drunk in China thousands of years ago, at first as a medicine and later as an everyday drink.',
      'For centuries, tea stayed in Asia. Buddhist monks took it to Japan, where the tea ceremony became an important cultural tradition. Tea reached Europe much later, in the early 1600s, when Dutch traders brought small quantities from China. It was extremely expensive — at first, a kilogram of tea in London cost more than most workers earned in a year — so only the rich could afford it. In Britain, tea was kept locked in special boxes, and servants were sometimes punished for stealing the precious leaves.',
      'Everything changed in the nineteenth century. The British began growing tea in India, first in Assam and later in Darjeeling, and the price fell sharply. Tea became the drink of all classes, and the afternoon tea break became part of working life. At the same time, the tea bag — invented in America in the early 1900s when a trader sent samples in small silk bags — made tea quicker and easier to prepare, and by the 1950s tea bags had become the most common way to make tea in Britain.',
      'Today, the world drinks over six billion cups of tea every day. Turkey drinks more tea per person than any other country, followed by Ireland and Britain. Scientists continue to study tea’s health effects: it contains antioxidants, and moderate tea drinking has been linked to a lower risk of heart disease. Yet the future of tea is uncertain. Climate change is already affecting the regions where tea grows best, and farmers in Kenya and India report that changing rainfall is reducing their harvests.',
    ],
    questions: [
      { type: 'True / False / Not Given', q: 'According to legend, tea was discovered when leaves fell into boiling water.', options: ['True', 'False', 'Not Given'], answer: 0, reason: 'Paragraph 1: leaves blew into the water the servant was boiling.' },
      { type: 'True / False / Not Given', q: 'Shen Nung disliked the taste of the first cup of tea.', options: ['True', 'False', 'Not Given'], answer: 1, reason: 'The passage says he found it “refreshing” — the opposite.' },
      { type: 'True / False / Not Given', q: 'Tea was first grown in Japan before it was grown in China.', options: ['True', 'False', 'Not Given'], answer: 1, reason: 'Monks took tea FROM China TO Japan, so it existed in China first.' },
      { type: 'Multiple choice', q: 'When tea first reached London, it was…', options: ['cheaper than water', 'only for rich people', 'grown in India', 'sold in tea bags'], answer: 1, reason: '“Only the rich could afford it” — a kilogram cost more than a worker’s yearly pay.' },
      { type: 'True / False / Not Given', q: 'British servants were never allowed to touch tea.', options: ['True', 'False', 'Not Given'], answer: 1, reason: 'They were “sometimes punished for stealing” it — so they could touch it; stealing was the crime.' },
      { type: 'Multiple choice', q: 'Tea became popular with all classes in Britain after…', options: ['the tea bag was invented', 'Turkey started drinking it', 'it began to be grown in India', 'the tea ceremony began'], answer: 2, reason: 'Paragraph 3: growing tea in India made “the price fall sharply”.' },
      { type: 'True / False / Not Given', q: 'The tea bag was invented by a British trader.', options: ['True', 'False', 'Not Given'], answer: 1, reason: 'It was invented in America.' },
      { type: 'Multiple choice', q: 'Which country drinks the most tea per person today?', options: ['China', 'Britain', 'Ireland', 'Turkey'], answer: 3, reason: '“Turkey drinks more tea per person than any other country.”' },
      { type: 'True / False / Not Given', q: 'Tea contains substances that may protect the heart.', options: ['True', 'False', 'Not Given'], answer: 0, reason: 'Antioxidants, and moderate drinking “has been linked to a lower risk of heart disease”.' },
      { type: 'True / False / Not Given', q: 'Kenyan tea farmers earn more money now than in the past.', options: ['True', 'False', 'Not Given'], answer: 2, reason: 'The passage mentions falling harvests in Kenya but says nothing about farmers’ earnings.' },
    ],
  },
  {
    id: 'r-sleep', title: 'Sleep and the brain',
    headings: ['Why the brain needs to go offline', 'What happens during the night', 'The cost of sleeping too little', 'Dreams: practice for real life?', 'How much is enough?'],
    passage: [
      'For a long time, scientists treated sleep as a waste of time — hours when the brain simply switched off. We now know this is wrong. Sleep is when the brain does some of its most important work: organising memories, clearing away waste products, and preparing the body for the next day. Far from being “off”, the sleeping brain is highly active, and people who regularly sleep too little pay for it with their health, their mood and their memory.',
      'A full night’s sleep is made of cycles, each about ninety minutes long. In the first part of each cycle, we fall into deep sleep: the body repairs itself, and growth hormones are released. Later in the cycle comes REM sleep — rapid eye movement sleep — when the brain is almost as active as when we are awake and most dreams happen. As the night goes on, the cycles change: deep sleep dominates the first half of the night, while the early morning brings longer periods of REM sleep. This is why cutting the last two hours of sleep removes a large share of our dreaming sleep.',
      'The effects of poor sleep are easy to measure. After one bad night, concentration falls and simple mistakes increase; drivers who have slept less than five hours are several times more likely to crash. Over years, regular short sleep is linked to weight gain, diabetes and heart disease. It also affects learning directly: students who sleep after studying remember more than students who stay up all night, because memories are strengthened during sleep itself.',
      'Why we dream is still debated. One popular theory says dreams are the brain’s way of practising for danger: in dreams we often run away, fight, or face fears, and this rehearsal may have helped our ancestors survive. Another theory sees dreams as the side effect of the brain filing the day’s memories — the strange stories are simply what filing feels like from the inside. Neither theory has been proved, and both may contain part of the truth.',
      'So how much sleep do we need? Most adults do best with seven to nine hours, although the exact figure varies from person to person — a small minority genuinely need only six. Teenagers need more, around eight to ten hours, which is one reason scientists criticise very early school start times. The best test is simple: if you need an alarm clock and two coffees to function, you are probably not sleeping enough.',
    ],
    questions: [
      { type: 'Matching headings', q: 'Paragraph 1', options: ['Why the brain needs to go offline', 'What happens during the night', 'The cost of sleeping too little', 'Dreams: practice for real life?', 'How much is enough?'], answer: 0, reason: 'The paragraph argues the sleeping brain is busy working, not “off”.' },
      { type: 'Matching headings', q: 'Paragraph 2', options: ['Why the brain needs to go offline', 'What happens during the night', 'The cost of sleeping too little', 'Dreams: practice for real life?', 'How much is enough?'], answer: 1, reason: 'It describes the cycles of one night: deep sleep, then REM.' },
      { type: 'Matching headings', q: 'Paragraph 3', options: ['Why the brain needs to go offline', 'What happens during the night', 'The cost of sleeping too little', 'Dreams: practice for real life?', 'How much is enough?'], answer: 2, reason: 'It lists the harms of too little sleep: crashes, disease, poor learning.' },
      { type: 'Matching headings', q: 'Paragraph 4', options: ['Why the brain needs to go offline', 'What happens during the night', 'The cost of sleeping too little', 'Dreams: practice for real life?', 'How much is enough?'], answer: 3, reason: 'It discusses theories of why we dream, including practising for danger.' },
      { type: 'Matching headings', q: 'Paragraph 5', options: ['Why the brain needs to go offline', 'What happens during the night', 'The cost of sleeping too little', 'Dreams: practice for real life?', 'How much is enough?'], answer: 4, reason: 'It gives the recommended hours for adults and teenagers.' },
      { type: 'Multiple choice', q: 'One sleep cycle lasts about…', options: ['nine minutes', 'ninety minutes', 'nine hours', 'sixty minutes'], answer: 1, reason: '“Each about ninety minutes long.”' },
      { type: 'Multiple choice', q: 'Most dreaming happens during…', options: ['deep sleep', 'the first cycle', 'REM sleep', 'the afternoon'], answer: 2, reason: '“Most dreams happen” in REM sleep.' },
      { type: 'True / False / Not Given', q: 'Students remember more if they sleep after studying.', options: ['True', 'False', 'Not Given'], answer: 0, reason: 'Paragraph 3 says exactly this.' },
      { type: 'True / False / Not Given', q: 'Scientists have proved that dreams prepare us for danger.', options: ['True', 'False', 'Not Given'], answer: 1, reason: '“Neither theory has been proved.”' },
      { type: 'Multiple choice', q: 'Teenagers are advised to sleep…', options: ['six hours', 'seven to nine hours', 'eight to ten hours', 'as little as possible'], answer: 2, reason: '“Teenagers need more, around eight to ten hours.”' },
    ],
  },
];

export const WRITING_TASK1 = [
  {
    id: 'w1-internet', chartType: 'bar',
    title: 'Households with internet access',
    prompt: 'The chart below shows the percentage of households with internet access in three countries in 2000, 2010 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
    data: {
      labels: ['2000', '2010', '2020'],
      unit: '%',
      series: [
        { name: 'Egypt', values: [8, 35, 72] },
        { name: 'Morocco', values: [6, 41, 84] },
        { name: 'UAE', values: [34, 68, 99] },
      ],
    },
  },
  {
    id: 'w1-museum', chartType: 'line',
    title: 'Museum visitors per month',
    prompt: 'The chart below shows the number of visitors (in thousands) to a city museum each month in 2023 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      unit: 'k',
      series: [
        { name: '2023', values: [12, 14, 19, 24, 29, 35] },
        { name: '2024', values: [15, 17, 22, 28, 34, 41] },
      ],
    },
  },
  {
    id: 'w1-travel-school', chartType: 'pie',
    title: 'How students travel to school',
    prompt: 'The chart below shows how 500 students at one school travel to school. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
    data: {
      unit: '%',
      slices: [
        { label: 'Bus', value: 40 },
        { label: 'Walking', value: 25 },
        { label: 'Car', value: 20 },
        { label: 'Bicycle', value: 10 },
        { label: 'Train', value: 5 },
      ],
    },
  },
];

export const WRITING_TASK2 = [
  { id: 'w2-education', prompt: 'Some people believe that university education should be free for all students. To what extent do you agree or disagree? Write at least 250 words.' },
  { id: 'w2-cities', prompt: 'In many countries, plastic containers have become more common than ever and are damaging the environment. What are the problems with this, and what possible solutions are there? Write at least 250 words.' },
  { id: 'w2-technology', prompt: 'Many people now work from home using modern technology. Is this a positive or negative development? Write at least 250 words.' },
  { id: 'w2-health', prompt: 'Some people think that governments should pay for all healthcare, while others believe individuals should pay for some of it themselves. Discuss both views and give your own opinion. Write at least 250 words.' },
];

export const SPEAKING_TEST_SETS = [
  {
    id: 'st-books',
    part1: {
      topic: 'Home and reading',
      questions: ['Where do you live — in a house or a flat?', 'What do you like most about your neighbourhood?', 'Do you read many books?', 'Did you enjoy reading when you were a child?'],
    },
    part2: {
      cue: 'Describe a book you enjoyed reading.',
      points: ['what the book was', 'when you read it', 'what it was about', 'and explain why you enjoyed it'],
    },
    part3: {
      questions: ['Why do some people prefer watching films to reading books?', 'Do you think printed books will disappear in the future?', 'What kinds of books are most popular in your country?'],
    },
  },
  {
    id: 'st-travel',
    part1: {
      topic: 'Work, study and travel',
      questions: ['Do you work or are you a student?', 'What do you enjoy about your work or studies?', 'How do you usually travel to work or university?', 'Do you like long journeys?'],
    },
    part2: {
      cue: 'Describe a trip you remember well.',
      points: ['where you went', 'who you went with', 'what you did there', 'and explain why you remember it so well'],
    },
    part3: {
      questions: ['How has travel changed in the last fifty years?', 'What are the advantages of travelling abroad compared to travelling in your own country?', 'Do you think tourism is always good for a place?'],
    },
  },
];
