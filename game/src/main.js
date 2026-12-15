// Entry boot & game loop: binds mouse/keyboard controls, ?shot staging, and verification hooks.

import { PLATE_H, PLATE_W, PLAY_MODES } from './config.js';
import { createAudio } from './audio.js';
import { createGameState, dailyCaseIndex } from './state.js';
import { TABLEAUX, verifyAllTableaux } from './tableaux.js';
import { createUI } from './ui.js';
import { createViewport } from './viewport.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shotParam = params.get('shot');
const caseParam = Number.parseInt(params.get('case') ?? '', 10);
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);

const canvasOrig = document.getElementById('canvas-orig');
const canvasForg = document.getElementById('canvas-forg');

const engine = createGameState();
const audio = createAudio();
const viewport = createViewport(canvasOrig, canvasForg);

function syncNow() {
  const tableau = engine.currentTableau();
  ui.sync(tableau, engine.state, audio.isMuted());
  viewport.draw(tableau, engine.state);
}

const ui = createUI({
  onToggleDrawer() {
    engine.state.drawerOpen = !engine.state.drawerOpen;
    syncNow();
  },
  onCloseDrawer() {
    engine.state.drawerOpen = false;
    syncNow();
  },
  onSelectCase(idx) {
    engine.loadCase(idx, 'campaign');
    syncNow();
  },
  onSelectMode(modeId) {
    if (!PLAY_MODES[modeId]) return;
    const nextIdx = modeId === 'daily'
      ? dailyCaseIndex(Number.isInteger(seedParam) ? seedParam : undefined)
      : engine.state.caseIndex;
    engine.loadCase(nextIdx, modeId);
    syncNow();
  },
  onToggleLoupe() {
    engine.state.loupeEnabled = !engine.state.loupeEnabled;
    audio.playLoupe();
    syncNow();
  },
  onRaking() {
    if (engine.triggerRakingLight()) {
      audio.playRaking();
      syncNow();
    }
  },
  onHint() {
    if (engine.triggerHint()) {
      audio.playHint();
      syncNow();
    }
  },
  onTogglePause() {
    if (engine.state.status !== 'playing') return;
    engine.state.paused = !engine.state.paused;
    syncNow();
  },
  onToggleAudio() {
    audio.toggleMute();
    syncNow();
  },
  onNextCase() {
    const next = (engine.state.caseIndex + 1) % TABLEAUX.length;
    engine.loadCase(next, engine.state.mode === 'daily' ? 'campaign' : engine.state.mode);
    syncNow();
  },
  onReplayCase() {
    engine.loadCase(engine.state.caseIndex, engine.state.mode);
    syncNow();
  },
});

function canvasNormalizedPos(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    nx: Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width))),
    ny: Math.max(0, Math.min(1, (clientY - rect.top) / Math.max(1, rect.height))),
  };
}

function handleInspect(nx, ny, side) {
  const res = engine.inspectPoint(nx, ny, side);
  if (res.type === 'hit') {
    audio.playFind(engine.state.streak);
    ui.announce(`Found ${res.diff.label}. ${engine.currentTableau().diffs.length - engine.state.foundIds.length} remain.`);
  } else if (res.type === 'solved') {
    audio.playSolved();
    ui.announce(`Case solved! ${engine.currentTableau().title} authenticated.`);
  } else if (res.type === 'miss' || res.type === 'expired') {
    audio.playMiss();
    ui.announce(res.type === 'expired' ? 'Time expired.' : 'No difference there. Minus 5 seconds.');
  }
  syncNow();
}

function bindPlate(canvas, side) {
  canvas.addEventListener('pointermove', (ev) => {
    const { nx, ny } = canvasNormalizedPos(canvas, ev.clientX, ev.clientY);
    engine.state.cursorX = nx;
    engine.state.cursorY = ny;
    engine.state.activeSide = side;
    engine.state.cursorActive = true;
  });
  canvas.addEventListener('pointerdown', (ev) => {
    const { nx, ny } = canvasNormalizedPos(canvas, ev.clientX, ev.clientY);
    handleInspect(nx, ny, side);
  });
}

