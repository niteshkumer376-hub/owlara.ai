/**
 * Shared OpenRouter & environment configuration helper for /api/ai/* endpoints.
 * Supports both OPENROUTER_API_KEY and OPENROUTER_KEY (Vercel dashboard naming).
 */

const DEFAULT_MODEL = 'meta-llama/llama-3.3-70b-instruct';
const DEFAULT_FALLBACK_MODEL = 'google/gemini-2.0-flash-exp:free';

/**
 * Resolve OpenRouter API key and model selection from environment variables.
 * @returns {{ apiKey: string, hasApiKey: boolean, activeModel: string, fallbackModel: string }}
 */
function getOpenRouterConfig() {
  const rawKey = process.env.OPENROUTER_API_KEY || process.env.OPENROUTER_KEY || '';
  const apiKey = typeof rawKey === 'string' ? rawKey.trim() : '';
  const activeModel = (process.env.OPENROUTER_MODEL || DEFAULT_MODEL).trim();
  const fallbackModel = (process.env.OPENROUTER_FALLBACK_MODEL || DEFAULT_FALLBACK_MODEL).trim();

  return {
    apiKey,
    hasApiKey: Boolean(apiKey),
    activeModel,
    fallbackModel
  };
}

module.exports = {
  DEFAULT_MODEL,
  DEFAULT_FALLBACK_MODEL,
  getOpenRouterConfig
};
