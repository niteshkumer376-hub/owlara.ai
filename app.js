/* OWLORA CONTROLLER (Clean Feature -> Subject -> Chapter -> Result Drill-Down Flow) */
(function () {
  'use strict';

  const SUPABASE_FALLBACK = {
    url: 'https://ylvkyopyrvdbjaylroay.supabase.co',
    key: 'sb_publishable_mLa3l45MNsrfGoQNPSXrng_DZybPUe5'
  };
  const USER_KEY = 'owlora_current_user';
  const BOARD_KEY = 'owlora_selected_board';
  const MED_KEY = 'owlora_medium';
  const TIME_KEY = 'owlora_study_times';
  const DRILL_TOOLS = ['notes', 'mindmaps', 'audio', 'pyq', 'practice'];

  let sbClient = null;
  let timerId = null;
  let timerSecs = 25 * 60;
  let timerMins = 25;
  let activeTool = null;
  let toolStep = 'subjects';
  let activeSubjectId = '';
  let activePartId = '';
  let activeChapterId = '';
  let chapterMode = 'notes';
  let diagStep = 'list';
  let diagCategory = 'all';
  let diagQuery = '';
  let activeDiagId = 'human-eye-3d';
  let activeAudioIdx = 0;
  let audioRate = 1;
  let quizAnswers = {};
  const chatHistory = [];

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normBoard(val) {
    const s = String(val || '').toLowerCase();
    return (s.includes('raj') || s.includes('rbse') || s === 'rj') ? 'rajasthan' : 'maharashtra';
  }

  function getMedium() {
    const board = getActiveBoardKey();
    const m = localStorage.getItem(MED_KEY);
    if (board === 'maharashtra') {
      if (m === 'marathi' || m === 'english') return m;
      return 'marathi';
    }
    if (m === 'hindi' || m === 'english') return m;
    return 'hindi';
  }

  function loc(val, med) {
    if (val && typeof val === 'object') {
      return val[med] || val.english || val.hindi || val.marathi || '';
    }
    return String(val || '');
  }

  function getUser() {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveUser(u) {
    if (u) {
      localStorage.setItem(USER_KEY, JSON.stringify(u));
      localStorage.setItem(BOARD_KEY, normBoard(u.state_board || u.board));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  }

  async function initSupabase() {
    if (sbClient) return sbClient;
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      sbClient = window.supabase.createClient(SUPABASE_FALLBACK.url, SUPABASE_FALLBACK.key, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
    }
    return sbClient;
  }

  function showToast(msg) {
    const el = document.getElementById('owlora-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  function getActiveBoardKey() {
    const u = getUser();
    if (u && (u.state_board || u.board)) return normBoard(u.state_board || u.board);
    return normBoard(localStorage.getItem(BOARD_KEY));
  }

  function getBoard() {
    return window.OWLORA_BOARDS[getActiveBoardKey()] || window.OWLORA_BOARDS.maharashtra;
  }

  function getFilteredDiagrams() {
    const all = window.OWLORA_3D_DIAGRAMS || [];
    const q = diagQuery.trim().toLowerCase();
    return all.filter(d => {
      if (diagCategory !== 'all' && d.category !== diagCategory) return false;
      if (!q) return true;
      const hay = [
        d.tag, d.classes, loc(d.title, 'english'), loc(d.title, 'hindi'),
        loc(d.topic, 'english'), loc(d.topic, 'hindi'), d.keywords || '',
        (d.labels || []).join(' ')
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }

  function renderDiagramCardsHtml(med) {
    const list = getFilteredDiagrams();
    if (!list.length) {
      return `
        <div class="sub-card" style="grid-column:1/-1;text-align:center;padding:28px;">
          <h4>${med === 'hindi' ? 'कोई 3D चित्र नहीं मिला' : 'No matching 3D diagram found'}</h4>
          <p class="muted small">${med === 'hindi' ? 'कृपया दूसरा नाम खोजें (जैसे Eye, Neuron, Nephron, DNA, Cell, Flower)।' : 'Try searching Eye, Neuron, Nephron, Alveoli, DNA, Cell, Chloroplast, or Flower.'}</p>
          <div style="margin-top:8px;"><button type="button" class="btn btn-lime btn-xs" onclick="OwloraApp.clearDiagramSearch()">Show All 13 Diagrams</button></div>
        </div>`;
    }
    return list.map(d => `
      <article class="diag-card" onclick="OwloraApp.open3dDiagram('${d.id}')">
        <div>
          <img class="diag-thumb" src="${esc(d.png)}" alt="${esc(loc(d.title, med))}" loading="lazy">
          <div class="sub-card-top" style="margin-top:10px;">
            <span class="pill-badge lime">${esc(d.tag)}</span>
            <span class="pill-badge dark">${esc(d.classes)}</span>
          </div>
          <h4 style="margin:8px 0 4px;">${esc(loc(d.title, med))}</h4>
          <p class="muted small">${esc(loc(d.topic, med))}</p>
        </div>
        <strong class="small" style="margin-top:4px;">Open Interactive 3D →</strong>
      </article>`).join('');
  }

  function renderDiagramsScreen(med, badgeEl, titleEl, backBtn, bodyEl) {
    const all = window.OWLORA_3D_DIAGRAMS || [];
    if (diagStep === 'viewer') {
      const d = all.find(x => x.id === activeDiagId) || all[0];
      const idx = all.indexOf(d);
      const next = all[(idx + 1) % all.length];
      badgeEl.textContent = '3D INTERACTIVE · ' + d.tag + ' (' + d.classes + ')';
      titleEl.textContent = loc(d.title, med);
      backBtn.textContent = '← Back to All 3D Diagrams';
      bodyEl.innerHTML = `
        <div class="diagram-stage">
          <iframe class="diag-iframe" src="${esc(d.html)}" title="${esc(loc(d.title, med))}"></iframe>
        </div>
        <div class="diag-meta-box">
          <div class="step-nav-row" style="margin-bottom:8px;">
            <span class="pill-badge lime">${esc(d.classes)}</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a class="btn btn-outline btn-xs" href="${esc(d.png)}" target="_blank" rel="noopener">Open HD PNG ↗</a>
              <button type="button" class="btn btn-lime btn-xs" onclick="OwloraApp.open3dDiagram('${esc(next.id)}')">Next: ${esc(next.tag)} →</button>
            </div>
          </div>
          <p class="small"><strong>Topic:</strong> ${esc(loc(d.topic, med))}</p>
          <p class="small" style="margin-top:6px;"><strong>Labeled Parts:</strong> ${esc((d.labels || []).join(' · '))}</p>
        </div>`;
      return;
    }

    const chips = window.OWLORA_3D_CHIPS || [];
    badgeEl.textContent = '3D DIAGRAMS ATLAS · ' + all.length + ' MODELS';
    titleEl.textContent = med === 'hindi' ? '3D बायोलॉजी डायग्राम (खोजें व घुमाकर देखें)' : 'Interactive 3D Diagrams (Drag & Search)';
    backBtn.textContent = '← Back to Features';
    bodyEl.innerHTML = `
      <div class="diag-toolbar">
        <div class="diag-search-wrap">
          <input type="search" id="diag-search-input" class="input-box" value="${esc(diagQuery)}" placeholder="${med === 'hindi' ? 'नाम लिखकर खोजें: Eye, Neuron, Mind, Kidney, Nephron, DNA, Cell, Flower...' : 'Search by name: Eye, Neuron, Mind, Kidney, Nephron, DNA, Cell, Flower...'}" oninput="OwloraApp.setDiagramSearch(this.value)">
          <button type="button" class="btn btn-outline btn-xs" onclick="OwloraApp.clearDiagramSearch()">Reset</button>
        </div>
        <div id="diag-chips-row" class="diag-chips">
          ${chips.map(c => `<button type="button" class="diag-chip ${diagCategory === c.id ? 'active' : ''}" onclick="OwloraApp.setDiagramCategory('${c.id}')">${esc(loc(c.label, med))}</button>`).join('')}
        </div>
      </div>
      <div id="diag-results-grid" class="diag-grid">${renderDiagramCardsHtml(med)}</div>`;
  }

  function renderUI() {
    const u = getUser();
    const med = getMedium();

    const visNav = document.getElementById('nav-visitor-auth');
    const usrNav = document.getElementById('nav-user-auth');
    const nameEl = document.getElementById('nav-user-name');
    const avEl = document.getElementById('nav-user-avatar');

    if (u) {
      if (visNav) visNav.classList.add('hidden');
      if (usrNav) usrNav.classList.remove('hidden');
      if (nameEl) nameEl.textContent = u.name || 'Student';
      if (avEl) avEl.textContent = (u.name || 'S').trim().charAt(0).toUpperCase();
    } else {
      if (visNav) visNav.classList.remove('hidden');
      if (usrNav) usrNav.classList.add('hidden');
    }

    const boardKey = getActiveBoardKey();
        const heroBadge = document.getElementById('hero-board-badge');
    const heroTitle = document.getElementById('hero-title');
    if (heroBadge) {
      heroBadge.textContent = boardKey === 'maharashtra'
        ? 'MAHARASHTRA BOARD (SSC) · CLASS 10'
        : 'RAJASTHAN BOARD (RBSE) · CLASS 10';
    }
    if (heroTitle) {
      heroTitle.innerHTML = boardKey === 'maharashtra'
        ? 'Maharashtra Board <span class="hl">Notes, 3D Diagrams</span> &amp; AI Teacher'
        : 'Rajasthan Board <span class="hl">Notes, 3D Diagrams</span> &amp; AI Teacher';
    }
    const mEn = document.getElementById('med-btn-english');
    const mHi = document.getElementById('med-btn-hindi');
    const mMr = document.getElementById('med-btn-marathi');
    if (mEn) mEn.classList.toggle('active', med === 'english');
    if (mHi) {
      mHi.classList.toggle('hidden', boardKey === 'maharashtra');
      mHi.classList.toggle('active', med === 'hindi');
    }
    if (mMr) {
      mMr.classList.toggle('hidden', boardKey !== 'maharashtra');
      mMr.classList.toggle('active', med === 'marathi');
    }

    const heroBtn = document.getElementById('hero-get-started-btn');
    if (heroBtn) {
      if (u) {
        heroBtn.textContent = '📘 Open Study Features →';
        heroBtn.onclick = () => OwloraApp.openFeature('notes');
      } else {
        heroBtn.textContent = '🚀 Get Started';
        heroBtn.onclick = () => OwloraApp.openAuth('signup');
      }
    }

    const grid = document.getElementById('features-grid');
    if (grid) {
      grid.innerHTML = window.OWLORA_FEATURES.map(f => `
        <article class="feature-card ${esc(f.style)}" onclick="OwloraApp.guardedAction('${f.id}')">
          <div class="feature-top">
            <span class="pill-badge lime">${esc(f.badge)}</span>
            ${u ? '<span class="open-tag">Open →</span>' : '<span class="lock-tag">🔒 Sign in</span>'}
          </div>
          <div>
            <h3 style="margin-bottom:6px;">${esc(f.title)}</h3>
            <p class="muted small">${esc(f.desc)}</p>
          </div>
        </article>`).join('');
    }

    const homeView = document.getElementById('home-view');
    const featScreen = document.getElementById('feature-screen');
    if (u && activeTool) {
      if (homeView) homeView.classList.add('hidden');
      if (featScreen) featScreen.classList.remove('hidden');
      renderFeatureScreen();
    } else {
      if (homeView) homeView.classList.remove('hidden');
      if (featScreen) featScreen.classList.add('hidden');
    }
  }

  function pickItemsForChapter(list, subId, chId) {
    const exact = (list || []).filter(item => item.chapterId === chId);
    if (exact.length > 0) return exact;
    const bySub = (list || []).filter(item => item.subjectId === subId);
    if (bySub.length > 0) return bySub;
    return list || [];
  }

  function renderFinalResult(b, med, featMeta, sub, chList, ch, bodyEl) {
    const subTitle = loc(sub.title, med);
    const chTitle = loc(ch.title, med);

    if (activeTool === 'notes') {
      const chIdx = Math.max(0, chList.findIndex(c => c.id === ch.id));
      const prevCh = chIdx > 0 ? chList[chIdx - 1] : null;
      const nextCh = chIdx < chList.length - 1 ? chList[chIdx + 1] : null;
      const secs = ch.sections && (ch.sections[med] || ch.sections.marathi || ch.sections.hindi || ch.sections.english);
      const callout = ch.callout && (ch.callout[med] || ch.callout.marathi || ch.callout.hindi || ch.callout.english);
      const calloutHtml = (() => {
        if (!callout) return '';
        if (typeof callout === 'string') {
          const clean = callout.trim();
          if (!clean) return '';
          const ci = clean.indexOf(':');
          if (ci > 0 && ci < 40) {
            return `<div class="reader-callout"><strong>${esc(clean.slice(0, ci + 1))}</strong>${esc(clean.slice(ci + 1))}</div>`;
          }
          return `<div class="reader-callout">${esc(clean)}</div>`;
        }
        const tone = callout.tone === 'green' ? ' green' : '';
        return (callout.label || callout.text)
          ? `<div class="reader-callout${tone}"><strong>${esc(callout.label || '')}</strong> ${esc(callout.text || '')}</div>`
          : '';
      })();

      let modeHtml = '';
      if (chapterMode === 'notes') {
        if (Array.isArray(secs) && secs.length) {
          modeHtml = secs.map(sec => `
            <div class="reader-sec">
              ${sec.heading ? `<h4 class="reader-sec-h">${esc(sec.heading)}</h4>` : ''}
              ${(sec.paragraphs || []).map(p => `<p>${esc(p)}</p>`).join('')}
              ${sec.table ? `
                <div class="reader-table-wrap">
                  <table class="reader-table">
                    <thead><tr>${sec.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                    <tbody>${sec.table.rows.map(r => `<tr>${r.map((cell, ci) => `<td${ci === 0 ? ' style="font-weight:700;"' : ''}>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
                  </table>
                </div>` : ''}
              ${sec.bullets ? `<ul class="reader-bullets">${sec.bullets.map(bt => `<li>${esc(bt)}</li>`).join('')}</ul>` : ''}
              ${(sec.afterParagraphs || []).map(p => `<p>${esc(p)}</p>`).join('')}
            </div>`).join('') + calloutHtml;
        } else {
          modeHtml = `
            <div class="reader-summary">${esc(loc(ch.summary, med))}</div>
            <div class="reader-slot-note"><strong>Content Ready:</strong> Detailed chapter notes for <em>${esc(chTitle)}</em> appear cleanly here.</div>`;
        }
      } else if (chapterMode === 'video') {
        modeHtml = `<div class="reader-summary"><strong>Video Lesson (${esc(ch.num)}):</strong> Ready for lecture video link for ${esc(chTitle)}.</div>`;
      } else {
        modeHtml = `
          <div class="reader-summary"><strong>Audio Revision (${esc(ch.num)}):</strong> Spoken chapter lesson for ${esc(chTitle)}.</div>
          <div style="margin-top:12px;"><button type="button" class="btn btn-black btn-xs" onclick="OwloraApp.playChapterAudio()">▶ Listen Chapter Notes</button></div>`;
      }
      bodyEl.innerHTML = `
        <div class="step-nav-row">
          <span class="pill-badge dark">${esc(subTitle)} · ${esc(ch.num)}</span>
          <div class="mode-switch" style="margin-bottom:0;">
            <button type="button" class="mode-btn ${chapterMode === 'notes' ? 'active' : ''}" onclick="OwloraApp.setChapterMode('notes')">Notes</button>
            <button type="button" class="mode-btn ${chapterMode === 'video' ? 'active' : ''}" onclick="OwloraApp.setChapterMode('video')">Video</button>
            <button type="button" class="mode-btn ${chapterMode === 'audio' ? 'active' : ''}" onclick="OwloraApp.setChapterMode('audio')">Audio</button>
          </div>
        </div>
        <div class="reader-box">
          <div class="reader-banner">
            <div>
              <div class="small" style="opacity:0.9;">${esc(ch.bookLabel ? loc(ch.bookLabel, med) : (subTitle + ' • ' + ch.num))}</div>
              <h3>${esc(chTitle)}</h3>
            </div>
            ${ch.marks ? `<span class="reader-marks-pill">${esc(ch.marks)}</span>` : ''}
          </div>
          ${modeHtml}
        </div>
        <div class="reader-footer">
          ${prevCh ? `<button type="button" class="btn btn-outline btn-xs" onclick="OwloraApp.selectChapter('${esc(prevCh.id)}')">← ${esc(prevCh.num)}: ${esc(loc(prevCh.title, med).replace(/\s*\([^)]+\)\s*$/, '').trim())}</button>` : '<span></span>'}
          ${nextCh ? `<button type="button" class="btn btn-lime btn-xs" onclick="OwloraApp.selectChapter('${esc(nextCh.id)}')">${esc(nextCh.num)}: ${esc(loc(nextCh.title, med).replace(/\s*\([^)]+\)\s*$/, '').trim())} →</button>` : '<span></span>'}
        </div>`;
      return;
    }

    if (activeTool === 'mindmaps') {
      const items = pickItemsForChapter(b.mindmaps, sub.id, ch.id);
      bodyEl.innerHTML = `
        <div class="step-nav-row"><span class="pill-badge dark">${esc(subTitle)} · ${esc(ch.num)}: ${esc(chTitle)}</span></div>
        <div class="mindmap-tree">${items.map(m => `
          <div class="mindmap-node">
            <span class="pill-badge lime">MIND MAP</span>
            <h4 style="margin-top:8px;">${esc(m.title)}</h4>
            ${m.img ? `<a href="${esc(m.img)}" target="_blank" rel="noopener" title="Open full size"><img src="${esc(m.img)}" alt="${esc(m.title)}" loading="lazy" style="width:100%;height:auto;border-radius:12px;border:1px solid #e2e8f0;margin:10px 0;background:#fff;"></a>` : ''}
            ${m.center ? `<div class="mm-center">${esc(m.center)}</div>` : ''}
            ${Array.isArray(m.branches) && m.branches.length ? `<ul>${m.branches.map(br => `<li>${esc(br)}</li>`).join('')}</ul>` : ''}
          </div>`).join('')}</div>`;
      return;
    }

    if (activeTool === 'audio') {
      const items = pickItemsForChapter(b.audio, sub.id, ch.id);
      const curA = items[activeAudioIdx % items.length] || items[0];
      bodyEl.innerHTML = `
        <div class="step-nav-row"><span class="pill-badge dark">${esc(subTitle)} · ${esc(ch.num)}: ${esc(chTitle)}</span></div>
        <div class="audio-hero">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="pill-badge lime">AUDIO PLAYER · ${audioRate}x</span>
            <span class="small" style="color:#CBD0DB;">${esc(curA.duration)}</span>
          </div>
                   <h4>${esc(curA.title)}</h4>
          <p class="small" style="color:#CBD0DB;">${esc(curA.desc || curA.script || '')}</p>
          ${curA.audioUrl ? `<audio controls preload="metadata" src="${esc(curA.audioUrl)}" style="width:100%;margin-top:10px;border-radius:8px;"></audio>` : `
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="btn btn-lime btn-xs" onclick="OwloraApp.playCustomAudio(${activeAudioIdx})">▶ Play Audio</button>
            ${[0.85, 1, 1.25, 1.5].map(r => `<button type="button" class="ws-tab ${audioRate === r ? 'active' : ''}" onclick="OwloraApp.setAudioRate(${r})">${r}x</button>`).join('')}
            <button type="button" class="btn btn-outline btn-xs" onclick="OwloraApp.stopAudio()">Stop ⏹</button>
          </div>`}
        <div class="sub-grid">${items.map((a, idx) => `
          <div class="sub-card clickable" onclick="OwloraApp.playCustomAudio(${idx})">
            <span class="pill-badge lime">${esc(a.duration)}</span>
            <h4>${esc(a.title)}</h4>
            <p class="muted small">${esc(a.desc || a.script)}</p>
            <strong class="small">▶ Listen Lesson</strong>
          </div>`).join('')}</div>`;
      return;
    }

    if (activeTool === 'pyq') {
      const items = pickItemsForChapter(b.pyqs, sub.id, ch.id);
      bodyEl.innerHTML = `
        <div class="step-nav-row"><span class="pill-badge dark">${esc(subTitle)} · ${esc(ch.num)}: ${esc(chTitle)}</span></div>
        <div class="sub-grid">${items.map(p => `
          <div class="sub-card">
            <div class="sub-card-top">
              <span class="pill-badge lime">${esc(p.year)}</span>
              ${p.subject ? `<span class="pill-badge dark">${esc(p.subject)}</span>` : ''}
            </div>
            <h4>${esc(p.q)}</h4>
            <p class="muted small"><strong>Solution:</strong> ${esc(p.a)}</p>
          </div>`).join('')}</div>`;
      return;
    }

    if (activeTool === 'practice') {
      const items = pickItemsForChapter(b.mcqs, sub.id, ch.id);
      const score = items.filter((q, i) => quizAnswers[b.key + '_' + ch.id + '_' + i] === q.ans).length;
      bodyEl.innerHTML = `
        <div class="step-nav-row">
          <span class="pill-badge dark">${esc(subTitle)} · ${esc(ch.num)}: ${esc(chTitle)}</span>
          <span class="pill-badge lime">Score: ${score} / ${items.length}</span>
        </div>
        <div style="display:grid;gap:12px;">${items.map((q, qi) => {
          const picked = quizAnswers[b.key + '_' + ch.id + '_' + qi];
          return `<div class="sub-card">
            <h4>Q${qi + 1}. ${esc(q.q)}</h4>
            <div style="display:grid;gap:6px;">
              ${q.options.map((opt, oi) => {
                let bg = '#fff';
                if (picked !== undefined) {
                  if (oi === q.ans) bg = '#B9FF66';
                  else if (oi === picked) bg = '#FFD6D6';
                }
                return `<button type="button" class="ws-tab" style="text-align:left;background:${bg};" onclick="OwloraApp.pickChapterMcq('${esc(ch.id)}',${qi},${oi})">${String.fromCharCode(65 + oi)}. ${esc(opt)}</button>`;
              }).join('')}
            </div>
            ${picked !== undefined ? `<p class="small"><strong>Explanation:</strong> ${esc(q.exp)}</p>` : ''}
          </div>`;
        }).join('')}</div>`;
    }
  }

  function renderFeatureScreen() {
    const u = getUser();
    const b = getBoard();
    const med = getMedium();
    const featMeta = window.OWLORA_FEATURES.find(f => f.id === activeTool) || { badge: 'STUDY', title: 'Study Workspace' };
    const badgeEl = document.getElementById('workspace-badge');
    const titleEl = document.getElementById('workspace-title');
    const backBtn = document.getElementById('fs-back-btn');
    const medWrap = document.getElementById('workspace-med-wrap');
    const bodyEl = document.getElementById('workspace-body');
    if (!u || !activeTool || !bodyEl) return;

    const showMed = DRILL_TOOLS.includes(activeTool) || activeTool === 'diagrams';
    if (medWrap) medWrap.classList.toggle('hidden', !showMed);

    if (activeTool === 'diagrams') {
      renderDiagramsScreen(med, badgeEl, titleEl, backBtn, bodyEl);
      return;
    }

    if (DRILL_TOOLS.includes(activeTool)) {
      const subs = b.noteSubjects || [];
      if (toolStep === 'subjects') {
        badgeEl.textContent = featMeta.badge + ' · STEP 1: SUBJECTS';
        titleEl.textContent = featMeta.title + ' — Select Subject';
        backBtn.textContent = '← Back to Features';
        bodyEl.innerHTML = `
          <div class="sub-grid">${subs.map(s => `
            <div class="sub-card clickable" onclick="OwloraApp.selectSubject('${s.id}')">
              <div>
                <div class="sub-card-top">
                  <span class="pill-badge lime">${esc(s.badge)}</span>
                  <span class="pill-badge dark">${esc(s.tag)}</span>
                </div>
                <h4 style="margin:10px 0 6px;">${esc(loc(s.title, med))}</h4>
                <p class="muted small">${esc(loc(s.desc, med))}</p>
              </div>
              <strong class="small" style="margin-top:8px;">Open Chapters →</strong>
            </div>`).join('')}</div>`;
        return;
      }

      const sub = subs.find(s => s.id === activeSubjectId) || subs[0];
      if (!activePartId || !sub.chapters[activePartId]) activePartId = sub.parts[0].id;
      const chList = sub.chapters[activePartId] || [];

      if (toolStep === 'chapters') {
        badgeEl.textContent = featMeta.badge + ' · STEP 2: BOOKS & CHAPTERS';
        titleEl.textContent = loc(sub.title, med);
        backBtn.textContent = '← Back to Subjects';
        bodyEl.innerHTML = `
          <div class="part-grid">
            ${sub.parts.map(p => {
              const cnt = (sub.chapters[p.id] || []).length;
              return `<button type="button" class="part-card ${p.id === activePartId ? 'active' : ''}" onclick="OwloraApp.setPart('${p.id}')">
                <strong>${esc(loc(p.label, med))}</strong>
                <small>${cnt} ${cnt === 1 ? 'Chapter' : 'Chapters'}</small>
              </button>`;
            }).join('')}
          </div>
          <div class="sub-grid">${chList.map(c => `
            <div class="sub-card clickable" onclick="OwloraApp.selectChapter('${c.id}')">
              <div>
                <div class="sub-card-top">
                  <span class="pill-badge lime">${esc(c.num)}</span>
                  ${c.marks ? `<span class="pill-badge dark">${esc(c.marks)}</span>` : ''}
                </div>
                <h4 style="margin:8px 0 6px;">${esc(loc(c.title, med))}</h4>
                <p class="muted small">${esc(loc(c.summary, med))}</p>
              </div>
              <strong class="small">Open Chapter →</strong>
            </div>`).join('')}</div>`;
        return;
      }

      const ch = chList.find(c => c.id === activeChapterId) || chList[0];
      badgeEl.textContent = featMeta.badge + ' · FINAL RESULT';
      titleEl.textContent = loc(ch.title, med);
      backBtn.textContent = '← Back to Chapters';
      renderFinalResult(b, med, featMeta, sub, chList, ch, bodyEl);
      return;
    }

    backBtn.textContent = '← Back to Features';
    if (activeTool === 'timer') {
      badgeEl.textContent = 'FOCUS LOCK';
      titleEl.textContent = 'Study Timer';
      const mm = String(Math.floor(timerSecs / 60)).padStart(2, '0');
      const ss = String(timerSecs % 60).padStart(2, '0');
      const times = JSON.parse(localStorage.getItem(TIME_KEY) || '{}');
      bodyEl.innerHTML = `
        <div class="center">
          <div id="ws-timer-digits" class="big-timer">${mm}:${ss}</div>
          <div class="preset-row">
            ${[25, 45, 60, 90].map(m => `<button type="button" class="ws-tab ${timerMins === m ? 'active' : ''}" onclick="OwloraApp.setPreset(${m})">${m}M</button>`).join('')}
          </div>
          <div style="max-width:340px;margin:0 auto 14px;">
            <select id="ws-timer-sub" class="input-box">${b.subjects.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('')}</select>
          </div>
          <button type="button" class="btn btn-black" onclick="OwloraApp.startTimer()">Start Focus Session 🔒</button>
          <div style="margin-top:18px;text-align:left;">
            <strong>Tracked Subject Study Time:</strong>
            <div class="sub-grid" style="margin-top:8px;">
              ${b.subjects.map(s => `<div class="sub-card"><strong>${esc(s)}</strong><span>${Math.floor((times[s] || 0) / 60)} min studied</span></div>`).join('')}
            </div>
          </div>
        </div>`;
    } else if (activeTool === 'ai') {
      badgeEl.textContent = 'AI TEACHER';
      titleEl.textContent = 'OWLORA AI Tutor';
      bodyEl.innerHTML = `
        <div class="chat-box">
          <div id="ai-chat-log" class="chat-log">
            <div class="chat-msg ai">Namaste ${esc(u.name)}! Main aapka <strong>OWLORA AI</strong> hoon. Kisi bhi Maths, Science ya Board question ke baare mein poochiye!</div>
            ${chatHistory.map(m => `<div class="chat-msg ${m.role}">${esc(m.text)}</div>`).join('')}
          </div>
          <div class="chat-input-row">
            <input type="text" id="ai-chat-input" class="input-box" placeholder="Ask a question..." onkeydown="if(event.key==='Enter') OwloraApp.sendAi()">
            <button type="button" class="btn btn-lime btn-xs" onclick="OwloraApp.sendAi()">Send →</button>
          </div>
        </div>`;
    } else if (activeTool === 'profile') {
      badgeEl.textContent = 'PROFILE';
      titleEl.textContent = 'Student Profile';
      bodyEl.innerHTML = `
        <div class="sub-card">
          <h3>${esc(u.name)}</h3>
          <p class="small"><strong>Email:</strong> ${esc(u.email)} · <strong>Age:</strong> ${esc(u.age || '—')}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="btn btn-lime btn-xs" onclick="OwloraApp.setBoard('maharashtra')">Maharashtra Board</button>
            <button type="button" class="btn btn-lime btn-xs" onclick="OwloraApp.setBoard('rajasthan')">Rajasthan Board (RBSE)</button>
            <button type="button" class="btn btn-outline btn-xs" onclick="OwloraApp.signOut()">Sign Out</button>
          </div>
        </div>`;
    }
  }

  window.OwloraApp = {
    goHome() {
      activeTool = null;
      toolStep = 'subjects';
      renderUI();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    goHomeSection(id) {
      activeTool = null;
      renderUI();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
    toggleMobileMenu() {
      const d = document.getElementById('mobile-nav-drawer');
      if (d) d.classList.toggle('hidden');
    },
    setMedium(m) {
      const val = (m === 'hindi' || m === 'marathi') ? m : 'english';
      localStorage.setItem(MED_KEY, val);
      renderUI();
    },
    openAuth(mode = 'signup') {
      const m = document.getElementById('auth-modal');
      if (m) m.classList.remove('hidden');
      this.switchAuthMode(mode);
    },
    closeAuth() {
      const m = document.getElementById('auth-modal');
      if (m) m.classList.add('hidden');
    },
    switchAuthMode(mode) {
      const isUp = mode === 'signup';
      document.getElementById('form-signup').classList.toggle('hidden', !isUp);
      document.getElementById('form-signin').classList.toggle('hidden', isUp);
      document.getElementById('tab-signup').classList.toggle('active', isUp);
      document.getElementById('tab-signin').classList.toggle('active', !isUp);
    },
    pickFormBoard(prefix, key) {
      const norm = normBoard(key);
      const hidden = document.getElementById(`${prefix}-board`);
      if (hidden) hidden.value = norm;
      document.querySelectorAll(`.board-btn[data-form="${prefix}"]`).forEach(btn => {
        btn.classList.toggle('active', btn.dataset.val === norm);
      });
      const note = document.getElementById(`${prefix}-course-note`);
      const label = norm === 'rajasthan' ? 'Rajasthan Board (RBSE)' : 'Maharashtra Board (SSC)';
      if (note) note.innerHTML = `Selected: <strong>${esc(label)}</strong>`;
    },
    async handleSignUp() {
      const name = document.getElementById('su-name').value.trim();
      const email = document.getElementById('su-email').value.trim();
      const age = parseInt(document.getElementById('su-age').value, 10);
      const password = document.getElementById('su-password').value;
      const boardKey = normBoard(document.getElementById('su-board').value);
      const boardCfg = window.OWLORA_BOARDS[boardKey];
      if (!name || !email || !age || age < 10 || age > 25) {
        showToast('Please enter Name, Email, valid Age (10-25), and Password.');
        return;
      }

      const client = await initSupabase();
      let uid = 'usr_' + Date.now();
      if (client) {
        try {
          const { data, error } = await client.auth.signUp({
            email,
            password,
            options: { data: { display_name: name, age, state_board: boardKey, board: boardCfg.name } }
          });
          if (error) {
            showToast(error.message);
            if (error.message.toLowerCase().includes('already')) this.switchAuthMode('signin');
            return;
          }
          if (data && data.user) uid = data.user.id;
        } catch (err) {
          console.warn('Offline/Supabase signup fallback:', err.message);
        }
      }

      if (boardKey === 'rajasthan' && !localStorage.getItem(MED_KEY)) localStorage.setItem(MED_KEY, 'hindi');
      saveUser({ id: uid, name, email, age, state_board: boardKey, board: boardCfg.name });
      this.closeAuth();
      renderUI();
      showToast(`Welcome ${name}! All features unlocked.`);
    },
    async handleSignIn() {
      const nameVal = document.getElementById('si-name').value.trim();
      const email = document.getElementById('si-email').value.trim();
      const ageVal = parseInt(document.getElementById('si-age').value, 10);
      const password = document.getElementById('si-password').value;
      const boardKey = normBoard(document.getElementById('si-board').value);
      const boardCfg = window.OWLORA_BOARDS[boardKey];
      if (!email || !password) {
        showToast('Please enter Email and Password.');
        return;
      }

      const client = await initSupabase();
      let uid = 'usr_' + Date.now();
      let finalName = nameVal || email.split('@')[0];
      let finalAge = (ageVal >= 10 && ageVal <= 25) ? ageVal : 15;
      if (client) {
        try {
          const { data, error } = await client.auth.signInWithPassword({ email, password });
          if (error) {
            showToast(error.message);
            return;
          }
          if (data && data.user) {
            uid = data.user.id;
            const meta = data.user.user_metadata || {};
            finalName = nameVal || meta.display_name || finalName;
            finalAge = (ageVal >= 10 && ageVal <= 25) ? ageVal : (meta.age || finalAge);
            client.auth.updateUser({ data: { display_name: finalName, age: finalAge, state_board: boardKey, board: boardCfg.name } }).catch(() => {});
          }
        } catch (err) {
          console.warn('Offline/Supabase signin fallback:', err.message);
        }
      }

      saveUser({ id: uid, name: finalName, email, age: finalAge, state_board: boardKey, board: boardCfg.name });
      this.closeAuth();
      renderUI();
      showToast(`Signed in! Features unlocked.`);
    },
    async signOut() {
      const client = await initSupabase();
      if (client) { try { await client.auth.signOut(); } catch (e) {} }
      saveUser(null);
      activeTool = null;
      toolStep = 'subjects';
      renderUI();
      showToast('Signed out.');
    },
    setBoard(key) {
      const norm = normBoard(key);
      const cfg = window.OWLORA_BOARDS[norm];
      localStorage.setItem(BOARD_KEY, norm);
      const u = getUser();
      if (u) {
        u.state_board = norm;
        u.board = cfg.name;
        saveUser(u);
        if (sbClient) sbClient.auth.updateUser({ data: { state_board: norm, board: cfg.name } }).catch(() => {});
      }
      toolStep = 'subjects';
      activeSubjectId = '';
      activePartId = '';
      activeChapterId = '';
      renderUI();
      showToast('Curriculum updated.');
    },
    guardedAction(toolId) {
      if (!getUser()) {
        showToast('Sign up or Sign in first to unlock this feature');
        this.openAuth('signup');
        return false;
      }
      this.openFeature(toolId);
      return true;
    },
    openFeature(toolId) {
      if (!getUser()) return this.guardedAction(toolId);
      activeTool = toolId;
      toolStep = 'subjects';
      activeSubjectId = '';
      activePartId = '';
      activeChapterId = '';
      diagStep = 'list';
      diagCategory = 'all';
      diagQuery = '';
      renderUI();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    stepBack() {
      if (activeTool === 'diagrams' && diagStep === 'viewer') {
        diagStep = 'list';
        renderUI();
        return;
      }
      if (DRILL_TOOLS.includes(activeTool)) {
        if (toolStep === 'result') {
          toolStep = 'chapters';
          renderUI();
          return;
        }
        if (toolStep === 'chapters') {
          toolStep = 'subjects';
          renderUI();
          return;
        }
      }
      this.goHome();
    },
    selectSubject(subId) {
      activeSubjectId = subId;
      const sub = (getBoard().noteSubjects || []).find(s => s.id === subId);
      activePartId = sub && sub.parts[0] ? sub.parts[0].id : '';
      toolStep = 'chapters';
      renderUI();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    setPart(pid) { activePartId = pid; renderUI(); },
    selectChapter(cid) {
      activeChapterId = cid;
      chapterMode = 'notes';
      activeAudioIdx = 0;
      toolStep = 'result';
      renderUI();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    setChapterMode(m) { chapterMode = m; renderUI(); },
    setDiagramCategory(cat) {
      diagCategory = cat || 'all';
      renderUI();
    },
    setDiagramSearch(val) {
      diagQuery = String(val || '');
      const grid = document.getElementById('diag-results-grid');
      if (grid) grid.innerHTML = renderDiagramCardsHtml(getMedium());
      else renderUI();
    },
    clearDiagramSearch() {
      diagCategory = 'all';
      diagQuery = '';
      renderUI();
    },
    open3dDiagram(id) {
      activeDiagId = id;
      diagStep = 'viewer';
      renderUI();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    setAudioRate(r) { audioRate = r; renderUI(); },
    speakText(text) {
      if (!('speechSynthesis' in window)) {
        showToast('Audio speech synthesis is not supported in this browser.');
        return;
      }
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      const med = getMedium();
      utt.lang = med === 'marathi' ? 'mr-IN' : (med === 'hindi' ? 'hi-IN' : 'en-IN');
      utt.rate = audioRate;
      window.speechSynthesis.speak(utt);
    },
    playChapterAudio() {
      const b = getBoard();
      const med = getMedium();
      const sub = (b.noteSubjects || []).find(s => s.id === activeSubjectId) || (b.noteSubjects || [])[0];
      const list = (sub && sub.chapters[activePartId]) || [];
      const ch = list.find(c => c.id === activeChapterId) || list[0];
      if (!ch) return;
      const secs = ch.sections && (ch.sections[med] || ch.sections.marathi || ch.sections.hindi || ch.sections.english);
      const speechBody = Array.isArray(secs) && secs.length
        ? loc(ch.title, med) + '. ' + secs.map(s => (s.heading ? s.heading + '. ' : '') + (s.paragraphs || []).concat(s.bullets || [], s.afterParagraphs || []).join(' ')).join(' ')
        : loc(ch.summary, med);
      this.speakText(speechBody);
      showToast('Playing: ' + loc(ch.title, med));
    },
    playCustomAudio(idx) {
      const items = pickItemsForChapter(getBoard().audio, activeSubjectId, activeChapterId);
      if (!items.length) return;
      activeAudioIdx = idx % items.length;
      const a = items[activeAudioIdx];
      renderUI();
      this.speakText(a.script);
      showToast('Playing: ' + a.title);
    },
    stopAudio() { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); },
    pickChapterMcq(chId, qi, oi) {
      quizAnswers[getActiveBoardKey() + '_' + chId + '_' + qi] = oi;
      renderUI();
    },
    setPreset(mins) {
      timerMins = mins;
      timerSecs = mins * 60;
      renderUI();
    },
    startTimer() {
      const sub = document.getElementById('ws-timer-sub').value;
      document.getElementById('lock-subject').textContent = sub;
      document.getElementById('focus-lock-overlay').classList.remove('hidden');
      clearInterval(timerId);
      timerId = setInterval(() => {
        if (timerSecs > 0) {
          timerSecs--;
          const times = JSON.parse(localStorage.getItem(TIME_KEY) || '{}');
          times[sub] = (times[sub] || 0) + 1;
          if (timerSecs % 5 === 0) localStorage.setItem(TIME_KEY, JSON.stringify(times));
          const mm = String(Math.floor(timerSecs / 60)).padStart(2, '0');
          const ss = String(timerSecs % 60).padStart(2, '0');
          const el = document.getElementById('lock-time');
          if (el) el.textContent = `${mm}:${ss}`;
        } else {
          this.stopTimer();
          showToast('Focus session completed!');
        }
      }, 1000);
    },
    stopTimer() {
      clearInterval(timerId);
      timerSecs = timerMins * 60;
      document.getElementById('focus-lock-overlay').classList.add('hidden');
      renderUI();
    },
    async sendAi() {
      const inp = document.getElementById('ai-chat-input');
      if (!inp || !inp.value.trim()) return;
      const q = inp.value.trim();
      inp.value = '';
      chatHistory.push({ role: 'user', text: q });
      chatHistory.push({ role: 'ai', text: 'Thinking...' });
      renderUI();
      const b = getBoard();
      const med = getMedium();
      const aiIdx = chatHistory.length - 1;
      const firstSub = (b.noteSubjects && b.noteSubjects[0]) || null;
      const firstPart = firstSub ? Object.values(firstSub.chapters)[0][0] : null;

      try {
        const res = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: [{ role: 'user', content: q }],
            subject: b.shortLabel,
            chapter: firstPart ? loc(firstPart.title, med) : 'Board Syllabus',
            language: med
          })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let buf = '';
        let txt = '';
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true });
          const frames = buf.split('\n\n');
          buf = frames.pop() || '';
          for (const f of frames) {
            if (f.includes('event: delta')) {
              const dl = f.split('\n').find(l => l.startsWith('data:'));
              if (dl) {
                try {
                  txt += JSON.parse(dl.slice(5).trim()).text || '';
                  chatHistory[aiIdx].text = txt;
                  const logEl = document.getElementById('ai-chat-log');
                  if (logEl && logEl.lastElementChild) logEl.lastElementChild.textContent = txt;
                } catch (e) {}
              }
            }
          }
        }
        if (!txt) throw new Error('Empty stream');
      } catch (err) {
        const allCh = (b.noteSubjects || []).flatMap(s => Object.values(s.chapters).flat());
        const word = q.toLowerCase().split(/\s+/)[0] || '';
        const hit = allCh.find(c => (loc(c.title, med) + ' ' + loc(c.summary, med)).toLowerCase().includes(word)) || allCh[0];
        chatHistory[aiIdx].text = hit
          ? `📚 ${loc(hit.title, med)}:\n\n${loc(hit.summary, med)}`
          : `📚 Ask about Science, Maths, SST, Hindi or English!`;
        renderUI();
      }
      const finalLog = document.getElementById('ai-chat-log');
      if (finalLog) finalLog.scrollTop = finalLog.scrollHeight;
    },
    toggleFaq(btn) {
      btn.parentElement.classList.toggle('open');
    }
  };

  function applyLocalPreviewParam() {
    const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    if (!isLocal) return false;
    const params = new URLSearchParams(window.location.search);
    const prev = params.get('preview');
    if (prev !== 'rajasthan' && prev !== 'maharashtra') return false;
    const key = normBoard(prev);
    const cfg = window.OWLORA_BOARDS[key];
    saveUser({
      id: 'local_preview_' + key,
      name: 'Student Preview',
      email: 'preview@localhost',
      age: 15,
      state_board: key,
      board: cfg.name
    });
    localStorage.setItem(MED_KEY, key === 'rajasthan' ? 'hindi' : 'marathi');
    activeTool = params.get('tool') || null;
    toolStep = 'subjects';
    return true;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const previewed = applyLocalPreviewParam();
    renderUI();
    initSupabase();
    if (previewed) showToast('Preview ready — click any feature card!');
  });
})();
