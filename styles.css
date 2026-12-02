:root {
  --bg: #F4F4F0;
  --surface: #FFFFFF;
  --surface-muted: #F3F3F3;
  --ink: #191A23;
  --muted: #555963;
  --lime: #B9FF66;
  --lime-hover: #A3EE50;
  --shadow: 0 4px 0 #191A23;
  --shadow-sm: 0 2px 0 #191A23;
  --radius: 16px;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { font-size: 16px; scroll-behavior: smooth; }
body {
  background: var(--bg);
  color: var(--ink);
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  line-height: 1.5;
  overflow-x: hidden;
}
.devanagari { font-family: 'Noto Sans Devanagari', 'Plus Jakarta Sans', sans-serif; }
img, svg { max-width: 100%; height: auto; }
a { color: inherit; text-decoration: none; }
.hidden { display: none !important; }
.muted { color: var(--muted); }
.small { font-size: 0.86rem; }
.center { text-align: center; justify-content: center; }

.container {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 20px;
}

/* NAVBAR */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(244, 244, 240, 0.96);
  backdrop-filter: blur(8px);
  border-bottom: 2px solid var(--ink);
}
.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 64px;
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  font-size: 1.25rem;
  flex-shrink: 0;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 18px;
  font-weight: 700;
  font-size: 0.94rem;
}
.nav-links a:hover { text-decoration: underline; text-underline-offset: 4px; }
.nav-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.visitor-actions, .user-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.user-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px 4px 4px;
  border-radius: 999px;
  border: 1.5px solid var(--ink);
  background: var(--ink);
  color: #fff;
  font-weight: 700;
  font-size: 0.8rem;
  cursor: pointer;
}
.avatar-dot {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--lime);
  color: var(--ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 0.75rem;
}
.user-chip-name { max-width: 110px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.menu-toggle {
  display: none;
  padding: 6px 10px;
  border: 1.5px solid var(--ink);
  border-radius: 8px;
  background: #fff;
  font-size: 1.05rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
}
.mobile-drawer {
  display: flex;
  flex-direction: column;
  padding: 12px 20px 16px;
  background: #fff;
  border-top: 1.5px solid var(--ink);
  gap: 10px;
  font-weight: 700;
}
.mobile-drawer a { padding: 6px 0; border-bottom: 1px solid #ececec; }

/* BUTTONS & BADGES */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px 20px;
  border-radius: 12px;
  border: 2px solid var(--ink);
  font-family: inherit;
  font-weight: 800;
  font-size: 0.94rem;
  cursor: pointer;
  box-shadow: var(--shadow);
  transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.12s ease;
  text-align: center;
}
.btn:hover { transform: translateY(-2px); }
.btn:active { transform: translateY(2px); box-shadow: 0 1px 0 var(--ink); }
.btn-xs { padding: 7px 12px; font-size: 0.8rem; border-radius: 9px; box-shadow: var(--shadow-sm); }
.btn-lime { background: var(--lime); color: var(--ink); }
.btn-lime:hover { background: var(--lime-hover); }
.btn-black { background: var(--ink); color: #fff; }
.btn-outline { background: #fff; color: var(--ink); }
.btn.full { width: 100%; }

.pill-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1.5px solid var(--ink);
  background: #fff;
  font-size: 0.74rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}
.pill-badge.lime { background: var(--lime); }
.pill-badge.dark { background: var(--ink); color: #fff; }
.hl { background: var(--lime); padding: 0 8px; border-radius: 8px; display: inline-block; }

/* HERO */
.hero { padding: 38px 0 22px; }
.hero-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.95fr;
  gap: 28px;
  align-items: center;
}
.hero-copy { display: flex; flex-direction: column; gap: 14px; align-items: flex-start; min-width: 0; }
.hero-copy h1 { font-size: clamp(1.75rem, 3.6vw, 2.85rem); line-height: 1.15; letter-spacing: -0.025em; }
.hero-cta-row { display: flex; flex-wrap: wrap; gap: 12px; width: 100%; margin-top: 4px; }

.hero-card {
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 20px;
  min-width: 0;
}
.hero-art-svg { width: 100%; height: auto; display: block; }

/* SECTIONS & CARDS */
.section-tight { padding: 22px 20px; }
.section-block { padding: 34px 20px; }
.section-head { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; margin-bottom: 22px; }
.section-tag {
  background: var(--lime);
  border: 2px solid var(--ink);
  box-shadow: var(--shadow-sm);
  padding: 4px 14px;
  border-radius: 10px;
  font-size: 1.25rem;
  font-weight: 800;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}
.feature-card {
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  cursor: pointer;
  min-width: 0;
  transition: transform 0.14s ease, background 0.14s ease;
}
.feature-card:hover { transform: translateY(-3px); }
.feature-card.accent { background: #F4FBF0; }
.feature-card.dark { background: var(--ink); color: #fff; }
.feature-card.dark .muted { color: #CBD0DB; }
.feature-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
.lock-tag {
  font-size: 0.72rem;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 999px;
  background: #FFF3C4;
  color: var(--ink);
  border: 1px solid var(--ink);
}
.open-tag {
  font-size: 0.72rem;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--lime);
  color: var(--ink);
  border: 1px solid var(--ink);
}

.steps-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
.card { background: #fff; border: 2px solid var(--ink); border-radius: var(--radius); box-shadow: var(--shadow); padding: 22px; min-width: 0; }
.step-card { display: flex; flex-direction: column; gap: 10px; }
.step-top { display: flex; justify-content: space-between; align-items: center; }
.step-num { font-size: 2rem; font-weight: 800; line-height: 1; }

/* DEDICATED CLEAN FEATURE SCREEN (NO 9-PILL CLUTTER) */
.workspace-card {
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 24px;
}
.workspace-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 14px;
  padding-bottom: 16px;
  margin-bottom: 20px;
  border-bottom: 1.5px solid #e2e4e9;
}
.workspace-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}
.workspace-controls { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.med-toggle {
  display: inline-flex;
  border: 1.5px solid var(--ink);
  border-radius: 9px;
  overflow: hidden;
  background: #fff;
}
.med-btn {
  padding: 6px 12px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 800;
  cursor: pointer;
  color: var(--ink);
}
.med-btn.active { background: var(--ink); color: #fff; }

.ws-tab {
  padding: 7px 14px;
  border-radius: 999px;
  border: 1.5px solid var(--ink);
  background: var(--surface-muted);
  font-weight: 700;
  font-size: 0.82rem;
  cursor: pointer;
}
.ws-tab.active { background: var(--lime); }

.step-nav-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}

.sub-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
.sub-card {
  background: var(--surface-muted);
  border: 1.5px solid var(--ink);
  border-radius: 12px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  box-shadow: 2px 2px 0 var(--ink);
}
.sub-card.clickable { background: #fff; cursor: pointer; transition: transform 0.12s ease, background 0.12s ease; }
.sub-card.clickable:hover { transform: translateY(-2px); background: #F4FBF0; }
.sub-card-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; flex-wrap: wrap; }

.mode-switch {
  display: inline-flex;
  border: 2px solid var(--ink);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  margin-bottom: 14px;
}
.mode-btn {
  padding: 7px 16px;
  border: none;
  background: #fff;
  font-family: inherit;
  font-weight: 800;
  font-size: 0.84rem;
  cursor: pointer;
}
.mode-btn.active { background: var(--ink); color: #fff; }

.reader-box {
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: 14px;
  padding: 20px;
  box-shadow: var(--shadow-sm);
}
.part-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 10px;
  margin-bottom: 18px;
}
.part-card {
  padding: 12px 14px;
  border-radius: 12px;
  border: 2px solid var(--ink);
  background: #fff;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 3px;
  transition: background 0.12s ease, transform 0.12s ease;
}
.part-card:hover { background: #F4FBF0; transform: translateY(-1px); }
.part-card.active { background: var(--lime); box-shadow: var(--shadow-sm); }
.part-card small { font-size: 0.74rem; color: var(--muted); font-weight: 700; }
.reader-banner {
  background: linear-gradient(110deg, #5C3419 0%, #8F5428 100%);
  color: #fff;
  border: 2px solid var(--ink);
  border-radius: 12px;
  padding: 18px 20px;
  margin-bottom: 18px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  flex-wrap: wrap;
}
.reader-banner h3 { color: #fff; font-size: 1.45rem; margin-top: 4px; }
.reader-marks-pill {
  background: #fff;
  color: var(--ink);
  border: 1.5px solid var(--ink);
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 0.78rem;
  font-weight: 800;
  white-space: nowrap;
}
.reader-sec { margin-bottom: 16px; }
.reader-sec-h {
  color: #15803D;
  font-size: 1.05rem;
  font-weight: 800;
  margin-bottom: 6px;
}
.reader-sec p { font-size: 0.96rem; line-height: 1.65; color: var(--ink); margin-bottom: 6px; }
.reader-bullets { margin: 6px 0 0 20px; display: grid; gap: 6px; font-size: 0.95rem; line-height: 1.6; }
.reader-table-wrap {
  overflow-x: auto;
  margin: 12px 0;
  border: 1.5px solid var(--ink);
  border-radius: 10px;
  background: #fff;
}
.reader-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.92rem;
  text-align: left;
}
.reader-table th {
  background: #E2E8F0;
  color: var(--ink);
  font-weight: 800;
  padding: 10px 12px;
  border-bottom: 1.5px solid var(--ink);
}
.reader-table td {
  padding: 9px 12px;
  border-top: 1px solid #DCE1E8;
  vertical-align: top;
}
.reader-callout {
  margin-top: 16px;
  background: #FEF3C7;
  border: 1.5px solid var(--ink);
  border-left: 5px solid #D97706;
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 0.92rem;
  line-height: 1.55;
}
.reader-callout.green {
  background: #ECFDF5;
  border-left-color: #16A34A;
}
.reader-summary {
  background: #F4FBF0;
  border: 1.5px solid var(--ink);
  border-radius: 10px;
  padding: 16px;
  margin-top: 12px;
  font-size: 0.96rem;
}
.reader-slot-note {
  margin-top: 12px;
  padding: 10px 12px;
  border: 1.5px dashed var(--ink);
  border-radius: 10px;
  background: var(--surface-muted);
  font-size: 0.84rem;
  color: var(--muted);
}
.reader-footer {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 16px;
}

.diagram-stage {
  background: #f6f8fb;
  color: var(--ink);
  border-radius: 14px;
  border: 2px solid var(--ink);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}
.diag-iframe {
  width: 100%;
  height: 560px;
  border: 0;
  display: block;
  background: #f6f8fb;
}
.diag-toolbar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 18px;
}
.diag-search-wrap {
  display: flex;
  gap: 8px;
  align-items: center;
}
.diag-chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.diag-chip {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1.5px solid var(--ink);
  background: #fff;
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 800;
  cursor: pointer;
}
.diag-chip.active {
  background: var(--lime);
  box-shadow: var(--shadow-sm);
}
.diag-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}
.diag-card {
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: 14px;
  padding: 14px;
  box-shadow: 3px 3px 0 var(--ink);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
  transition: transform 0.12s ease, background 0.12s ease;
}
.diag-card:hover {
  transform: translateY(-2px);
  background: #F4FBF0;
}
.diag-thumb {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 10px;
  border: 1.5px solid var(--ink);
  background: #f6f8fb;
  display: block;
}
.diag-meta-box {
  margin-top: 14px;
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: 14px;
  padding: 16px;
  box-shadow: var(--shadow-sm);
}

.mindmap-tree { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
.mindmap-node { background: #FFFEEA; border: 1.5px solid var(--ink); border-radius: 12px; padding: 16px; box-shadow: 2px 2px 0 var(--ink); }
.mm-center {
  margin: 8px 0;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--lime);
  border: 1.5px solid var(--ink);
  font-size: 0.84rem;
  font-weight: 800;
  text-align: center;
}
.mindmap-node ul { margin: 8px 0 0 18px; font-size: 0.88rem; color: var(--muted); }

.audio-hero {
  background: var(--ink);
  color: #fff;
  border: 2px solid var(--ink);
  border-radius: 14px;
  padding: 18px;
  margin-bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.chat-box { border: 1.5px solid var(--ink); border-radius: 12px; overflow: hidden; background: var(--surface-muted); }
.chat-log { max-height: 320px; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 10px; }
.chat-msg { padding: 10px 14px; border-radius: 10px; border: 1.5px solid var(--ink); font-size: 0.92rem; max-width: 90%; white-space: pre-wrap; }
.chat-msg.user { background: var(--lime); align-self: flex-end; }
.chat-msg.ai { background: #fff; align-self: flex-start; }
.chat-input-row { display: flex; gap: 8px; padding: 10px; background: #fff; border-top: 1.5px solid var(--ink); }

.big-timer { font-size: 3.4rem; font-weight: 800; font-variant-numeric: tabular-nums; margin: 12px 0; }
.preset-row { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; margin-bottom: 14px; }

/* FAQ & FOOTER */
.faq-list { display: grid; gap: 12px; }
.faq-item { background: #fff; border: 2px solid var(--ink); border-radius: 14px; box-shadow: var(--shadow-sm); overflow: hidden; }
.faq-item.open { background: #F4FBF0; }
.faq-q {
  width: 100%; background: none; border: none; padding: 16px 20px; text-align: left;
  font-family: inherit; font-weight: 800; font-size: 1rem; display: flex; justify-content: space-between; align-items: center; gap: 10px; cursor: pointer;
}
.faq-a { display: none; padding: 0 20px 16px; color: var(--muted); font-size: 0.94rem; }
.faq-item.open .faq-a { display: block; }

.footer { background: var(--ink); color: #fff; padding: 36px 0; margin-top: 40px; }
.footer-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px; }
.footer-note { color: #B4B8C8; font-size: 0.9rem; margin-top: 6px; }
.footer-links { display: flex; gap: 18px; flex-wrap: wrap; font-weight: 700; color: var(--lime); }

/* MODALS & AUTH */
.modal-backdrop {
  position: fixed; inset: 0; background: rgba(25, 26, 35, 0.72);
  display: flex; align-items: center; justify-content: center; padding: 14px; z-index: 300;
}
.modal-card {
  position: relative; width: 100%; max-width: 470px; max-height: 92vh; overflow-y: auto;
  background: #fff; border: 2px solid var(--ink); border-radius: 18px; box-shadow: 0 8px 0 var(--ink);
  padding: 26px 22px;
}
.modal-close {
  position: absolute; top: 10px; right: 14px; background: none; border: none;
  font-size: 1.7rem; font-weight: 800; cursor: pointer; color: var(--muted);
}
.modal-head { text-align: center; margin-bottom: 16px; }
.brand-circle {
  width: 48px; height: 48px; border-radius: 50%; background: var(--lime); border: 2px solid var(--ink);
  display: inline-flex; align-items: center; justify-content: center; font-size: 1.4rem; margin-bottom: 8px;
}
.auth-tabs {
  display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding: 4px;
  background: var(--surface-muted); border: 1.5px solid var(--ink); border-radius: 10px; margin-bottom: 16px;
}
.auth-tab {
  padding: 8px; border: none; border-radius: 8px; background: transparent;
  font-family: inherit; font-weight: 800; cursor: pointer;
}
.auth-tab.active { background: var(--ink); color: #fff; }
.auth-form { display: flex; flex-direction: column; gap: 12px; }
.field { display: flex; flex-direction: column; gap: 5px; font-size: 0.78rem; font-weight: 800; text-transform: uppercase; }
.field-row { display: grid; grid-template-columns: 1fr 96px; gap: 10px; }
.input-box {
  width: 100%; padding: 10px 12px; border: 1.5px solid var(--ink); border-radius: 10px;
  font-family: inherit; font-size: 0.94rem; background: #fff; color: var(--ink);
}
.board-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.board-btn {
  padding: 10px; border: 1.5px solid var(--ink); border-radius: 10px; background: #fff;
  text-align: left; cursor: pointer; display: flex; flex-direction: column; gap: 2px; font-family: inherit;
}
.board-btn small { font-size: 0.72rem; color: var(--muted); font-weight: 600; text-transform: none; }
.board-btn.active { background: var(--lime); border-width: 2px; box-shadow: var(--shadow-sm); }
.course-note {
  background: var(--surface-muted); border: 1.5px solid var(--ink); border-radius: 10px;
  padding: 9px 12px; font-size: 0.82rem; color: var(--muted);
}

.toast {
  position: fixed; bottom: 18px; left: 50%; transform: translateX(-50%);
  background: var(--ink); color: #fff; border: 2px solid var(--lime); border-radius: 999px;
  padding: 10px 18px; font-weight: 700; font-size: 0.86rem; z-index: 400; max-width: 92vw; text-align: center;
}

/* TABLET (<= 1024px) */
@media (max-width: 1024px) {
  .hero-grid { grid-template-columns: 1fr; }
  .features-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .steps-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .nav-links { display: none; }
  .menu-toggle { display: inline-flex; }
}

/* MOBILE (<= 640px) */
@media (max-width: 640px) {
  .container { padding: 0 14px; }
  .section-tight, .section-block { padding-left: 14px; padding-right: 14px; }
  .brand-name { font-size: 1.05rem; }
  .nav-actions { gap: 6px; }
  .btn-xs { padding: 6px 10px; font-size: 0.76rem; }
  .user-chip { padding: 3px; }
  .user-chip-name { display: none; }
  .hero { padding: 24px 0 16px; }
  .hero-cta-row { flex-direction: column; }
  .hero-cta-row .btn { width: 100%; }
  .features-grid, .steps-grid { grid-template-columns: 1fr; }
  .field-row, .board-grid { grid-template-columns: 1fr; }
  .chat-input-row { flex-direction: column; }
  .workspace-card { padding: 16px 14px; }
  .big-timer { font-size: 2.6rem; }
  .diag-iframe { height: 420px; }
  .diag-grid { grid-template-columns: 1fr; }
}