bindPlate(canvasOrig, 'orig');
bindPlate(canvasForg, 'forg');

const heldKeys = new Set();
window.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
    ev.preventDefault();
  }
  heldKeys.add(k);

  if (k === 'escape') {
    if (engine.state.drawerOpen) {
      engine.state.drawerOpen = false;
      syncNow();
    } else if (engine.state.paused) {
      engine.state.paused = false;
      syncNow();
    }
    return;
  }
  if (k === 'c') {
    engine.state.drawerOpen = !engine.state.drawerOpen;
    syncNow();
  } else if (k === 'm') {
    engine.state.loupeEnabled = !engine.state.loupeEnabled;
    audio.playLoupe();
    syncNow();
  } else if (k === 'v') {
    if (engine.triggerRakingLight()) audio.playRaking();
    syncNow();
  } else if (k === 'h') {
    if (engine.triggerHint()) audio.playHint();
    syncNow();
  } else if (k === 'p' || k === ' ') {
    if (engine.state.status === 'playing' && !engine.state.drawerOpen) {
      engine.state.paused = !engine.state.paused;
      syncNow();
    }
  } else if (k === 's') {
    audio.toggleMute();
    syncNow();
  } else if (k === 'r') {
    engine.loadCase(engine.state.caseIndex, engine.state.mode);
    syncNow();
  } else if (k === 'n') {
    const next = (engine.state.caseIndex + 1) % TABLEAUX.length;
    engine.loadCase(next, engine.state.mode === 'daily' ? 'campaign' : engine.state.mode);
    syncNow();
  } else if (k === 'enter') {
    handleInspect(engine.state.cursorX, engine.state.cursorY, engine.state.activeSide);
  }
});

window.addEventListener('keyup', (ev) => {
  heldKeys.delete(ev.key.toLowerCase());
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && engine.state.status === 'playing' && !shotParam) {
    engine.state.paused = true;
    syncNow();
  }
});

function updateKeyboardCursor(dt) {
  let dx = 0;
  let dy = 0;
  if (heldKeys.has('arrowleft')) dx -= 1;
  if (heldKeys.has('arrowright')) dx += 1;
  if (heldKeys.has('arrowup')) dy -= 1;
  if (heldKeys.has('arrowdown')) dy += 1;
  if (dx !== 0 || dy !== 0) {
    const speed = heldKeys.has('shift') ? 0.14 : 0.36;
    engine.state.cursorActive = true;
    engine.state.cursorX = Math.max(0.03, Math.min(0.97, engine.state.cursorX + dx * speed * dt));
    engine.state.cursorY = Math.max(0.03, Math.min(0.97, engine.state.cursorY + dy * speed * dt));
  }
}

// Expose deterministic inspection & pixel-diff audit handle for automated verification.
window.__restorersGlass = {
  PLATE_W,
  PLATE_H,
  TABLEAUX,
  verifyAllTableaux,
  getState: () => engine.state,
  loadCase: (idx, mode) => {
    engine.loadCase(idx, mode);
    syncNow();
  },
  inspectPoint: (nx, ny, side = 'forg') => handleInspect(nx, ny, side),
  getPlateBuffers: (idx) => viewport.getPlateBuffers(TABLEAUX[idx]),
};

if (shotParam) {
  stageShot(shotParam, engine);
  let frames = 0;
  function renderShotFrame() {
    syncNow();
    frames += 1;
    if (frames < 2) requestAnimationFrame(renderShotFrame);
    else window.__shotReady = true;
  }
  requestAnimationFrame(renderShotFrame);
} else {
  const initialCase = Number.isInteger(caseParam) && caseParam >= 1 && caseParam <= TABLEAUX.length
    ? caseParam - 1
    : 0;
  engine.loadCase(initialCase, 'campaign');
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    updateKeyboardCursor(dt);
    engine.step(dt);
    syncNow();
    requestAnimationFrame(frame);
  }
  syncNow();
  requestAnimationFrame(frame);
}
