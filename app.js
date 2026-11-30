/* OWLORA MULTI-STATE CONTROLLER (Auth, Feature Lock, Supabase Sync, Interactive Tools, Mobile/Desktop Ready) */
(function () {
  'use strict';

  const SUPABASE_FALLBACK = {
    url: 'https://ylvkyopyrvdbjaylroay.supabase.co',
    key: 'sb_publishable_mLa3l45MNsrfGoQNPSXrng_DZybPUe5'
  };
  const USER_KEY = 'owlora_current_user';
  const BOARD_KEY = 'owlora_selected_board';
  const TIME_KEY = 'owlora_study_times';

  let sbClient = null;
  let timerId = null;
  let timerSecs = 25 * 60;
  let timerMins = 25;
  let activeTool = null;
  let diagramRotX = 12;
  let diagramRotY = -14;
  let diagramZoom = 1;
  let activeDiagramIdx = 0;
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

  function renderUI() {
    const u = getUser();
    const b = getBoard();

    const visNav = document.getElementById('nav-visitor-auth');
    const usrNav = document.getElementById('nav-user-auth');
    const pill = document.getElementById('nav-board-pill');
    const nameEl = document.getElementById('nav-user-name');
    const avEl = document.getElementById('nav-user-avatar');

    if (u) {
      if (visNav) visNav.classList.add('hidden');
      if (usrNav) usrNav.classList.remove('hidden');
      if (pill) pill.textContent = b.pillCode;
      if (nameEl) nameEl.textContent = u.name || 'Student';
      if (avEl) avEl.textContent = (u.name || 'S').trim().charAt(0).toUpperCase();
    } else {
      if (visNav) visNav.classList.remove('hidden');
      if (usrNav) usrNav.classList.add('hidden');
    }

    const heroBadge = document.getElementById('hero-board-badge');
    const heroTitle = document.getElementById('hero-title');
    const heroSub = document.getElementById('hero-sub');
    const heroDesc = document.getElementById('hero-desc');
    const heroBtn = document.getElementById('hero-get-started-btn');

    if (u) {
      if (heroBadge) heroBadge.textContent = b.badgeText;
      if (heroTitle) heroTitle.innerHTML = b.heroTitle;
      if (heroSub) heroSub.textContent = b.heroSub;
      if (heroDesc) heroDesc.textContent = b.heroDesc;
      if (heroBtn) {
        heroBtn.textContent = '✨ Open ' + b.shortLabel + ' Tools';
        heroBtn.onclick = () => OwloraApp.openFeature('notes');
      }
    } else {
      if (heroBadge) heroBadge.textContent = 'Maharashtra SSC & Rajasthan RBSE · Multi-State Platform';
      if (heroTitle) heroTitle.innerHTML = 'Smart Study Platform for <span class="hl">Maharashtra &amp; Rajasthan</span> Board Students.';
      if (heroSub) heroSub.textContent = 'महाराष्ट्र (SSC) और राजस्थान (RBSE) बोर्ड के विद्यार्थियों के लिए संपूर्ण स्मार्ट अध्ययन मंच।';
      if (heroDesc) heroDesc.innerHTML = 'Notes, interactive 3D diagrams, mind maps, audiobooks, past board papers, question practice, study timer, and AI Tutor. Preview everything below — click <strong>Get Started</strong> to select your board and unlock all features.';
      if (heroBtn) {
        heroBtn.textContent = '🚀 Get Started — Choose Board';
        heroBtn.onclick = () => OwloraApp.openAuth('signup');
      }
    }

    const banner = document.getElementById('board-status-banner');
    if (banner) {
      if (u) {
        const other = b.key === 'rajasthan' ? 'maharashtra' : 'rajasthan';
        const otherName = window.OWLORA_BOARDS[other].shortLabel;
        banner.innerHTML = `
          <div class="status-banner">
            <div>
              <span class="pill-badge lime">${esc(b.shortLabel)} · UNLOCKED</span>
              <h3 style="margin:8px 0 4px;">Welcome, ${esc(u.name)} (Age ${esc(u.age || '—')})</h3>
              <p class="muted small">${esc(u.email || '')} · Active Subjects: ${esc(b.subjects.join(', '))}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-xs" onclick="OwloraApp.setBoard('${other}')">Switch to ${esc(otherName)}</button>
              <button type="button" class="btn btn-lime btn-xs" onclick="OwloraApp.openFeature('notes')">Open ${esc(b.pillCode)} Notes →</button>
            </div>
          </div>`;
      } else {
        banner.innerHTML = `
          <div class="status-banner">
            <div>
              <span class="pill-badge">🔒 PREVIEW MODE · FEATURES LOCKED</span>
              <h3 style="margin:8px 0 4px;">Sign Up or Sign In to Unlock All Features</h3>
              <p class="muted small">Click <strong>Get Started</strong> in the top corner, enter your Name, Email, Password, Age &amp; State Board (Maharashtra or Rajasthan).</p>
            </div>
            <button type="button" class="btn btn-lime btn-xs" onclick="OwloraApp.openAuth('signup')">Get Started →</button>
          </div>`;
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

    const sel = document.getElementById('workspace-board-switch');
    if (sel) sel.value = b.key;

    if (u && activeTool) renderWorkspaceBody();
  }

  function renderWorkspaceBody() {
    const panel = document.getElementById('workspace-panel');
    const titleEl = document.getElementById('workspace-title');
    const badgeEl = document.getElementById('workspace-badge');
    const tabsEl = document.getElementById('workspace-tabs');
    const bodyEl = document.getElementById('workspace-body');
    const u = getUser();
    const b = getBoard();
    if (!panel || !u || !activeTool) return;

    panel.classList.remove('hidden');
    badgeEl.textContent = `${b.shortLabel} · ACTIVE`;

    const allTabs = [...window.OWLORA_FEATURES, { id: 'profile', badge: 'PROFILE', title: 'My Profile' }];
    tabsEl.innerHTML = allTabs.map(t => `
      <button type="button" class="ws-tab ${t.id === activeTool ? 'active' : ''}" onclick="OwloraApp.openFeature('${t.id}')">${esc(t.title)}</button>
    `).join('');

    if (activeTool === 'notes') {
      titleEl.textContent = `${b.shortLabel} — Chapter Notes`;
      bodyEl.innerHTML = `<div class="sub-grid">${b.notes.map(n => `
        <div class="sub-card">
          <span class="pill-badge lime">${esc(n.subject)}</span>
          <h4>${esc(n.chapter)}</h4>
          <p class="muted small">${esc(n.summary)}</p>
        </div>`).join('')}</div>`;
    } else if (activeTool === 'diagrams') {
      const diag = b.diagrams[activeDiagramIdx] || b.diagrams[0];
      titleEl.textContent = `${b.shortLabel} — Interactive 3D Diagrams`;
      bodyEl.innerHTML = `
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          ${b.diagrams.map((d, i) => `<button type="button" class="ws-tab ${i === activeDiagramIdx ? 'active' : ''}" onclick="OwloraApp.setDiagram(${i})">${esc(d.title)}</button>`).join('')}
        </div>
        <div class="diagram-stage">
          <div id="d3d-box" class="diagram-3d-box" style="transform:rotateX(${diagramRotX}deg) rotateY(${diagramRotY}deg) scale(${diagramZoom});">
            <span class="pill-badge lime">${esc(diag.sub)}</span>
            <h4 style="margin:8px 0;">${esc(diag.title)}</h4>
            <svg viewBox="0 0 260 110" width="100%" height="110" aria-label="${esc(diag.title)}">
              <rect x="10" y="10" width="240" height="90" rx="12" fill="#F4FBF0" stroke="#191A23" stroke-width="2"/>
              <circle cx="70" cy="55" r="26" fill="#B9FF66" stroke="#191A23" stroke-width="2"/>
              <path d="M96 55 L165 30 L215 55 L165 80 Z" fill="#FFFFFF" stroke="#191A23" stroke-width="2"/>
              <circle cx="165" cy="55" r="8" fill="#191A23"/>
            </svg>
            <p class="small"><strong>Key Labels:</strong> ${esc(diag.labels.join(' · '))}</p>
            <p class="muted small" style="margin-top:4px;"><strong>Exam Tip:</strong> ${esc(diag.tip)}</p>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;font-size:0.82rem;">
            <label>Rotate Y <input type="range" min="-45" max="45" value="${diagramRotY}" oninput="OwloraApp.rotateDiagram(null,this.value,null)"></label>
            <label>Rotate X <input type="range" min="-35" max="35" value="${diagramRotX}" oninput="OwloraApp.rotateDiagram(this.value,null,null)"></label>
            <label>Zoom <input type="range" min="0.8" max="1.25" step="0.05" value="${diagramZoom}" oninput="OwloraApp.rotateDiagram(null,null,this.value)"></label>
          </div>
        </div>`;
    } else if (activeTool === 'mindmaps') {
      titleEl.textContent = `${b.shortLabel} — Mind Maps`;
      bodyEl.innerHTML = `<div class="mindmap-tree">${b.mindmaps.map(m => `
        <div class="mindmap-node">
          <span class="pill-badge lime">MIND MAP</span>
          <h4 style="margin-top:8px;">${esc(m.title)}</h4>
          <ul>${m.branches.map(br => `<li>${esc(br)}</li>`).join('')}</ul>
        </div>`).join('')}</div>`;
    } else if (activeTool === 'audio') {
      titleEl.textContent = `${b.shortLabel} — Audio Lessons`;
      bodyEl.innerHTML = `
        <div style="margin-bottom:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <strong>Playback Speed:</strong>
          ${[0.85, 1, 1.25, 1.5].map(r => `<button type="button" class="ws-tab ${audioRate === r ? 'active' : ''}" onclick="OwloraApp.setAudioRate(${r})">${r}x</button>`).join('')}
          <button type="button" class="btn btn-outline btn-xs" onclick="OwloraApp.stopAudio()">Stop Audio ⏹</button>
        </div>
        <div class="sub-grid">${b.audio.map((a, idx) => `
          <div class="sub-card">
            <span class="pill-badge lime">${esc(a.duration)}</span>
            <h4>${esc(a.title)}</h4>
            <p class="muted small">${esc(a.script)}</p>
            <button type="button" class="btn btn-black btn-xs" onclick="OwloraApp.playAudio(${idx})">▶ Listen Lesson</button>
          </div>`).join('')}</div>`;
    } else if (activeTool === 'pyq') {
      titleEl.textContent = `${b.shortLabel} — Past Board Papers (PYQs)`;
      bodyEl.innerHTML = `<div class="sub-grid">${b.pyqs.map(p => `
        <div class="sub-card">
          <span class="pill-badge lime">${esc(p.year)}</span>
          <h4>${esc(p.q)}</h4>
          <p class="muted small"><strong>Solution:</strong> ${esc(p.a)}</p>
        </div>`).join('')}</div>`;
    } else if (activeTool === 'practice') {
      titleEl.textContent = `${b.shortLabel} — Question Practice Arena`;
      const score = b.mcqs.filter((q, i) => quizAnswers[b.key + '_' + i] === q.ans).length;
      bodyEl.innerHTML = `
        <p style="margin-bottom:12px;"><strong>Current Score: ${score} / ${b.mcqs.length}</strong></p>
        <div style="display:grid;gap:12px;">${b.mcqs.map((q, qi) => {
          const picked = quizAnswers[b.key + '_' + qi];
          return `<div class="sub-card">
            <h4>Q${qi + 1}. ${esc(q.q)}</h4>
            <div style="display:grid;gap:6px;">
              ${q.options.map((opt, oi) => {
                let bg = '#fff';
                if (picked !== undefined) {
                  if (oi === q.ans) bg = '#B9FF66';
                  else if (oi === picked) bg = '#FFD6D6';
                }
                return `<button type="button" class="ws-tab" style="text-align:left;background:${bg};" onclick="OwloraApp.pickMcq(${qi},${oi})">${String.fromCharCode(65 + oi)}. ${esc(opt)}</button>`;
              }).join('')}
            </div>
            ${picked !== undefined ? `<p class="small"><strong>Explanation:</strong> ${esc(q.exp)}</p>` : ''}
          </div>`;
        }).join('')}</div>`;
    } else if (activeTool === 'timer') {
      titleEl.textContent = `${b.shortLabel} — Focus Study Timer`;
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
          <div style="margin-top:16px;text-align:left;">
            <strong>Tracked Minutes (${esc(b.pillCode)}):</strong>
            <div class="sub-grid" style="margin-top:8px;">
              ${b.subjects.map(s => `<div class="sub-card"><strong>${esc(s)}</strong><span>${Math.floor((times[s] || 0) / 60)} min studied</span></div>`).join('')}
            </div>
          </div>
        </div>`;
    } else if (activeTool === 'ai') {
      titleEl.textContent = `OWLORA AI Teacher (${b.shortLabel})`;
      bodyEl.innerHTML = `
        <div class="chat-box">
          <div id="ai-chat-log" class="chat-log">
            <div class="chat-msg ai">Namaste ${esc(u.name)}! Main aapka <strong>OWLORA AI</strong> hoon (${esc(b.shortLabel)}). Kisi bhi Maths, Science ya Board question ke baare mein poochiye!</div>
            ${chatHistory.map(m => `<div class="chat-msg ${m.role}">${esc(m.text)}</div>`).join('')}
          </div>
          <div class="chat-input-row">
            <input type="text" id="ai-chat-input" class="input-box" placeholder="Ask a question about ${esc(b.subjects[0])}..." onkeydown="if(event.key==='Enter') OwloraApp.sendAi()">
            <button type="button" class="btn btn-lime btn-xs" onclick="OwloraApp.sendAi()">Send →</button>
          </div>
        </div>`;
    } else if (activeTool === 'profile') {
      titleEl.textContent = 'Student Profile & Board Details';
      bodyEl.innerHTML = `
        <div class="sub-card">
          <h3>${esc(u.name)}</h3>
          <p class="small"><strong>Email:</strong> ${esc(u.email)} · <strong>Age:</strong> ${esc(u.age || '—')}</p>
          <p class="small"><strong>Active State Board:</strong> ${esc(b.shortLabel)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="btn btn-lime btn-xs" onclick="OwloraApp.setBoard('maharashtra')">Maharashtra Board</button>
            <button type="button" class="btn btn-lime btn-xs" onclick="OwloraApp.setBoard('rajasthan')">Rajasthan Board (RBSE)</button>
            <button type="button" class="btn btn-outline btn-xs" onclick="OwloraApp.signOut()">Sign Out</button>
          </div>
        </div>`;
    }
  }

  window.OwloraApp = {
    goHome() { window.scrollTo({ top: 0, behavior: 'smooth' }); },
    scrollToSection(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
    toggleMobileMenu() {
      const d = document.getElementById('mobile-nav-drawer');
      if (d) d.classList.toggle('hidden');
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
      if (note) note.innerHTML = `Selected: <strong>${esc(window.OWLORA_BOARDS[norm].shortLabel)}</strong>`;
    },
    selectBoardCard(key) {
      if (getUser()) this.setBoard(key);
      else {
        this.pickFormBoard('su', key);
        this.openAuth('signup');
      }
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

      saveUser({ id: uid, name, email, age, state_board: boardKey, board: boardCfg.name });
      this.closeAuth();
      renderUI();
      this.openFeature('notes');
      showToast(`Welcome ${name}! ${boardCfg.shortLabel} unlocked.`);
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
      this.openFeature('notes');
      showToast(`Signed in! ${boardCfg.shortLabel} loaded.`);
    },
    async signOut() {
      const client = await initSupabase();
      if (client) { try { await client.auth.signOut(); } catch (e) {} }
      saveUser(null);
      this.closeWorkspace();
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
      activeDiagramIdx = 0;
      renderUI();
      showToast(`Switched to ${cfg.shortLabel}`);
    },
    toggleBoard() {
      this.setBoard(getActiveBoardKey() === 'rajasthan' ? 'maharashtra' : 'rajasthan');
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
      renderWorkspaceBody();
      this.scrollToSection('workspace-anchor');
    },
    closeWorkspace() {
      activeTool = null;
      const p = document.getElementById('workspace-panel');
      if (p) p.classList.add('hidden');
    },
    setDiagram(idx) { activeDiagramIdx = idx; renderWorkspaceBody(); },
    rotateDiagram(rx, ry, z) {
      if (rx !== null) diagramRotX = Number(rx);
      if (ry !== null) diagramRotY = Number(ry);
      if (z !== null) diagramZoom = Number(z);
      const box = document.getElementById('d3d-box');
      if (box) box.style.transform = `rotateX(${diagramRotX}deg) rotateY(${diagramRotY}deg) scale(${diagramZoom})`;
    },
    setAudioRate(r) { audioRate = r; renderWorkspaceBody(); },
    playAudio(idx) {
      const a = getBoard().audio[idx];
      if (!a || !('speechSynthesis' in window)) {
        showToast('Audio speech synthesis is not supported in this browser.');
        return;
      }
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(a.script);
      utt.rate = audioRate;
      window.speechSynthesis.speak(utt);
      showToast(`Playing: ${a.title}`);
    },
    stopAudio() { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); },
    pickMcq(qi, oi) {
      quizAnswers[getActiveBoardKey() + '_' + qi] = oi;
      renderWorkspaceBody();
    },
    setPreset(mins) {
      timerMins = mins;
      timerSecs = mins * 60;
      renderWorkspaceBody();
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
      renderWorkspaceBody();
    },
    async sendAi() {
      const inp = document.getElementById('ai-chat-input');
      const log = document.getElementById('ai-chat-log');
      if (!inp || !inp.value.trim()) return;
      const q = inp.value.trim();
      inp.value = '';
      chatHistory.push({ role: 'user', text: q });
      chatHistory.push({ role: 'ai', text: 'Thinking...' });
      renderWorkspaceBody();
      const b = getBoard();
      const aiIdx = chatHistory.length - 1;

      try {
        const res = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: [{ role: 'user', content: q }],
            subject: b.shortLabel,
            chapter: b.notes[0].chapter,
            language: b.key === 'rajasthan' ? 'hindi' : 'english'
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
        const hit = b.notes.find(n => (n.chapter + ' ' + n.summary).toLowerCase().includes(q.toLowerCase().split(' ')[0])) || b.notes[0];
        chatHistory[aiIdx].text = `📚 ${b.shortLabel} Guidance (${hit.chapter}):\n\n${hit.summary}`;
        renderWorkspaceBody();
      }
      const finalLog = document.getElementById('ai-chat-log');
      if (finalLog) finalLog.scrollTop = finalLog.scrollHeight;
    },
    toggleFaq(btn) {
      btn.parentElement.classList.toggle('open');
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderUI();
    initSupabase();
  });
})();
