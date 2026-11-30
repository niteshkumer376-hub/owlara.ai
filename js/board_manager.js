/**
 * OWLORA MULTI-STATE BOARD MANAGER (OwloraBoard)
 * Handles Maharashtra State Board (SSC) & Rajasthan State Board (RBSE)
 * configuration, landing showcase, and board-specific study details.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'owlora_selected_board';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const BOARDS = {
    maharashtra: {
      key: 'maharashtra',
      name: 'Maharashtra State Board',
      shortLabel: 'Maharashtra Board (SSC)',
      pillCode: 'MH · SSC',
      patternBadge: 'Maharashtra State Board (Balbharati Pattern)',
      heroHtml: 'Complete study platform for Maharashtra State Board students with Balbharati <span class="highlight-lime">textbooks</span> and exam pattern.',
      heroSubDevanagari: 'महाराष्ट्र राज्य मंडळ (Balbharati) अभ्यासक्रमावर आधारित स्मार्ट अभ्यास साधन.',
      heroDesc: 'Access Balbharati chapter notes, 89 Biology Atlas & 3D diagrams, 106 mind maps, audiobooks, past board papers, and 10,000+ practice questions.',
      toolsSubtitle: 'Direct access to your Maharashtra Board (SSC) learning materials.',
      summaryLine: 'Class 10 (SSC) · Balbharati Curriculum · English, Hindi & Marathi Support',
      highlights: [
        'Full Balbharati Chapter Notes (Science 1 & 2, Maths, SST, Hindi, English)',
        '89 Biology Atlas & Interactive 3D Diagrams + 106 Visual Mind Maps',
        'Chapter Audiobooks, Board PYQs (with Marking Scheme) & 10,000+ MCQs'
      ],
      subjects: [
        'Science & Technology',
        'Social Science (SST)',
        'Mathematics',
        'Hindi (कुमारभारती)',
        'English (Kumarbharati)'
      ],
      cards: [
        {
          badge: 'NOTES',
          title: 'Chapter Notes',
          desc: 'Balbharati syllabus chapter summaries, definitions & formulas.',
          action: "window.openStudyTool('notes')"
        },
        {
          badge: '3D & BIOLOGY ATLAS',
          title: '3D Diagrams & Atlas',
          desc: '89 Biology Atlas diagrams & interactive 3D structural models.',
          action: "window.location.href='diagrams.html'"
        },
        {
          badge: 'MIND MAPS',
          title: 'Mind Maps',
          desc: '106 visual concept hierarchy diagrams for rapid revision.',
          action: "window.openStudyTool('mindmaps')"
        },
        {
          badge: 'AUDIOBOOK',
          title: 'Chapter Audiobook',
          desc: 'Audio narration with variable playback speed control.',
          action: "window.openStudyTool('audiobook')"
        },
        {
          badge: 'PYQ PAPERS',
          title: 'Previous Years Questions',
          desc: 'Maharashtra SSC board exam papers & official marking scheme.',
          action: "window.openStudyTool('pyq')"
        },
        {
          badge: 'ARENA · PRACTICE',
          title: 'Question Practice',
          desc: 'Practice authentic board questions across all subjects in Arena.',
          action: "window.switchTab('arena')"
        }
      ]
    },
    rajasthan: {
      key: 'rajasthan',
      name: 'Rajasthan State Board (RBSE)',
      shortLabel: 'Rajasthan Board (RBSE)',
      pillCode: 'RJ · RBSE',
      patternBadge: 'Rajasthan State Board · RBSE / NCERT Pattern (BSER Ajmer)',
      heroHtml: 'Complete study hub for Rajasthan State Board (RBSE) students with NCERT <span class="highlight-lime">notes</span>, Maths, Science & media.',
      heroSubDevanagari: 'राजस्थान माध्यमिक शिक्षा बोर्ड (RBSE अजमेर) के विद्यार्थियों के लिए स्मार्ट अध्ययन मंच.',
      heroDesc: 'Structured RBSE Ajmer subjects for Mathematics, Science, Social Science, Hindi & English — ready with study timer, notes slots, media, and OWLORA AI Tutor.',
      toolsSubtitle: 'Rajasthan Board (RBSE Ajmer) workspace — subject modules, notes & media slots ready.',
      summaryLine: 'RBSE (BSER Ajmer) · NCERT Pattern · Hindi & English Medium Ready',
      highlights: [
        'Mathematics (गणित), Science (विज्ञान) & Social Science (सामाजिक विज्ञान)',
        'Hindi (क्षितिज / कृतिका) & English (First Flight / Footprints) Modules',
        'RBSE Notes, Media, Question Bank & OWLORA AI Tutor Ready for Updates'
      ],
      subjects: [
        'Mathematics (गणित)',
        'Science (विज्ञान)',
        'Social Science (सामाजिक विज्ञान)',
        'Hindi (क्षितिज / कृतिका)',
        'English (First Flight / Footprints)'
      ],
      cards: [
        {
          badge: 'RBSE · MATHS',
          title: 'Mathematics (गणित)',
          desc: 'Real Numbers, Polynomials, Quadratic Equations, Trigonometry, Geometry & Statistics (RBSE NCERT).',
          action: "window.OwloraBoard.openRbseModule('Mathematics (गणित)', 'RBSE Class 10 Maths Notes, Formulas & Solutions')"
        },
        {
          badge: 'RBSE · SCIENCE',
          title: 'Science (विज्ञान)',
          desc: 'Chemical Reactions, Metals, Life Processes, Control & Coordination, Light, Electricity & Magnetic Effects.',
          action: "window.OwloraBoard.openRbseModule('Science (विज्ञान)', 'RBSE Class 10 Science Notes, Diagrams & Media')"
        },
        {
          badge: 'RBSE · SOCIAL SCIENCE',
          title: 'Social Science (सामाजिक विज्ञान)',
          desc: 'History, Contemporary India (Geography), Democratic Politics & Understanding Economic Development.',
          action: "window.OwloraBoard.openRbseModule('Social Science (सामाजिक विज्ञान)', 'RBSE History, Geography, Civics & Economics')"
        },
        {
          badge: 'RBSE · HINDI & ENGLISH',
          title: 'Hindi & English (भाषा)',
          desc: 'Kshitij, Kritika, First Flight, Footprints Without Feet, Grammar & Board Writing Skills.',
          action: "window.OwloraBoard.openRbseModule('Hindi & English', 'RBSE Prose, Poetry & Grammar Modules')"
        },
        {
          badge: 'RBSE · MEDIA & DIAGRAMS',
          title: 'RBSE Media & Visuals',
          desc: 'Dedicated media, diagrams, mind maps and audio lessons workspace ready for your RBSE uploads.',
          action: "window.OwloraBoard.openRbseModule('Media & Visuals', 'RBSE Diagrams, Videos, Audio & Revision Maps')"
        },
        {
          badge: 'RBSE · AI TEACHER',
          title: 'Ask OWLORA AI (RBSE)',
          desc: 'Get step-by-step explanations and RBSE board exam answers in Hindi or English.',
          action: "window.location.href='ai_tutor.html?board=rajasthan'"
        }
      ]
    }
  };

  const OwloraBoard = {
    BOARDS: BOARDS,

    normalizeBoard(value) {
      const s = String(value || '').trim().toLowerCase();
      if (s.includes('raj') || s.includes('rbse') || s.includes('bser') || s === 'rj') {
        return 'rajasthan';
      }
      return 'maharashtra';
    },

    getActiveBoardKey() {
      try {
        const rawUser = localStorage.getItem('owlora_current_user');
        if (rawUser) {
          const parsed = JSON.parse(rawUser);
          if (parsed && (parsed.state_board || parsed.board)) {
            return this.normalizeBoard(parsed.state_board || parsed.board);
          }
        }
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) return this.normalizeBoard(stored);
      } catch (e) {}
      return 'maharashtra';
    },

    getActiveBoardConfig() {
      return BOARDS[this.getActiveBoardKey()] || BOARDS.maharashtra;
    },

    setBoard(boardKey, options = {}) {
      const { persistUser = true, toast = false } = options;
      const key = this.normalizeBoard(boardKey);
      const cfg = BOARDS[key];
      localStorage.setItem(STORAGE_KEY, key);

      if (persistUser && window.OwloraAuth) {
        const user = window.OwloraAuth.getCurrentUser();
        if (user) {
          user.state_board = key;
          user.board = cfg.name;
          window.OwloraAuth.setCurrentUser(user);
          if (window.OwloraSupabase && typeof window.OwloraSupabase.updateUserMetadata === 'function') {
            window.OwloraSupabase.updateUserMetadata({
              state_board: key,
              board: cfg.name
            }).catch(() => {});
          }
        }
      }

      this.applyBoardUI();
      if (toast && typeof window.showOwloraToast === 'function') {
        window.showOwloraToast(`Switched to ${cfg.shortLabel}`);
      }
    },

    selectFormBoard(prefix, boardKey) {
      const key = this.normalizeBoard(boardKey);
      const hidden = document.getElementById(`auth-${prefix}-state`);
      if (hidden) hidden.value = key;

      document.querySelectorAll(`[data-board-form="${prefix}"]`).forEach(btn => {
        const active = btn.dataset.boardValue === key;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      const noteEl = document.getElementById(`auth-${prefix}-course-note`);
      if (noteEl) {
        noteEl.innerHTML = `<strong style="color: var(--text-main);">Selected Board:</strong> ${escapeHtml(BOARDS[key].shortLabel)} · ${escapeHtml(BOARDS[key].summaryLine)}`;
      }
    },

    renderNavbarPill() {
      const pill = document.getElementById('nav-board-pill');
      if (!pill) return;
      const cfg = this.getActiveBoardConfig();
      pill.textContent = cfg.pillCode;
      pill.title = `${cfg.shortLabel} — Click to switch board`;
    },

    renderBoardDashboard() {
      const cfg = this.getActiveBoardConfig();
      const user = window.OwloraAuth ? window.OwloraAuth.getCurrentUser() : null;

      // 1. Update Hero Text & Badge
      const badgeText = document.getElementById('hero-board-badge-text');
      const heroTitle = document.getElementById('hero-title');
      const heroSub = document.getElementById('hero-subtitle-devanagari');
      const heroDesc = document.getElementById('hero-description');
      const toolsSub = document.getElementById('study-tools-subtext');
      const getStartedBtn = document.getElementById('hero-get-started-btn');

      if (badgeText) badgeText.textContent = user ? cfg.patternBadge : 'Maharashtra SSC & Rajasthan RBSE · Multi-State Platform';
      if (heroTitle) heroTitle.innerHTML = user
        ? cfg.heroHtml
        : 'Complete smart study platform for <span class="highlight-lime">Maharashtra &amp; Rajasthan</span> State Board students.';
      if (heroSub) heroSub.textContent = user
        ? cfg.heroSubDevanagari
        : 'महाराष्ट्र (SSC) और राजस्थान (RBSE) बोर्ड के विद्यार्थियों के लिए संपूर्ण स्मार्ट अध्ययन पोर्टल.';
      if (heroDesc) heroDesc.textContent = user
        ? cfg.heroDesc
        : 'Explore chapter notes, 3D diagrams, mind maps, audiobooks, past board papers, question practice, and AI tutoring. Click Get Started to choose your state board.';
      if (toolsSub) toolsSub.textContent = cfg.toolsSubtitle;

      if (getStartedBtn) {
        if (user) {
          getStartedBtn.innerHTML = '✨ Ask OWLORA AI Teacher →';
          getStartedBtn.onclick = function () {
            window.location.href = cfg.key === 'rajasthan' ? 'ai_tutor.html?board=rajasthan' : 'ai_tutor.html';
          };
        } else {
          getStartedBtn.innerHTML = '🚀 Get Started (Sign Up / Sign In) →';
          getStartedBtn.onclick = function () {
            if (window.OwloraAuth) window.OwloraAuth.showAuthScreen('signup');
          };
        }
      }

      // 2. Update Study Timer subject options if dropdown exists
      const timerSelect = document.getElementById('timer-subject-select');
      if (timerSelect) {
        const currentVal = timerSelect.value;
        timerSelect.innerHTML = cfg.subjects
          .map(sub => `<option value="${escapeHtml(sub)}">${escapeHtml(sub)}</option>`)
          .join('');
        if (cfg.subjects.includes(currentVal)) {
          timerSelect.value = currentVal;
        }
      }

      // 3. Render Personalized Board Overview Banner (#board-details-banner)
      const banner = document.getElementById('board-details-banner');
      if (banner) {
        if (user) {
          const safeName = escapeHtml(user.name || 'Student');
          const safeAge = user.age ? `Age ${escapeHtml(user.age)}` : 'Age not set';
          const safeEmail = user.email ? ` · ${escapeHtml(user.email)}` : '';
          const otherKey = cfg.key === 'rajasthan' ? 'maharashtra' : 'rajasthan';
          const otherLabel = BOARDS[otherKey].shortLabel;

          banner.innerHTML = `
            <div class="board-details-card">
              <div class="board-details-top">
                <div>
                  <span class="badge badge-lime">${escapeHtml(cfg.shortLabel)}</span>
                  <h3 style="margin: 10px 0 4px 0; font-size: 1.35rem; font-weight: 800;">
                    Welcome, ${safeName} (${safeAge})${safeEmail}
                  </h3>
                  <p style="margin: 0; font-size: 0.9rem; color: var(--text-muted);">${escapeHtml(cfg.summaryLine)}</p>
                </div>
                <button type="button" class="btn btn-outline btn-sm" onclick="window.OwloraBoard.setBoard('${otherKey}', { toast: true })">
                  Switch to ${escapeHtml(otherLabel)}
                </button>
              </div>
              <ul class="board-highlights-list">
                ${cfg.highlights.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
          `;
        } else {
          // Visitor overview: show both state boards clearly before Get Started
          banner.innerHTML = `
            <div class="board-details-card visitor-board-preview">
              <div class="board-details-top">
                <div>
                  <span class="badge badge-lime">CHOOSE YOUR BOARD AFTER SIGN IN</span>
                  <h3 style="margin: 10px 0 4px 0; font-size: 1.3rem; font-weight: 800;">
                    Supported State Boards on OWLORA
                  </h3>
                  <p style="margin: 0; font-size: 0.9rem; color: var(--text-muted);">
                    Sign up or sign in with your Name, Email, Age, and State Board to unlock your personalized dashboard.
                  </p>
                </div>
                <button type="button" class="btn btn-lime btn-sm" onclick="window.OwloraAuth.showAuthScreen('signup')" style="border: 2px solid #191A23; box-shadow: 2px 2px 0 #191A23; font-weight: 800;">
                  Get Started →
                </button>
              </div>
              <div class="board-preview-split">
                <div class="board-preview-box">
                  <span class="badge badge-dark">MAHARASHTRA BOARD (SSC)</span>
                  <h4 style="margin: 10px 0 6px 0;">Balbharati Full Portal</h4>
                  <p style="margin: 0; font-size: 0.85rem; color: var(--text-muted);">Notes, 89 Biology Atlas &amp; 3D Diagrams, 106 Mind Maps, Audiobooks, PYQs &amp; 10,000+ Practice Qs.</p>
                </div>
                <div class="board-preview-box">
                  <span class="badge badge-lime">RAJASTHAN BOARD (RBSE)</span>
                  <h4 style="margin: 10px 0 6px 0;">RBSE Ajmer Hub (Upgrading)</h4>
                  <p style="margin: 0; font-size: 0.85rem; color: var(--text-muted);">Mathematics, Science, Social Science, Hindi &amp; English workspace ready for RBSE notes, media &amp; AI Teacher.</p>
                </div>
              </div>
            </div>
          `;
        }
      }

      // 4. Render Board-Specific Study Tools Grid
      const grid = document.getElementById('board-study-tools-grid');
      if (grid) {
        grid.innerHTML = cfg.cards.map(card => `
          <div class="card-pressed card-white" style="padding: 20px; cursor: pointer;" onclick="${card.action}">
            <span class="badge badge-lime">${escapeHtml(card.badge)}</span>
            <h4 style="margin: 10px 0 6px 0;">${escapeHtml(card.title)}</h4>
            <p style="font-size: 0.88rem; margin: 0;">${escapeHtml(card.desc)}</p>
          </div>
        `).join('');
      }
    },

    openRbseModule(subjectTitle, subtitle) {
      if (window.OwloraAuth && !window.OwloraAuth.getCurrentUser()) {
        window.OwloraAuth.showAuthScreen('signup');
        return;
      }
      const box = document.getElementById('rbse-module-preview');
      if (!box) return;
      box.style.display = 'block';
      box.innerHTML = `
        <div class="card-pressed card-white" style="padding: 22px; margin-bottom: 20px; background: #F4FBF0; border: 2px solid #191A23;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap;">
            <div>
              <span class="badge badge-lime">RAJASTHAN BOARD (RBSE)</span>
              <h3 style="margin: 8px 0 4px 0; font-size: 1.25rem;">${escapeHtml(subjectTitle)}</h3>
              <p style="margin: 0; font-size: 0.88rem; color: var(--text-muted);">${escapeHtml(subtitle)}</p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('rbse-module-preview').style.display='none'">Close &times;</button>
          </div>
          <div style="margin-top: 14px; padding: 14px; background: #FFFFFF; border: 1.5px solid #191A23; border-radius: 8px; font-size: 0.9rem; line-height: 1.55;">
            <strong>RBSE Content Slot Ready:</strong> Aapka <em>${escapeHtml(subjectTitle)}</em> module activate ho chuka hai. Jaise hi aap Rajasthan Board ke notes, Maths chapters, Science diagrams ya media files bhejenge, saara content seedhe yahan render hoga. Tab tak aap <strong>OWLORA AI Teacher</strong> se RBSE syllabus ke kisi bhi topic par doubt pooch sakte hain!
          </div>
          <div style="margin-top: 12px; display: flex; gap: 10px; flex-wrap: wrap;">
            <a href="ai_tutor.html?board=rajasthan" class="btn btn-black btn-sm">Ask OWLORA AI about ${escapeHtml(subjectTitle)} →</a>
            <button type="button" class="btn btn-lime btn-sm" onclick="window.scrollToTimer()">Start Study Timer</button>
          </div>
        </div>
      `;
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    },

    applyBoardUI() {
      this.renderNavbarPill();
      this.renderBoardDashboard();
    }
  };

  window.OwloraBoard = OwloraBoard;

  document.addEventListener('DOMContentLoaded', () => {
    OwloraBoard.selectFormBoard('signup', OwloraBoard.getActiveBoardKey());
    OwloraBoard.selectFormBoard('signin', OwloraBoard.getActiveBoardKey());
    OwloraBoard.applyBoardUI();
  });
})();
