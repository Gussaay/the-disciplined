// Training with no equipment at all — for the Train Online tab. Each
// routine can be watched exercise by exercise on YouTube, followed
// along as one video, or started as a real workout in the app (its
// exercises become body-weight entries in the session).
//
// exercise: { id, name, muscle, unit ('bw' reps | 'time' seconds),
//             sets, dose (what one set looks like), how }

const ex = (id, en, ar, muscle, unit, sets, doseEn, doseAr, howEn, howAr) => ({
  id: `bw:${id}`,
  name: { en, ar },
  muscle,
  unit,
  sets,
  dose: { en: doseEn, ar: doseAr },
  how: { en: howEn, ar: howAr },
});

export const BODYWEIGHT_ROUTINES = [
  {
    id: 'bw-full-body',
    name: { en: 'Full body — the basics', ar: 'الجسم كله — الأساسيات' },
    level: { en: 'Beginner', ar: 'مبتدئ' },
    minutes: 20,
    search: 'beginner full body bodyweight workout follow along',
    exercises: [
      ex('squat', 'Bodyweight squat', 'سكوات بوزن الجسم', 'legs', 'bw', 3, '12 reps', '١٢ تكراراً',
        'Feet shoulder-width, sit the hips back and down until the thighs are near parallel, knees tracking over the toes, then stand tall.',
        'القدمان بعرض الكتفين، اخفض الوركين للخلف والأسفل حتى يقترب الفخذان من التوازي، والركبتان فوق أصابع القدمين، ثم قف منتصباً.'),
      ex('push-up', 'Push-up (knees if needed)', 'ضغط (على الركب إن لزم)', 'chest', 'bw', 3, '8–12 reps', '٨–١٢ تكراراً',
        'Body in one straight line, lower the chest to a fist above the floor and press back up. Drop to the knees to make it easier.',
        'الجسم في خط مستقيم واحد، اخفض الصدر حتى يقترب من الأرض ثم ادفع للأعلى. انزل على الركب لتسهيله.'),
      ex('glute-bridge', 'Glute bridge', 'جسر الأرداف', 'glutes', 'bw', 3, '15 reps', '١٥ تكراراً',
        'On your back, feet flat, lift the hips until the body is straight from knees to shoulders, squeeze the glutes at the top.',
        'على ظهرك والقدمان مسطحتان، ارفع الوركين حتى يستقيم الجسم من الركب إلى الكتفين، واعصر الأرداف في الأعلى.'),
      ex('bird-dog', 'Bird-dog', 'الطائر والكلب', 'core', 'bw', 3, '8 each side', '٨ لكل جانب',
        'On all fours, stretch one arm and the opposite leg out in line with the body, keep the back flat, then switch sides.',
        'على الأطراف الأربعة، مدّ ذراعاً والساق المقابلة في خط الجسم مع ظهر مسطح، ثم بدّل الجانبين.'),
      ex('wall-sit', 'Wall sit', 'الجلوس على الحائط', 'legs', 'time', 3, '30 seconds', '٣٠ ثانية',
        'Back flat against a wall, knees at about 90 degrees, hold still and breathe.',
        'الظهر مسطح على الحائط والركبتان بزاوية ٩٠ درجة تقريباً، اثبت وتنفس.'),
    ],
  },
  {
    id: 'bw-core',
    name: { en: 'Core & abs', ar: 'البطن والجذع' },
    level: { en: 'All levels', ar: 'كل المستويات' },
    minutes: 15,
    search: 'bodyweight core abs workout follow along no equipment',
    exercises: [
      ex('dead-bug', 'Dead bug', 'الحشرة الميتة', 'core', 'bw', 3, '10 reps', '١٠ تكرارات',
        'On your back, arms up and knees bent at 90 degrees; lower one arm and the opposite leg slowly without the back arching.',
        'على ظهرك والذراعان للأعلى والركبتان بزاوية ٩٠، اخفض ذراعاً والساق المقابلة ببطء دون أن يتقوس الظهر.'),
      ex('plank', 'Plank', 'اللوح (بلانك)', 'core', 'time', 3, '30 seconds', '٣٠ ثانية',
        'Forearms down, body in one straight line, belly drawn in. Breathe steadily — never hold your breath.',
        'الساعدان على الأرض والجسم في خط مستقيم والبطن مشدود للداخل. تنفس بثبات ولا تحبس نفسك.'),
      ex('crunch', 'Crunch', 'تمرين البطن القصير', 'core', 'bw', 3, '15 reps', '١٥ تكراراً',
        'Knees bent, lift the shoulder blades just off the floor by curling the ribs toward the pelvis; lower slowly.',
        'الركبتان مثنيتان، ارفع لوحي الكتف عن الأرض قليلاً بتقريب الأضلاع من الحوض، ثم انزل ببطء.'),
      ex('leg-raise', 'Lying leg raise', 'رفع الساقين مستلقياً', 'core', 'bw', 3, '10 reps', '١٠ تكرارات',
        'Legs straight, lift them to vertical and lower them slowly without letting the heels touch down.',
        'الساقان مستقيمتان، ارفعهما حتى العمودي ثم اخفضهما ببطء دون أن يلمس الكعبان الأرض.'),
      ex('mountain-climber', 'Mountain climbers', 'متسلق الجبال', 'core', 'time', 3, '30 seconds', '٣٠ ثانية',
        'From the push-up position, drive the knees toward the chest one at a time, quickly, hips level.',
        'من وضع الضغط، قرّب الركبتين نحو الصدر بالتناوب وبسرعة مع ثبات الوركين.'),
    ],
  },
  {
    id: 'bw-legs',
    name: { en: 'Legs & glutes', ar: 'الأرجل والأرداف' },
    level: { en: 'All levels', ar: 'كل المستويات' },
    minutes: 20,
    search: 'bodyweight legs glutes workout at home no equipment',
    exercises: [
      ex('squat-15', 'Bodyweight squat', 'سكوات بوزن الجسم', 'legs', 'bw', 3, '15 reps', '١٥ تكراراً',
        'Feet shoulder-width, hips back and down, chest up, stand tall through the heels.',
        'القدمان بعرض الكتفين، الوركان للخلف والأسفل، الصدر مرفوع، واصعد بالدفع من الكعبين.'),
      ex('reverse-lunge', 'Reverse lunge', 'الطعن للخلف', 'legs', 'bw', 3, '10 each leg', '١٠ لكل ساق',
        'Step back into a lunge until both knees are near 90 degrees, then push through the front heel to stand.',
        'اخطُ للخلف حتى تقترب الركبتان من ٩٠ درجة، ثم ادفع بكعب القدم الأمامية للوقوف.'),
      ex('bridge-20', 'Glute bridge', 'جسر الأرداف', 'glutes', 'bw', 3, '20 reps', '٢٠ تكراراً',
        'Feet flat, lift the hips and squeeze the glutes for a second at the top of every rep.',
        'القدمان مسطحتان، ارفع الوركين واعصر الأرداف لثانية في أعلى كل تكرار.'),
      ex('calf-raise', 'Calf raise', 'رفع السمانة', 'legs', 'bw', 3, '20 reps', '٢٠ تكراراً',
        'Stand tall, rise onto the toes as high as possible, pause, and lower slowly. Hold a wall for balance.',
        'قف منتصباً واصعد على أصابع القدمين لأعلى ما يمكن، توقف، ثم انزل ببطء. امسك حائطاً للتوازن.'),
      ex('side-leg-raise', 'Side-lying leg raise', 'رفع الساق جانبياً', 'glutes', 'bw', 3, '12 each side', '١٢ لكل جانب',
        'Lying on one side, lift the top leg to about 45 degrees with the toe pointing forward, lower slowly.',
        'مستلقياً على جانبك، ارفع الساق العليا حتى ٤٥ درجة تقريباً وأصابعها للأمام، ثم انزل ببطء.'),
    ],
  },
];

/** A YouTube search-results link — real training videos, found by words. */
export const youtubeSearchUrl = (query) => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
