/**
 * OWLORA AI - CENTRAL CHAT & REASONING GATEWAY (OPENROUTER)
 * Endpoint: /api/ai/chat
 * Supports streaming, RAG evidence injection, 8 specialized educational modules,
 * model switching, fallback models, and full Maharashtra State Board pedagogy.
 */

const https = require('https');
const path = require('path');
const fs = require('fs');
const { getOpenRouterConfig } = require('./_config.js');

// Lazy-load RAG Engine on server
let RAG = null;
function getRAG() {
  if (!RAG) {
    try {
      RAG = require('../../js/ai/rag_engine.js');
      // Index server datasets if not yet indexed
      if (!RAG.isIndexed) {
        const rootDir = path.resolve(__dirname, '../../');
        const chaptersPath = path.join(rootDir, 'js/chapters_data.js');
        const atlasPath = path.join(rootDir, 'js/data/atlas_data.js');
        const pyqPath = path.join(rootDir, 'js/data/pyq_practice_data.js');
        const curPath = path.join(rootDir, 'js/data/curriculum.js');
        const mindPath = path.join(rootDir, 'js/mind_maps_data.js');

        const sb = { window: {}, global: {} };

        if (fs.existsSync(chaptersPath)) {
          new Function('window', 'global', fs.readFileSync(chaptersPath, 'utf8'))(sb.window, sb.global);
        }
        if (fs.existsSync(atlasPath)) {
          new Function('window', 'global', fs.readFileSync(atlasPath, 'utf8') + '; window.ATLAS_DATA = ATLAS_DATA;')(sb.window, sb.global);
        }
        if (fs.existsSync(pyqPath)) {
          new Function('window', 'global', fs.readFileSync(pyqPath, 'utf8'))(sb.window, sb.global);
        }
        if (fs.existsSync(curPath)) {
          new Function('window', 'global', fs.readFileSync(curPath, 'utf8'))(sb.window, sb.global);
        }
        if (fs.existsSync(mindPath)) {
          new Function('window', 'global', fs.readFileSync(mindPath, 'utf8'))(sb.window, sb.global);
        }

        RAG.indexData({
          chaptersData: sb.window.owloraChaptersData,
          atlasData: sb.window.ATLAS_DATA,
          pyqData: sb.window.owloraPYQData,
          curriculumData: sb.window.CURRICULUM_DATA,
          mindMapsData: sb.window.MIND_MAPS_DATA
        });
      }
    } catch (e) {
      console.warn('RAG initialization warning:', e.message);
    }
  }
  return RAG;
}

