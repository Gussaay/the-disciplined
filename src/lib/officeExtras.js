// OpenBot-style office extras: templates, skills, thinking depth.
export const TEMPLATES = [
  { id: 'weekly', name: 'التقرير الأسبوعي', topic: 'التقرير الأسبوعي: كل مدير يقول تم إيه، معلّق إيه، وقرار واحد محتاجه مني' },
  { id: 'pricing', name: 'التسعير', topic: 'تسعير التطبيقات الخمسة: مجاني مقابل مدفوع، وأسعار مصر أولاً' },
  { id: 'launch', name: 'الاستعداد للإطلاق', topic: 'الاستعداد لإطلاق التطبيقات للجمهور: ما الناقص عند كل مدير قبل الإطلاق؟' },
  { id: 'marketing', name: 'التسويق', topic: 'خطة تسويق هذا الأسبوع: فيديو واحد لكل تطبيق، من غير ادعاءات غير موثقة' },
  { id: 'risks', name: 'المخاطر', topic: 'أكبر خطر على كل تطبيق الآن، وخطة تخفيفه هذا الأسبوع' },
];
export const SKILLS = [
  { id: 'concise', name: 'إيجاز شديد', prompt: 'Be extremely concise: two lines maximum.' },
  { id: 'numbers', name: 'أرقام فقط من البيانات', prompt: 'Use only numbers from the live status or memory; if a number is unknown say unknown.' },
  { id: 'devil', name: 'محامي الشيطان', prompt: 'Challenge the previous speakers: name the weakest assumption.' },
  { id: 'tasks', name: 'مهام قابلة للتنفيذ', prompt: 'End with tasks that have an owner and a day this week.' },
];
export function skillsBlock(activeIds) {
  const active = SKILLS.filter(s => activeIds.includes(s.id));
  return active.length ? `\nActive skills:\n- ${active.map(s => s.prompt).join('\n- ')}` : '';
}
export function thinkingBlock(level) {
  if (level === 'deep') return '\nThink deeply: weigh alternatives and trade-offs before answering.';
  if (level === 'fast') return '\nAnswer fast and briefly.';
  return '';
}
