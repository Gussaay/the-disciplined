// Curated YouTube training videos, oEmbed-verified on 2026-12-01.
// `start` (seconds) jumps the embed straight to where the actual
// demonstration of the maneuver begins, skipping intros — every value
// was taken from the video's own chapter list or its timed captions on
// 2026-12-06, never guessed. `clips` are the same kind of evidenced
// timestamps for variations / key sections covered by the same video.
// Videos without `start` either demonstrate from second 0 or yielded
// no chapter/transcript evidence, so they simply play from the top.
export const TOOL_VIDEOS = {
  treadmill: { youtubeId: '8i3Vrd95o2k', title: 'HOW TO USE A TREADMILL | Beginner\'s Guide', channel: 'Naomi Kong', start: 55, clips: [
    { en: 'Safety key', ar: 'مفتاح الأمان', start: 23 },
    { en: 'Finishing the workout', ar: 'إنهاء التمرين', start: 147 },
  ] },
  bike: { youtubeId: 'csNeUKYBW0E', title: 'How to Set up your Spinning® Bike | Quick, Easy & Proper Indoor Cycling Bike Setup & Basic Bike Fit', channel: 'Studio SWEAT', start: 35, clips: [
    { en: 'Seat forward/back position', ar: 'موضع المقعد أماماً وخلفاً', start: 106 },
    { en: 'Handlebar setup', ar: 'ضبط المقود', start: 216 },
  ] },
  elliptical: { youtubeId: 'aGuNdweKHh0', title: 'How to use the Elliptical Machine', channel: 'White Lion Strong-Gym', start: 14, clips: [
    { en: 'Resistance levels', ar: 'مستويات المقاومة', start: 81 },
    { en: 'Legs only (inner handles)', ar: 'للأرجل فقط (المقابض الداخلية)', start: 92 },
  ] },
  rower: { youtubeId: '4zWu1yuJ0_g', title: 'Correct Rowing Machine Technique, Improve Your Rowing  | Concept2', channel: 'concept2usa', start: 13, clips: [
    { en: 'The drive — legs first', ar: 'الدفع — الأرجل أولاً', start: 26 },
    { en: 'The recovery', ar: 'العودة', start: 62 },
  ] },
  stairs: { youtubeId: 'SZU9Rm0sNOo', title: 'HOW TO USE A STAIRMASTER | Beginner\'s Guide', channel: 'Naomi Kong', start: 47, clips: [
    { en: 'Pausing & stopping', ar: 'الإيقاف المؤقت والإنهاء', start: 75 },
  ] },
  bench: { youtubeId: 'vthMCtgVtFw', title: 'The Official Bench Press Check List (AVOID MISTAKES!)', channel: 'ATHLEAN-X™', start: 62, clips: [
    { en: 'Grip width & elbow angle', ar: 'عرض القبضة وزاوية المرفق', start: 141 },
    { en: 'Liftoff & bar path', ar: 'رفع البار ومساره', start: 300 },
    { en: 'Stability & execution', ar: 'الثبات والأداء', start: 417 },
  ] },
  rack: { youtubeId: 'gcNh17Ckjgg', title: 'How to PROPERLY Squat for Growth (4 Easy Steps)', channel: 'Jeremy Ethier', start: 18, clips: [
    { en: 'Full-body tension', ar: 'شدّ الجسم بالكامل', start: 133 },
    { en: 'The descent', ar: 'النزول', start: 208 },
    { en: 'The ascent', ar: 'الصعود', start: 344 },
  ] },
  dumbbells: { youtubeId: 'BNsKEG3hIzI', title: 'Basic Beginner Introductory Easy Dumbbell Workout Exercises For Beginners At Home At The Gym', channel: 'Whats Up Dude', start: 16, clips: [
    { en: 'Dumbbell squats', ar: 'سكوات بالدمبل', start: 33 },
    { en: 'Dumbbell chest press', ar: 'ضغط صدر بالدمبل', start: 56 },
    { en: 'Standing curls', ar: 'بايسبس واقفاً', start: 74 },
    { en: 'Dumbbell deadlifts', ar: 'الرفعة الميتة بالدمبل', start: 90 },
    { en: 'Triceps kickbacks', ar: 'ترايسبس خلفي', start: 115 },
    { en: 'Dumbbell rows', ar: 'تجديف بالدمبل', start: 149 },
  ] },
  kettlebell: { youtubeId: '6A0yJetx7hg', title: 'How To Do A Kettlebell Swing Correctly', channel: 'PureGym', start: 7 },
  smith: { youtubeId: 'sz0p024m3Ag', title: 'How To Use a SMITH MACHINE (Upper & Lower Body)', channel: 'Athlean-XX for Women', start: 31, clips: [
    { en: 'Front squat', ar: 'سكوات أمامي', start: 83 },
    { en: 'Split squats', ar: 'سكوات منقسم', start: 137 },
    { en: 'Plié squat', ar: 'سكوات بليه', start: 194 },
  ] },
  chest_press: { youtubeId: 'dqFCoewiajA', title: 'Machine Chest Press | Proper Form & Chest Exercise Demo', channel: 'PrazeNation' },
  pec_deck: { youtubeId: 's0-r_osOKQQ', title: 'How to Use the Pec Fly Machine', channel: 'Physical Therapy First' },
  lat_pulldown: { youtubeId: 'SALxEARiMkw', title: 'How to do Lat Pulldowns (AVOID MISTAKES!)', channel: 'ATHLEAN-X™', start: 10, clips: [
    { en: 'Close grip (V-handle)', ar: 'قبضة ضيقة (مقبض V)', start: 57 },
    { en: 'Wide grip (straight bar)', ar: 'قبضة واسعة (بار مستقيم)', start: 65 },
    { en: 'Torso angle: lats vs upper back', ar: 'زاوية الجذع: الظهر العريض مقابل العلوي', start: 109 },
    { en: 'Advanced: pause & partials', ar: 'متقدم: توقف وتكرارات جزئية', start: 270 },
  ] },
  seated_row: { youtubeId: 'sP_4vybjVJs', title: 'How To Properly Do The Seated Cable Row (IT MATTERS!)', channel: 'Mind Pump TV', start: 14, clips: [
    { en: 'Execution & technique', ar: 'الأداء والتقنية', start: 95 },
    { en: 'Breathing & tempo', ar: 'التنفس والإيقاع', start: 126 },
  ] },
  tbar_row: { youtubeId: 'bJAFku5yvvU', title: 'T-Bar Row Tips for Better Form & Strength', channel: 'John TheBodybuildingVegan Thomas', start: 110, clips: [
    { en: 'The pull — drive the elbows', ar: 'السحب — ادفع المرفقين', start: 152 },
  ] },
  preacher_curl: { youtubeId: 'Zbs3ko8ycyg', title: 'How To Do Preacher Curls', channel: 'PureGym' },
  assisted_chin_dip: { youtubeId: 'lGCl8kVa6-c', title: 'Beginner Guide To The Assisted Pull Up Machine!', channel: 'It’s a Great Day with Laci Renee' },
  cable: { youtubeId: 'Y6AZ3AGxsLs', title: 'CABLE MACHINE FOR BEGINNERS! What exercises to do on it and different muscle groups!', channel: 'JULIEXFIT ', start: 36, clips: [
    { en: 'Back exercises', ar: 'تمارين الظهر', start: 351 },
    { en: 'Rowing movements', ar: 'حركات التجديف', start: 459 },
    { en: 'Chest exercises', ar: 'تمارين الصدر', start: 736 },
    { en: 'Biceps', ar: 'البايسبس', start: 990 },
    { en: 'Triceps', ar: 'الترايسبس', start: 1072 },
    { en: 'Core', ar: 'عضلات البطن والجذع', start: 1217 },
  ] },
  shoulder_press: { youtubeId: 'XLZzifzznyw', title: 'How to Use the Shoulder Press Machine | Exercise with PartnerMD', channel: 'PartnerMD', start: 27, clips: [
    { en: 'Inner handles — gentler on shoulders', ar: 'المقابض الداخلية — أخف على الكتف', start: 59 },
    { en: 'The press', ar: 'الدفع', start: 83 },
  ] },
  leg_press: { youtubeId: '3qCiBik5cUY', title: 'How to Use the Leg Press Machine | Exercise with PartnerMD', channel: 'PartnerMD', start: 32, clips: [
    { en: 'Foot placement', ar: 'موضع القدمين', start: 67 },
    { en: 'The press', ar: 'الدفع', start: 95 },
  ] },
  leg_extension: { youtubeId: 'KjDtUM6v9dk', title: 'How to Properly Perform Leg Extensions (How to Build Huge Quads & Reduce Injury Risks)', channel: 'Physique Development', start: 30, clips: [
    { en: 'How to perform it', ar: 'طريقة الأداء', start: 210 },
  ] },
  leg_curl: { youtubeId: 'SbSNUXPRkc8', title: 'How To Do A Lying Leg Curl (Prone Leg Curl)', channel: 'PureGym' },
  calf_raise: { youtubeId: '5F4g3ql8pds', title: 'Seated Calf Raise', channel: 'The Factory Fitness Center' },
  hip_machine: { youtubeId: 'VgxRS88mUzQ', title: 'Versa Series | Hip Adductor/Abductor | Setup & Movements | Matrix Fitness', channel: 'Matrix Fitness', start: 17, clips: [
    { en: 'Switch: adductor ↔ abductor', ar: 'التبديل: تقريب ↔ تبعيد', start: 35 },
  ] },
  pullup_bar: { youtubeId: 'Y-7NcCN-bNM', title: 'Your Pull-Ups Aren’t Building Your Back - Here’s Why', channel: 'Gravity Bro', start: 18, clips: [
    { en: 'Scapular pull-ups', ar: 'سحب بلوح الكتف', start: 60 },
    { en: 'Grip & elbow angle', ar: 'القبضة وزاوية المرفق', start: 114 },
    { en: 'The perfect rep, step by step', ar: 'التكرار المثالي خطوة بخطوة', start: 268 },
  ] },
  bodyweight: { youtubeId: 'WrXeb6EZrK0', title: 'Beginner Bodyweight Workout - FULL BODY - NO EQUIPMENT | 20 Minutes', channel: 'Sunny Health & Fitness', clips: [
    { en: 'Squats', ar: 'سكوات', start: 149 },
    { en: 'Reverse lunges', ar: 'الطعن العكسي', start: 265 },
    { en: 'Bridges', ar: 'الجسر', start: 685 },
    { en: 'Push-ups', ar: 'ضغط الصدر', start: 805 },
  ] },
  bands: { youtubeId: 'C5Hi1oU6LzE', title: 'Beginner Resistance Band Workout at Home (Easy Full Body)', channel: 'Edu Gym Fitness ', start: 14, clips: [
    { en: 'Hip thrust', ar: 'رفع الحوض', start: 68 },
    { en: 'Pallof press', ar: 'ضغط بالوف', start: 125 },
    { en: 'Overhead press', ar: 'ضغط فوق الرأس', start: 182 },
  ] },
};
export const ROUTINE_VIDEOS = {
  'bw-full-body': { youtubeId: '96hYuizB9Qg', title: '20 MIN Full Body MILITARY CALISTHENICS Workout (No Equipment)', channel: 'Gritty Soldier', start: 59, clips: [
    { en: 'Chest & triceps', ar: 'الصدر والترايسبس', start: 237 },
    { en: 'Legs', ar: 'الأرجل', start: 467 },
    { en: 'Back & posterior chain', ar: 'الظهر والسلسلة الخلفية', start: 707 },
    { en: 'Core', ar: 'الجذع', start: 948 },
  ] },
  'bw-core': { youtubeId: 'TTOOVXr0w3k', title: '10 MIN ABS & CORE WORKOUT | Military-Style Calisthenics', channel: 'Gritty Soldier', start: 84, clips: [
    { en: 'Forearm plank', ar: 'بلانك على الساعدين', start: 284 },
    { en: 'Mountain climbers', ar: 'تسلق الجبل', start: 404 },
    { en: 'Lying leg raises', ar: 'رفع الأرجل مستلقياً', start: 484 },
  ] },
  'bw-legs': { youtubeId: 'rNZVdS5Yx5A', title: '15 Minute Military Leg Workout | Bodyweight Only, No Equipment', channel: 'Gritty Soldier', start: 62, clips: [
    { en: 'Squat variations', ar: 'أشكال السكوات', start: 156 },
    { en: 'Sprint movements', ar: 'حركات السرعة', start: 396 },
    { en: 'Isolation & hold sets', ar: 'عزل ومجموعات ثبات', start: 636 },
  ] },
};
export const BW_EXERCISE_VIDEOS = {
  'bw:squat': { youtubeId: 'ektFAcztVLc', title: 'Proper Squat Form | Common Mistakes You Might Be Making', channel: 'Mark\'s Daily Apple' },
  'bw:push-up': { youtubeId: 'MO10KOoQx5E', title: 'The Perfect Push-Up To Build Muscle (AVOID THESE MISTAKES!)', channel: 'Jeremy Ethier', start: 62, clips: [
    { en: 'Hand placement', ar: 'موضع اليدين', start: 184 },
    { en: 'Chest vs triceps focus', ar: 'التركيز: الصدر مقابل الترايسبس', start: 257 },
    { en: 'Tempo', ar: 'الإيقاع', start: 419 },
  ], anatomy: { youtubeId: '2TBHv-DQLuE', title: 'PUSH UP | anatomy.of.motion', channel: 'anatomy.of.motion' } },
  'bw:glute-bridge': { youtubeId: 'wPM8icPu6H8', title: 'How To Do A Glute Bridge | The Right Way | Well+Good', channel: 'Well+Good', start: 25, clips: [
    { en: 'Single-leg variation', ar: 'شكل بساق واحدة', start: 92 },
  ] },
  'bw:bird-dog': { youtubeId: 'TiyHy9VpmVY', title: 'Bird Dog', channel: 'Ted Ryce | Legendary Life Podcast', start: 11 },
  'bw:wall-sit': { youtubeId: 'cWTZ8Am1Ee0', title: 'How to Do a Wall Sit Exercise | 30 Seconds | MedBridge', channel: 'Medbridge' },
  'bw:dead-bug': { youtubeId: 'bxn9FBrt4-A', title: 'How to do a Dead Bug | Proper Form & Technique | NASM', channel: 'National Academy of Sports Medicine (NASM)' },
  'bw:plank': { youtubeId: 'mwlp75MS6Rg', title: 'How to do a Plank | Proper Form & Technique | NASM', channel: 'National Academy of Sports Medicine (NASM)' },
  'bw:crunch': { youtubeId: '0OxOI3sAIrM', title: 'Bowflex® How-To | Crunches for Beginners', channel: 'BowFlex', start: 14 },
  'bw:leg-raise': { youtubeId: '0tzBVqiDwSs', title: 'Lying Leg Raises [Correct Form & Tutorial]', channel: 'Fit Father Project - Fitness For Busy Fathers', start: 44, clips: [
    { en: 'Fixing pelvic motion', ar: 'تصحيح حركة الحوض', start: 107 },
  ] },
  'bw:mountain-climber': { youtubeId: 'ZhiCSdOVJp0', title: 'How to Do Mountain Climbers Properly - Great Core Exercise for Beginners', channel: 'Fit Father Project - Fitness For Busy Fathers', start: 27 },
  'bw:reverse-lunge': { youtubeId: 'Pwsn3HR4L90', title: 'Stop Doing Lunges Like This! (SAVE A FRIEND)', channel: 'ATHLEAN-X™' },
  'bw:calf-raise': { youtubeId: '-M4-G8p8fmc', title: 'How to Do a Calf Raise | Sexy Legs Workout', channel: 'Howcast', start: 22, clips: [
    { en: 'Step variation — deeper range', ar: 'على درجة — مدى أعمق', start: 61 },
  ] },
  'bw:side-leg-raise': { youtubeId: '1HBiQCuhzrE', title: 'How To Do A Side-Lying Hip Abduction - Strength Exercises - Wellen', channel: 'Wellen', start: 14, clips: [
    { en: 'How to perform', ar: 'طريقة الأداء', start: 31 },
    { en: 'Common mistakes', ar: 'أخطاء شائعة', start: 49 },
  ] },
};
