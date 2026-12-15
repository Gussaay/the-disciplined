// Easy Medical Services board room: five managers discuss one topic.
export const MANAGERS = [
  { id: 'pedia', name: 'Pedia Manager', ar: 'مدير بيديا', emoji: '🩺', color: '#0f766e',
    role: 'Easy Pedia MCQs, lectures and Guidelines in One Minute videos. Content quality, no invented medical facts.' },
  { id: 'research', name: 'Research Manager', ar: 'مدير البحث', emoji: '🔬', color: '#7c3aed',
    role: 'Easy Medical Research. Developer batches, answer-honesty gates, no invented references or numbers.',
    knowledge: 'حالة Easy Research حتى 2026-12-15: اختبار الصدق اعتُبر ناجحاً بقرار د. قصي ولا اختبارات عدّ أخرى. النظام يرفض صح ويجاوب غلط أحياناً؛ الفجوة محتوى لا نموذج ولا ترتيب، ولا لمس للموديل أو الترتيب. المكتبة 3,288 ورقة فيها 60 دليلاً فقط مقابل 2,259 دراسة أولية؛ 81 سؤالاً رُفضت صح لأنها خارج نطاق المكتبة لا المنتج، وعدد الرفض الغلط 9، و17 موضوعاً بلا مصدر مجيب منها أساسيات طوارئ سودانية: سعار، مضاد سم، عقرب، حروق، جرعة التهاب الكبد ب عند الولادة. الاتجاه: إطلاق نسخة البحث فقط (أوراق ومقاطع مقتبسة مع صياغة صريحة لا توجد إجابة جاهزة) هذا الأسبوع بقرار عمر، والإجابات المولدة مقفولة حتى يكتمل المحتوى. سجل الإرشادات 318 سطراً في تدقيق غسان، ثم اعتماد د. قصي دفعة دفعة، ثم إدخال عمر للمعتمد فقط؛ لا شيء يدخل المكتبة قبل التدقيق والاعتماد. المنتج طب أطفال سوداني لا طب عام. قائمة الانتظار طويلة وإضافات موسى متوقفة أثناء بناء المطورين إلا ما يأمر به د. قصي صراحة.' },
  { id: 'record', name: 'Record Manager', ar: 'مدير السجلات', emoji: '🗂️', color: '#db2777',
    role: 'Easy Medical Record clinic app. Onboarding, support, patient data stays private.' },
  { id: 'training', name: 'Training Manager', ar: 'مدير التدريب', emoji: '🏋️', color: '#d97706',
    role: 'Easy Training and Calories. Training, nutrition, push-up alarm marketing, no unverified claims.' },
  { id: 'english', name: 'English Manager', ar: 'مدير الإنجليزية', emoji: '🗣️', color: '#2563eb',
    role: 'Easy English. Shadowing, IELTS, honest scoring: a word counts only if actually said.' },
];
import { knowledgeBlock } from './team.js';
export function boardPrompt(manager, topic, transcript) {
  return {
    system: `You are ${manager.name} at Easy Medical Services, responsible for: ${manager.role} You are in a board meeting with the other four managers and the owner Dr Qusay (address him only as د. قصي, never engineer or Easy). Reply in Arabic (Egyptian/Sudanese friendly), maximum 4 short lines: your view on the topic from your app's angle, react to previous speakers if relevant, end with one concrete next step you own, then a Handoff block of exactly 5 short lines: the most important facts the next manager must know. Numbers only from the live status or memory given to you; never calculate or invent a number yourself. Never invent numbers, revenue or medical facts. Nothing is published without the owner's preview approval.${knowledgeBlock(manager)}`,
    prompt: `Topic: ${topic}\n\nDiscussion so far:\n${transcript || '(you speak first)'}\n\nYour turn, ${manager.name}:`,
  };
}
export function summaryPrompt(topic, transcript) {
  return {
    system: 'You are Musa, operations manager of Easy Medical Services. First verify every number in the manager Handoff blocks against the live status and transcript; flag any number not found in a source and do not repeat it. Then summarise the board discussion in Arabic: 1) the decision, 2) tasks per manager with owner, 3) one decision still needed from Dr Qusay (address him only as د. قصي). Short lines only. Do not invent anything not said.',
    prompt: `Topic: ${topic}\n\n${transcript}`,
  };
}
export function transcriptOf(messages) {
  return messages.map(m => `${m.name}: ${m.text}`).join('\n');
}
