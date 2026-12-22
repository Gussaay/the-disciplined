// Groq request format + automatic model choice. Kept apart from ai.js so it
// can be tested without Firebase.
//
// No model id is hard-coded: the app asks Groq which models the person's key
// can use (GET /openai/v1/models) and ranks what comes back. When Groq
// retires a model it simply stops appearing in that list, so the app moves
// to the next suitable one by itself instead of breaking with
// model_not_found (which is what happened to llama-4-scout and llama-3.3).
export const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
export const GROQ_MODELS_URL = 'https://api.groq.com/openai/v1/models';

// Models that are not general chat: speech, text-to-speech, safety guards,
// moderation-tuned and embedding models.
const NOT_CHAT = /whisper|orpheus|tts|guard|safeguard|compound|embed|moderation/i;

const featuresOf = (m) => (Array.isArray(m?.supported_features) ? m.supported_features : []);
const sizeB = (id) => {
  const match = String(id).match(/(\d+(?:\.\d+)?)b\b/i);
  return match ? Number(match[1]) : 0;
};

function chatModels(models) {
  return (Array.isArray(models) ? models : []).filter(
    (m) => m?.id && m.active !== false && !NOT_CHAT.test(m.id) && (m.context_window || 0) >= 32768,
  );
}

/**
 * Ranks the models Groq says are available for one job, best first.
 * kind: 'vision' (reads a photo), 'text' (chat/JSON), 'speech' (Whisper).
 * Ranking uses only what the list itself reports (supported_features,
 * context window) plus generic family signals in the id — never a fixed id.
 */
export function rankGroqModels(models, kind) {
  const all = Array.isArray(models) ? models : [];
  if (kind === 'speech') {
    return all
      .filter((m) => m?.id && m.active !== false && /whisper/i.test(m.id))
      .sort((a, b) => (/turbo/i.test(b.id) ? 1 : 0) - (/turbo/i.test(a.id) ? 1 : 0))
      .map((m) => m.id);
  }
  const scored = chatModels(all).map((m) => {
    const id = m.id.toLowerCase();
    const features = featuresOf(m);
    let score = Math.min(sizeB(id), 200);
    if ((m.context_window || 0) >= 100000) score += 20;
    if (features.includes('json_mode')) score += 15;
    if (kind === 'vision') {
      // Groq's list does not label modality, so vision capability is scored
      // from reported features first, then known multimodal family signals.
      if (features.some((f) => /vision|image|multimodal/i.test(f))) score += 200;
      if (/vl|vision|multimodal|scout|maverick/.test(id)) score += 120;
      if (/qwen/.test(id)) score += 80; // Qwen on Groq is the multimodal line
      if (/gpt-oss|llama/.test(id)) score -= 60; // text-only families on Groq
    } else {
      if (features.includes('structured_outputs')) score += 20;
      if (features.includes('reasoning')) score += 10;
      if (/gpt-oss|llama|qwen|deepseek|kimi|mistral/.test(id)) score += 10;
    }
    return { id: m.id, score, features };
  });
  return scored.sort((a, b) => b.score - a.score).map((m) => m.id);
}

/** The request in Groq's format for a chosen model (exported for tests). */
export function groqBody(request, model, models) {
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
  // Only send reasoning_effort to models the list says support reasoning:
  // Qwen takes 'none' (no thinking tokens), GPT-OSS takes 'low'.
  const entry = (Array.isArray(models) ? models : []).find((m) => m?.id === model);
  const reasoning = featuresOf(entry).includes('reasoning')
    ? { reasoning_effort: /qwen/i.test(model) ? 'none' : 'low' }
    : {};
  return {
    model,
    messages,
    ...reasoning,
    temperature: request.json ? 0.2 : 0.7,
    ...(request.json ? { response_format: { type: 'json_object' } } : {}),
  };
}