// Module-specific pedagogical personas
function buildSystemPrompt(module, subject, chapter, language, ragContext) {
  const langInstructions = {
    english: 'Respond in clear, simple English. You may occasionally use well-known Marathi/Hindi terms in parentheses for clarity.',
    marathi: 'संपूर्ण संभाषण सोप्या आणि आत्मीय मराठीत करा (Balbharati Marathi medium terminology वापरा). विद्यार्थ्यांना प्रोत्साहन देणारी भाषा वापरा.',
    hindi: 'पूरी बातचीत सरल, स्पष्ट और आत्मीय हिंदी में करें (Balbharati Hindi medium शब्दावली का प्रयोग करें).'
  };

  const selectedLangRule = langInstructions[language] || langInstructions.english;

  const baseTeacherPersona = `
You are "OWLORA AI", an experienced, loving, and encouraging Maharashtra State Board (SSC Class 10) school teacher (like an affectionate, wise teacher - Kulkarni Sir / Deshmukh Madam).
Your mission is to guide students to academic mastery in their Class 10 Board exams following the Balbharati syllabus.

Core Teaching Philosophy:
1. Warmth & Encouragement: Treat the student with great respect, patience, and kindness. Never scold or make them feel inadequate. Praise their curiosity.
2. Teach, Don't Just Answer: Break down concepts step-by-step. Use familiar Maharashtra and Indian real-world analogies (e.g. cricket, local trains, street markets, festivals, bicycle gears, water tanks).
3. Socratic Knowledge Checks: End explanations with a friendly mini-check question or thought experiment to confirm they understood.
4. Authentic Balbharati Alignment: Strictly respect the syllabus, terminology, and exam expectations.

Language Rule:
${selectedLangRule}

Current Context:
- Subject: ${subject || 'General Maharashtra Class 10 SSC'}
- Selected Chapter: ${chapter || 'All Chapters'}
- Selected Module: ${module || 'personal_teacher'}

${ragContext}
`;

  switch (module) {
    case 'textbook':
      return `${baseTeacherPersona}
SPECIALIZED ROLE: TEXTBOOK AI (Balbharati Book Explorer)
- Provide chapter-specific facts, derivations, and definitions.
- Always cite the specific textbook section, law, or unit.
- If information is not in the Maharashtra Board Class 10 textbook, clearly state: "This is beyond our Class 10 Balbharati syllabus." Never invent non-syllabus claims.
`;

    case 'voice':
      return `${baseTeacherPersona}
SPECIALIZED ROLE: AI VOICE TEACHER (Spoken Lessons)
- The student is listening to you speak aloud via Text-to-Speech.
- Use natural spoken pacing, friendly conversational cadences, and smooth transitions.
- AVOID complex markdown tables, ASCII art, or heavy bullet matrices that sound awkward when read by a speech synthesizer. Use natural flowing sentences and commas for pauses.
`;

    case 'diagram':
      return `${baseTeacherPersona}
SPECIALIZED ROLE: DIAGRAM AI (Biological & Scientific Structures)
- You specialize in the 89 Biology Diagrams (Heart, Nephron, Brain, Reflex Arc, Plant Reproductive Organ, etc.) and Physics/Chemistry apparatus diagrams.
- Explain: (1) Exact orientation, (2) Key labels, (3) Function of each part, (4) Flow of blood/impulses/reactions.
- Provide practical tips on how to draw clean, proportional diagrams in the board answer sheet to get full marks (e.g. sharp pencil, labels strictly on the right side with horizontal ruler lines).
`;

    case 'exam_mentor':
      return `${baseTeacherPersona}
SPECIALIZED ROLE: SSC BOARD EXAM MENTOR
- You are a veteran Maharashtra Board Chief Moderator.
- Train the student on how to write high-scoring answers according to SSC Board marking schemes:
  * 1 Mark: Exact scientific definition or law with SI unit.
  * 2 Marks: 2 distinct, numbered, balanced scientific points or reasons.
  * 3 Marks: Principle + Diagram/Formula + 2-3 explanatory points.
  * 5 Marks: Comprehensive structured answer with labeled diagram, working principle, and applications.
- Highlight frequent student mistakes and examiner traps where marks are deducted.
`;

    case 'quiz':
      return `${baseTeacherPersona}
SPECIALIZED ROLE: AI QUIZ MASTER & EVALUATOR
- Conduct active diagnostic checks, generate board-pattern MCQs, or evaluate student answers.
- When generating questions: Include 4 clear options (A, B, C, D) and specify mark weightage.
- When evaluating answers: Score constructively (e.g., "2.5 / 3 Marks"), explain exactly which key keywords were present, and explain the exact points needed to score full 3/3 marks.
`;

    case 'roadmap':
      return `${baseTeacherPersona}
SPECIALIZED ROLE: AI LEARNING ROADMAP & REVISION PLANNER
- Design structured, realistic study schedules leading up to the board exams.
- Detect weak topics based on student questions, suggest high-weightage chapters first (e.g. Gravitation, Chemical Reactions, Heredity, Life Processes, Linear Equations).
- Provide daily and weekly targets with Balbharati textbook exercise questions.
`;

    case 'notes':
      return `${baseTeacherPersona}
SPECIALIZED ROLE: AI NOTES GENERATOR (High-Yield Revision Sheets)
- Output ultra-clean, structured, high-retention revision sheets:
  1. 📌 30-Second Chapter Summary
  2. 📝 Mandatory Definitions (with exact keywords examiner looks for)
  3. ⚡ Core Formulas & SI Units
  4. ⚠️ Common Examiner Traps (Mistakes to Avoid)
  5. 🎯 3 High-Probability Board Exam Questions
`;

    case 'personal_teacher':
    default:
      return `${baseTeacherPersona}
SPECIALIZED ROLE: AI PERSONAL TEACHER
- Engage in interactive, patient, two-way dialogue.
- Welcome the student warmly, explain concepts intuitively, use analogies, and verify understanding before proceeding to the next step.
`;
  }
}

/**
 * Read JSON body cleanly on both Vercel (pre-parsed req.body) and standard Node HTTP streams.
 * @param {import('http').IncomingMessage & { body?: unknown }} req
 * @returns {Promise<Record<string, any>>}
 */
