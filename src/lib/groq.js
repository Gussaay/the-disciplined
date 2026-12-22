// The request format for Groq (OpenAI-style chat). Kept apart from ai.js so
// it can be tested without Firebase.
// Groq speaks the OpenAI chat format. Qwen 3.8 reads images; GPT-OSS is the
// current text replacement. (Llama 4 Scout and Llama 3.3 were retired by
// Groq in 2026 and now return model_not_found.)
export const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_TEXT = 'openai/gpt-oss-120b';
const GROQ_VISION = 'qwen/qwen3.8-27b';

/** The request in Groq's format (exported for the tests). */
export function groqBody(request) {
  const system = `${request.system || ''}${request.json ? '\nAnswer with JSON only.' : ''}`.trim();
  const messages = system ? [{ role: 'system', content: system }] : [];
  if (request.messages) {
    for (const m of request.messages) messages.push({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.text ?? m.content ?? '' });
  } else if (request.image) {
    messages.push({
      role: 'user',
      content: [
        { type: 'text', text: request.prompt },
        { type: 'image_url', image_url: { url: `data:${request.image.mimeType};base64,${request.image.base64}` } },
      ],
    });
  } else {
    messages.push({ role: 'user', content: request.prompt });
  }
  return {
    model: request.image ? GROQ_VISION : GROQ_TEXT,
    messages,
    // Keep both replacements fast and direct: no Qwen thinking tokens, and
    // only light GPT-OSS reasoning, so JSON replies stay clean.
    reasoning_effort: request.image ? 'none' : 'low',
    temperature: request.json ? 0.2 : 0.7,
    ...(request.json ? { response_format: { type: 'json_object' } } : {}),
  };
}

