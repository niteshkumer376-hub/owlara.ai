# Owlora - Maharashtra State Board SSC Study & AI Platform

A comprehensive, high-contrast, syllabus-aligned study platform built exclusively for Maharashtra State Board (SSC Class 10) students following Balbharati textbooks and board exam patterns.

---

## 🚀 NEW: OWLORA AI Teaching Ecosystem

Owlora now includes an intelligent personal learning environment powered by OpenRouter API, featuring 8 specialized educational modules tailored to Maharashtra State Board students:

### 1. 🧑‍🏫 AI Personal Teacher
- Interactive Socratic teaching conversations.
- Beginner-friendly explanations with relatable Maharashtra and Indian real-world analogies (cricket, Mumbai local trains, bicycle gears, water flow).
- Step-by-step concept breakdown.
- Formative knowledge checks at the end of each topic.

### 2. 📖 Textbook AI (Balbharati Knowledge Engine)
- Grounded strictly in Balbharati Class 10 textbooks across Science 1 & 2, Maths 1 & 2, Social Science, English, and Hindi.
- Cites specific chapter titles, laws, and section numbers.
- Avoids hallucinations and non-syllabus claims.

### 3. 🎙️ AI Voice Teacher
- Speech-to-Text (STT) input with live microphone listening indicator.
- Text-to-Speech (TTS) natural spoken explanations with animated audio waveforms.
- Trilingual voice synthesis: English (`en-IN`), Marathi (`mr-IN`), and Hindi (`hi-IN`).

### 4. 🔬 Diagram AI
- Explains the 89 Biology Diagrams (Heart, Nephron, Brain, Reflex Arc, Plant Reproductive Organ, etc.).
- Breaks down anatomical orientation, labeled structures, and physiological flow.
- Provides board exam drawing checklists (e.g. sharp pencil, right-side aligned label guidelines).

### 5. 🎯 AI Exam Mentor
- Authentic SSC Board Exam answer formatting:
  * **1 Mark**: Precise scientific definitions / laws with standard SI units.
  * **2 Marks**: 2 distinct, numbered, balanced scientific points or scientific reasons.
  * **3 Marks**: Principle + diagram/formula + 3 explanatory points.
  * **5 Marks**: Comprehensive structured answers with labeled diagrams, working principle, and applications.
- Cites past board papers (e.g. March 2020, July 2022, June 2023).

### 6. 📝 AI Quiz Master
- Generates board-pattern MCQs with adaptive difficulty.
- Evaluates student typed or spoken answers against official board marking schemes.
- Provides constructive mark breakdowns (e.g. "2.5 / 3 Marks") and identifies missing keywords.

### 7. 🗺️ AI Learning Roadmap
- Generates personalized day-by-day revision schedules leading to board exams.
- Detects weak topics and prioritizes high-weightage chapters.

### 8. 📑 AI Notes Generator
- Produces 1-page high-yield revision sheets:
  1. 30-Second Chapter Summary
  2. Mandatory Definitions
  3. Core Formulas & SI Units
  4. Examiner Traps & Common Mistakes
  5. High-Probability Board Exam Questions

---

## 🧠 Textbook Knowledge Engine (RAG)

- **Vector & BM25 Inverted Index**: Indexes 846+ core passages from `js/chapters_data.js`, `js/data/atlas_data.js`, `js/data/pyq_practice_data.js`, `js/mind_maps_data.js`, and `js/data/curriculum.js`.
- **Hybrid Retrieval**: Term frequency + inverse document frequency + exact phrase matching + subject/chapter filters.
- **Evidence Injection**: Relevant textbook passages are dynamically injected into the OpenRouter system prompt with source metadata (`[EVIDENCE 1] Balbharati Class 10 Science 1 · Ch. 1: Gravitation · Sec: 1.2`).
- **Student Citation Badges**: The frontend receives an `event: citations` stream and renders interactive Balbharati source badges.

---

## ⚙️ OpenRouter Configuration & Deployment

### Environment Variables
Configure the following in your `.env` file (local development) or in your Vercel Project Settings (Production):

```bash
# Supabase Backend Configuration
SUPABASE_URL=https://ylvkyopyrvdbjaylroay.supabase.co
SUPABASE_ANON_KEY=sb_publishable_mLa3l45MNsrfGoQNPSXrng_DZybPUe5

# OpenRouter Central AI Gateway (Server-Side Only - Never exposed to frontend)
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxxxxxx

# Primary Model (Default: Llama 3.3 70B Instruct)
OPENROUTER_MODEL=meta-llama/llama-3.3-70b-instruct

# Automatic Fallback Model (Used if primary model experiences 429 or downtime)
OPENROUTER_FALLBACK_MODEL=google/gemini-2.0-flash-exp:free

# Local Server Port
PORT=8080
```

### Serverless Architecture on Vercel
- **`/api/ai/chat.js`**: Serverless streaming endpoint handling SSE token streaming, RAG context injection, and OpenRouter gateway calls.
- **`/api/ai/models.js`**: Returns active model, fallback models, and available options.
- **Local Dev**: Run `node serve.js` which natively mounts `/api/ai/chat` and `/api/ai/models`.

---

## 🗄️ Database Architecture (Supabase SQL)

Run `db/schema.sql` in your Supabase SQL Editor. It creates:
- `public.profiles`: Student profile records linked 1:1 with Supabase Auth users.
- `public.activity_records`: Study session tracking (notes, timer, mind maps, audio, video).
- `public.ai_conversations`: AI learning sessions per student with Row Level Security.
- `public.ai_messages`: User and Assistant conversation messages with citations JSONB and RLS.
- `public.ai_study_roadmaps`: Personalized AI study schedules per student with RLS.
- Storage buckets: `avatars`, `community_uploads`.

---

## 📦 Local Run & Deployment

```bash
# Start local development server
node serve.js

# Open in browser
http://localhost:8080/
http://localhost:8080/ai_tutor.html
```
