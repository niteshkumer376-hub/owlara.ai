/**
 * OWLORA AI GATEWAY (/api/ai/chat) for Vercel Serverless & Node
 * Supports OPENROUTER_KEY and OPENROUTER_API_KEY, Vercel pre-parsed req.body, and SSE streaming.
 */
const https = require('https');

function readJsonBody(req) {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') return Promise.resolve(JSON.parse(req.body || '{}'));
    if (Buffer.isBuffer(req.body)) return Promise.resolve(JSON.parse(req.body.toString('utf8') || '{}'));
    if (req.body && typeof req.body === 'object') return Promise.resolve(req.body);
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; });
    req.on('end', () => {
      try { resolve(JSON.parse(raw || '{}')); } catch (err) { reject(err); }
    });
    req.on('error', reject);
  });
}

function sendSse(res, eventName, payload) {
  if (!res.writableEnded && !res.destroyed) {
    res.write(`event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`);
  }
}

module.exports = async function handleChat(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') { res.writeHead(200); res.end(); return; }
  if (req.method !== 'POST') { res.writeHead(405); res.end(JSON.stringify({ error: 'Method Not Allowed' })); return; }

  let payload = {};
  try {
    payload = await readJsonBody(req);
  } catch (e) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
    return;
  }

  const apiKey = (process.env.OPENROUTER_API_KEY || process.env.OPENROUTER_KEY || '').trim();
  const model = (payload.model || process.env.OPENROUTER_MODEL || 'meta-llama/llama-3.3-70b-instruct').trim();
  const subject = payload.subject || 'State Board Class 10';
  const messages = Array.isArray(payload.messages) ? payload.messages : [];

  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no'
  });
  if (typeof res.flushHeaders === 'function') res.flushHeaders();

  if (!apiKey) {
    sendSse(res, 'delta', { text: `OWLORA AI offline fallback (${subject}): Configure OPENROUTER_KEY or OPENROUTER_API_KEY in Vercel to enable live LLM tutoring.` });
    sendSse(res, 'done', {});
    res.end();
    return;
  }

  await new Promise((resolve) => {
    const finish = () => {
      if (!res.writableEnded && !res.destroyed) res.end();
      resolve();
    };
    const postData = JSON.stringify({
      model,
      stream: true,
      max_tokens: 1500,
      messages: [
        { role: 'system', content: `You are OWLORA AI, a helpful ${subject} teacher. Explain clearly step-by-step for board exams.` },
        ...messages
      ]
    });

    const upstreamReq = https.request({
      hostname: 'openrouter.ai',
      port: 443,
      path: '/api/v1/chat/completions',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': 'https://owlaraailive.vercel.app/',
        'X-Title': 'OWLORA Education Platform',
        'Content-Length': Buffer.byteLength(postData)
      }
    }, (upstreamRes) => {
      if (upstreamRes.statusCode !== 200) {
        let errTxt = '';
        upstreamRes.on('data', c => { errTxt += c; });
        upstreamRes.on('end', () => {
          sendSse(res, 'delta', { text: `OpenRouter HTTP ${upstreamRes.statusCode}: ${errTxt}` });
          sendSse(res, 'done', {});
          finish();
        });
        return;
      }
      let buf = '';
      upstreamRes.on('data', chunk => {
        buf += chunk.toString('utf8');
        const lines = buf.split('\n');
        buf = lines.pop() || '';
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data:')) continue;
          const raw = trimmed.slice(5).trim();
          if (raw === '[DONE]') { sendSse(res, 'done', {}); finish(); return; }
          try {
            const delta = JSON.parse(raw).choices?.[0]?.delta?.content;
            if (delta) sendSse(res, 'delta', { text: delta });
          } catch (e) {}
        }
      });
      upstreamRes.on('end', () => { sendSse(res, 'done', {}); finish(); });
      upstreamRes.on('error', finish);
    });
    upstreamReq.on('error', (err) => {
      sendSse(res, 'delta', { text: `Upstream error: ${err.message}` });
      sendSse(res, 'done', {});
      finish();
    });
    upstreamReq.write(postData);
    upstreamReq.end();
  });
};
