// DOM HUD controller: telemetry bar, live named forensic Evidence Bar,
// Split-Panel Master Conservator Certificate, and 12-Case Wing Drawer.

import { PLAY_MODES, WINGS } from './config.js';
import { getWingMeta, TABLEAUX } from './tableaux.js';

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function createUI(handlers) {
  const el = {
    wingLabel: document.getElementById('wing-label'),
    caseTitleLabel: document.getElementById('case-title-label'),
    btnCases: document.getElementById('btn-cases'),
    modeButtons: [...document.querySelectorAll('#mode-tabs .mode-btn')],
    foundCount: document.getElementById('found-count'),
    remainCount: document.getElementById('remain-count'),
    timerReadout: document.getElementById('timer-readout'),
    streakPill: document.getElementById('streak-pill'),
    scoreReadout: document.getElementById('score-readout'),
    fuseFill: document.getElementById('fuse-fill'),
    btnLoupe: document.getElementById('btn-loupe'),
    btnRaking: document.getElementById('btn-raking'),
    rakingCount: document.getElementById('raking-count'),
    btnHint: document.getElementById('btn-hint'),
    hintCount: document.getElementById('hint-count'),
    btnPause: document.getElementById('btn-pause'),
    pauseIcon: document.getElementById('pause-icon'),
    btnAudio: document.getElementById('btn-audio'),
    audioIcon: document.getElementById('audio-icon'),
    clueText: document.getElementById('clue-text'),
    evidenceChips: document.getElementById('evidence-chips'),
    certificatePanel: document.getElementById('certificate-panel'),
    certStars: document.getElementById('cert-stars'),
    certBadge: document.getElementById('cert-badge'),
    certTitle: document.getElementById('cert-title'),
    certScore: document.getElementById('cert-score'),
    certAccuracy: document.getElementById('cert-accuracy'),
    certTime: document.getElementById('cert-time'),
    certStreak: document.getElementById('cert-streak'),
    certNotesList: document.getElementById('cert-notes-list'),
    btnNextCase: document.getElementById('btn-next-case'),
    btnReplayCase: document.getElementById('btn-replay-case'),
    btnCertCases: document.getElementById('btn-cert-cases'),
    pauseOverlay: document.getElementById('pause-overlay'),
    btnResume: document.getElementById('btn-resume'),
    caseDrawer: document.getElementById('case-drawer'),
    drawerWings: document.getElementById('drawer-wings'),
    btnCloseDrawer: document.getElementById('btn-close-drawer'),
    srStatus: document.getElementById('sr-status'),
  };

  el.btnCases.addEventListener('click', handlers.onToggleDrawer);
  el.btnCertCases.addEventListener('click', handlers.onToggleDrawer);
  el.btnCloseDrawer.addEventListener('click', handlers.onCloseDrawer);
  el.btnLoupe.addEventListener('click', handlers.onToggleLoupe);
  el.btnRaking.addEventListener('click', handlers.onRaking);
  el.btnHint.addEventListener('click', handlers.onHint);
  el.btnPause.addEventListener('click', handlers.onTogglePause);
  el.btnResume.addEventListener('click', handlers.onTogglePause);
  el.btnAudio.addEventListener('click', handlers.onToggleAudio);
  el.btnNextCase.addEventListener('click', handlers.onNextCase);
  el.btnReplayCase.addEventListener('click', handlers.onReplayCase);

  for (const btn of el.modeButtons) {
    btn.addEventListener('click', () => handlers.onSelectMode(btn.dataset.mode));
  }

  el.caseDrawer.addEventListener('click', (ev) => {
    if (ev.target === el.caseDrawer) handlers.onCloseDrawer();
  });

  function renderDrawer(state) {
    el.drawerWings.innerHTML = '';
    for (const wing of WINGS) {
      const group = document.createElement('div');
      group.className = 'wing-group';
      const title = document.createElement('div');
      title.className = 'wing-group-title';
      title.textContent = `${wing.name} · ${wing.diffTarget} Forgeries Each`;
      group.appendChild(title);

      const grid = document.createElement('div');
      grid.className = 'wing-cases-grid';
      const cases = TABLEAUX.filter((t) => t.wing === wing.id);
      for (const item of cases) {
        const idx = TABLEAUX.indexOf(item);
        const rec = state.archive.solved[item.id];
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `drawer-case-card${idx === state.caseIndex ? ' is-current' : ''}`;
        const stars = rec ? '★'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars) : '☆☆☆';
        card.innerHTML = `
          <div class="dc-top"><span>CASE ${item.id}/12</span><span>${stars}</span></div>
          <div class="dc-title">${item.title}</div>
          <div class="dc-meta">${item.diffs.length} Diffs · ${rec ? `Best ${rec.bestScore}` : 'Unverified'}</div>
        `;
        card.addEventListener('click', () => handlers.onSelectCase(idx));
        grid.appendChild(card);
      }
      group.appendChild(grid);
      el.drawerWings.appendChild(group);
    }
  }

  function renderCertificate(tableau, state) {
    if (state.status === 'playing') {
      el.certificatePanel.classList.add('hidden');
      return;
    }
    el.certificatePanel.classList.remove('hidden');
    const solved = state.status === 'solved';
    const starsCount = solved ? state.stars : 0;
    const acc = state.clicks > 0 ? Math.round((state.hits / state.clicks) * 100) : 100;

    el.certStars.textContent = solved ? `${'★ '.repeat(starsCount)}${'☆ '.repeat(3 - starsCount)}`.trim() : '✕ ARCHIVE EXPIRED';
    el.certBadge.textContent = solved
      ? `AUTHENTICATED · ${starsCount}-STAR CONSERVATOR`
      : 'EXHIBITION TIME EXPIRED · FORGERY UNRESOLVED';
    el.certTitle.textContent = tableau.title;
    el.certScore.textContent = state.score.toLocaleString('en-US');
    el.certAccuracy.textContent = `${acc}%`;
    el.certTime.textContent = PLAY_MODES[state.mode].timed ? formatTime(state.timeLeft) : 'ZEN';
    el.certStreak.textContent = `×${state.maxStreak}`;

    el.certNotesList.innerHTML = '';
    tableau.diffs.forEach((diff, idx) => {
      const li = document.createElement('li');
      const wasFound = state.foundIds.includes(diff.id);
      if (!wasFound) li.className = 'is-missed';
      li.innerHTML = `<span class="cert-note-num">#${idx + 1}</span><span><strong>${diff.label}</strong>: ${diff.note}</span>`;
      el.certNotesList.appendChild(li);
    });
  }

  function renderEvidenceBar(tableau, state) {
    const count = tableau.diffs.length;
    const colsClass = count >= 14 ? 'cols-7' : count >= 12 ? 'cols-6' : 'cols-5';
    el.evidenceChips.className = `evidence-grid ${colsClass}`;
    el.evidenceChips.innerHTML = '';

    for (let i = 0; i < count; i += 1) {
      const diff = tableau.diffs[i];
      const chip = document.createElement('div');
      const foundPos = state.foundIds.indexOf(diff.id);
      const isFound = foundPos >= 0;
      const isHinted = !isFound && state.activeHintId === diff.id;

      chip.className = `evidence-chip${isFound ? ' is-found' : isHinted ? ' is-hinted' : ''}`;
      const numSpan = document.createElement('span');
      numSpan.className = 'chip-num';
      numSpan.textContent = `#${i + 1}`;
      const labelSpan = document.createElement('span');
      labelSpan.textContent = isFound ? diff.label : isHinted ? 'Clue Lit' : '· ?';
      chip.appendChild(numSpan);
      chip.appendChild(labelSpan);
      el.evidenceChips.appendChild(chip);
    }
  }

  let lastSignature = '';

  return {
    announce(msg) {
      el.srStatus.textContent = msg;
    },
    sync(tableau, state, isMuted) {
      const wing = getWingMeta(tableau.wing);
      el.wingLabel.textContent = wing.name;
      el.caseTitleLabel.textContent = `${tableau.id}/12 ${tableau.title}`;

      for (const btn of el.modeButtons) {
        btn.classList.toggle('is-active', btn.dataset.mode === state.mode);
      }

      const found = state.foundIds.length;
      const total = tableau.diffs.length;
      const remain = total - found;
      el.foundCount.textContent = `${found}/${total} FOUND`;
      el.remainCount.textContent = `${remain} REMAIN`;

      const timed = PLAY_MODES[state.mode].timed;
      el.timerReadout.textContent = timed ? formatTime(state.timeLeft) : 'ZEN';
      el.timerReadout.classList.toggle('is-low', timed && state.timeLeft <= 25);
      el.fuseFill.style.width = timed ? `${Math.max(0, (state.timeLeft / state.timeTotal) * 100)}%` : '100%';

      el.streakPill.textContent = `×${state.streak}`;
      el.scoreReadout.textContent = `${state.score.toLocaleString('en-US')} PTS`;

      el.btnLoupe.classList.toggle('is-active', state.loupeEnabled);
      el.rakingCount.textContent = String(state.rakingCharges);
      el.btnRaking.disabled = state.rakingCharges <= 0 || state.status !== 'playing';
      el.hintCount.textContent = String(state.hintCharges);
      el.btnHint.disabled = state.hintCharges <= 0 || state.status !== 'playing';
      el.pauseIcon.textContent = state.paused ? '▶' : '❚❚';
      el.btnAudio.classList.toggle('is-active', !isMuted);
      el.audioIcon.textContent = isMuted ? '✕' : '♪';

      el.clueText.textContent = state.clueMessage;
      el.pauseOverlay.classList.toggle('hidden', !state.paused || state.status !== 'playing');
      el.caseDrawer.classList.toggle('hidden', !state.drawerOpen);

      const sig = `${tableau.id}|${state.status}|${state.foundIds.join(',')}|${state.activeHintId}|${state.drawerOpen}|${state.score}|${state.streak}`;
      if (sig !== lastSignature) {
        lastSignature = sig;
        renderEvidenceBar(tableau, state);
        renderCertificate(tableau, state);
        if (state.drawerOpen) renderDrawer(state);
      }
    },
  };
}