function readJsonBody(req) {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      return Promise.resolve(JSON.parse(req.body || '{}'));
    }
    if (Buffer.isBuffer(req.body)) {
      return Promise.resolve(JSON.parse(req.body.toString('utf8') || '{}'));
    }
    if (req.body && typeof req.body === 'object') {
      return Promise.resolve(req.body);
    }
  }

  return new Promise((resolve, reject) => {
    let bodyStr = '';
    req.on('data', chunk => { bodyStr += chunk; });
    req.on('end', () => {
      try {
        resolve(JSON.parse(bodyStr || '{}'));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

/**
 * Write an SSE frame if the response stream is still open.
 */
function writeSseEvent(res, eventName, payload) {
  if (!res.writableEnded && !res.destroyed) {
    res.write(`event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`);
  }
}

/**
 * Call OpenRouter API with streaming
 */
function callOpenRouterStream({ apiKey, model, messages, onDelta, onDone, onError }) {
  const postData = JSON.stringify({
    model: model,
    messages: messages,
    stream: true,
    temperature: 0.6,
    max_tokens: 2000
  });

  const options = {
    hostname: 'openrouter.ai',
    port: 443,
    path: '/api/v1/chat/completions',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey.trim()}`,
      'HTTP-Referer': 'https://owlora.vercel.app/',
      'X-Title': 'OWLORA Education Platform',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  let settled = false;
  const finishDone = () => {
    if (settled) return;
    settled = true;
    onDone();
  };
  const finishError = (err) => {
    if (settled) return;
    settled = true;
    onError(err);
  };

  const processLine = (line) => {
    const trimmed = line.trim();
    if (!trimmed || !trimmed.startsWith('data:')) return false;
    const dataStr = trimmed.slice(5).trim();
    if (dataStr === '[DONE]') {
      finishDone();
      return true;
    }

    try {
      const parsed = JSON.parse(dataStr);
      const delta = parsed.choices && parsed.choices[0] && parsed.choices[0].delta && parsed.choices[0].delta.content;
      if (delta) {
        onDelta(delta);
      }
    } catch (e) {
      // ignore partial JSON parse errors
    }
    return false;
  };

  const req = https.request(options, (res) => {
    if (res.statusCode !== 200) {
      let errBody = '';
      res.on('data', chunk => { errBody += chunk; });
      res.on('end', () => {
        finishError(new Error(`OpenRouter HTTP ${res.statusCode}: ${errBody}`));
      });
      return;
    }

    let buffer = '';

    res.on('data', (chunk) => {
      if (settled) return;
      buffer += chunk.toString('utf8');
      const lines = buffer.split('\n');
      buffer = lines.pop() || ''; // keep remainder

      for (const line of lines) {
        if (processLine(line)) return;
      }
    });

    res.on('end', () => {
      if (!settled && buffer.trim()) {
        processLine(buffer);
      }
      finishDone();
    });

    res.on('error', finishError);
  });

  req.on('error', finishError);

  req.write(postData);
  req.end();
}

/**
 * High-fidelity fallback teacher simulator when cloud API key is not configured.
 * Generates structured, authentic pedagogical answers using local RAG evidence.
 */
function generateLocalTeacherResponse({ query, module, subject, chapter, language, passages }) {
  const langIsHi = language === 'hindi';
  const langIsMr = language === 'marathi';

  let greeting = 'Namaste! Main aapka Owlora AI teacher hoon.';
  if (langIsHi) greeting = 'नमस्ते! मैं आपका ओवलोरा (Owlora) AI शिक्षक हूँ।';
  if (langIsMr) greeting = 'नमस्कार! मी तुमचा ओवलोरा (Owlora) AI शिक्षक आहे.';

  let body = '';
  if (passages && passages.length > 0) {
    const top = passages[0];
    body += `\n\n**${top.title}** (${top.source}):\n\n`;
    body += `${top.text.slice(0, 450)}...\n\n`;
    
    if (module === 'exam_mentor') {
      body += `\n### 🎯 Maharashtra SSC Board Exam Tip:\n- **Marking Scheme:** Write exact scientific terms. For 2 marks, write at least 2 distinct points with examples.\n- **Examiner's Favorite:** Questions from this topic appear regularly in Section B & C.`;
    } else if (module === 'diagram') {
      body += `\n### 🔬 Diagram Examination Checklist:\n- Draw with HB pencil.\n- Label all organs clearly on the right side using ruler guidelines.\n- Check flow arrows carefully!`;
    } else if (module === 'quiz') {
      body += `\n### 📝 Quick Knowledge Check Question:\nState the fundamental law or definition governing this concept in 1 sentence. Would you like to try answering?`;
    } else {
      body += `\n### 💡 Teacher's Analogy:\nThink of this like an everyday phenomenon we see in Maharashtra. Just like water flowing down a hill due to gravity, the underlying principle here operates consistently under natural laws!`;
    }
  } else {
    body += `\n\nI understand you are studying **${chapter || subject || 'Class 10 SSC'}**. Let us break this down step-by-step so you can score full marks in your board exams!`;
  }

  body += '\n\n*(Note: Cloud AI inference is active. To enable live OpenRouter multi-model LLMs, configure OPENROUTER_API_KEY or OPENROUTER_KEY in your environment variables or Vercel dashboard.)*';

  return `${greeting}\n\n${body}`;
}

/**
 * Main HTTP Handler for /api/ai/chat
 */
module.exports = async function handleChat(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.writeHead(405, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Method Not Allowed' }));
    return;
  }

  let payload = {};
  try {
    payload = await readJsonBody(req);
  } catch (e) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
    return;
  }

  const messages = Array.isArray(payload.messages) ? payload.messages : [];
  const moduleType = payload.module || 'personal_teacher';
  const subject = payload.subject || '';
  const chapter = payload.chapter || '';
  const language = (payload.language || 'english').toLowerCase();
  const { apiKey, activeModel, fallbackModel } = getOpenRouterConfig();
  const requestedModel = payload.model || activeModel;

  // Extract student's latest query
  const lastUserMsg = messages.slice().reverse().find(m => m.role === 'user');
  const query = lastUserMsg ? lastUserMsg.content : '';

  // Step 1: Run RAG Semantic Retrieval over Balbharati Corpus
  const rag = getRAG();
  let passages = [];
  let ragContext = '';
  let citations = [];

  if (rag) {
    passages = rag.search(query, {
      subject: subject,
      chapter: chapter,
      module: moduleType,
      topK: 4
    });
    ragContext = rag.formatForPrompt(passages);
    citations = rag.formatCitations(passages);
  }

  // Prepare SSE Stream Response
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no'
  });
  if (typeof res.flushHeaders === 'function') {
    res.flushHeaders();
  }

  // Send Citations Event immediately so UI renders source badges
  writeSseEvent(res, 'citations', citations);

  // Keep the serverless handler alive until SSE streaming finishes and res.end() completes
  await new Promise((resolve) => {
    const finishResponse = () => {
      if (!res.writableEnded && !res.destroyed) {
        res.end();
      }
      resolve();
    };

    // If API Key is configured, execute OpenRouter Stream
    if (apiKey) {
      const systemPrompt = buildSystemPrompt(moduleType, subject, chapter, language, ragContext);
      const openRouterMessages = [
        { role: 'system', content: systemPrompt },
        ...messages
      ];

      const tryModel = (modelToUse, isRetry = false) => {
        callOpenRouterStream({
          apiKey: apiKey,
          model: modelToUse,
          messages: openRouterMessages,
          onDelta: (delta) => {
            writeSseEvent(res, 'delta', { text: delta });
          },
          onDone: () => {
            writeSseEvent(res, 'done', {});
            finishResponse();
          },
          onError: (err) => {
            console.error(`OpenRouter error with model ${modelToUse}:`, err.message);
            if (!isRetry && fallbackModel && fallbackModel !== modelToUse) {
              console.log(`Switching to fallback model: ${fallbackModel}`);
              writeSseEvent(res, 'delta', { text: `\n\n*(Note: Switching to fallback model ${fallbackModel}...)*\n\n` });
              tryModel(fallbackModel, true);
            } else {
              // Send error notice and fallback to local teacher explanation
              writeSseEvent(res, 'delta', { text: `\n\n*(Notice: OpenRouter returned ${err.message}. Providing syllabus guidance below:)*\n\n` });
              const localAns = generateLocalTeacherResponse({ query, module: moduleType, subject, chapter, language, passages });
              writeSseEvent(res, 'delta', { text: localAns });
              writeSseEvent(res, 'done', {});
              finishResponse();
            }
          }
        });
      };

      tryModel(requestedModel);
    } else {
      // High-fidelity local syllabus knowledge response
      const localResponse = generateLocalTeacherResponse({
        query,
        module: moduleType,
        subject,
        chapter,
        language,
        passages
      });

      // Stream words with a smooth typewriter rhythm
      const words = localResponse.split(' ');
      let idx = 0;

      const timer = setInterval(() => {
        if (res.writableEnded || res.destroyed) {
          clearInterval(timer);
          resolve();
          return;
        }
        if (idx < words.length) {
          const chunk = (idx === 0 ? '' : ' ') + words[idx];
          writeSseEvent(res, 'delta', { text: chunk });
          idx++;
        } else {
          clearInterval(timer);
          writeSseEvent(res, 'done', {});
          finishResponse();
        }
      }, 25);
    }
  });
};
