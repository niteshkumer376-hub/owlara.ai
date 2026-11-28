/**
 * OWLORA AI - AVAILABLE MODELS & CONFIGURATION ENDPOINT
 * Endpoint: /api/ai/models
 */

const { getOpenRouterConfig } = require('./_config.js');

const DEFAULT_MODELS = [
  {
    id: 'meta-llama/llama-3.3-70b-instruct',
    name: 'Llama 3.3 70B Instruct',
    provider: 'Meta',
    badge: 'Recommended',
    description: 'Fast, highly articulate teacher with strong multilingual reasoning in English, Marathi and Hindi.'
  },
  {
    id: 'google/gemini-2.0-flash-exp:free',
    name: 'Gemini 2.0 Flash (Free)',
    provider: 'Google',
    badge: 'High Speed',
    description: 'Ultra-fast low-latency responses, ideal for voice conversations and rapid Q&A.'
  },
  {
    id: 'anthropic/claude-3.5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    badge: 'Deep Pedagogical',
    description: 'Premier academic depth, structured SSC mark rubrics, and detailed step-by-step derivations.'
  },
  {
    id: 'mistralai/mistral-large-2411',
    name: 'Mistral Large 2',
    provider: 'Mistral AI',
    badge: 'Multilingual Specialist',
    description: 'Exceptional Marathi and Hindi fluency for regional Balbharati terminology.'
  },
  {
    id: 'openai/gpt-4o-mini',
    name: 'GPT-4o Mini',
    provider: 'OpenAI',
    badge: 'Balanced',
    description: 'Cost-effective, highly reliable reasoning for adaptive quizzes and revision notes.'
  }
];

function getModelConfig() {
  const { activeModel, fallbackModel, hasApiKey } = getOpenRouterConfig();

  return {
    activeModel,
    fallbackModel,
    hasApiKey,
    models: DEFAULT_MODELS
  };
}

module.exports = function (req, res) {
  res.writeHead(200, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'no-cache'
  });

  if (req.method === 'OPTIONS') {
    res.end();
    return;
  }

  res.end(JSON.stringify(getModelConfig()));
};
