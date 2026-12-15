// Deterministic game state, scoring, combo streaks, conservator tools, and archive persistence.

import {
  BLITZ_SECONDS, HINT_CHARGES, MAX_STREAK, MISS_PENALTY_SEC,
  PLAY_MODES, RAKING_CHARGES, RAKING_DURATION, STORAGE_KEY,
} from './config.js';
import { getWingMeta, TABLEAUX } from './tableaux.js';

function loadArchive() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { solved: {} };
  } catch {
    return { solved: {} };
  }
}

function saveArchive(archive) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(archive));
  } catch {
    // Private browsing or storage disabled: keep session state in memory.
  }
}

export function dailyCaseIndex(seedOverride) {
  if (Number.isInteger(seedOverride) && seedOverride >= 0) {
    return seedOverride % TABLEAUX.length;
  }
  const now = new Date();
  const key = now.getUTCFullYear() * 10000 + (now.getUTCMonth() + 1) * 100 + now.getUTCDate();
  return key % TABLEAUX.length;
}

export function createGameState() {
  const archive = loadArchive();

  const state = {
    mode: 'campaign',
    caseIndex: 0,
    paused: false,
    drawerOpen: false,
    status: 'playing', // 'playing' | 'solved' | 'expired'
    foundIds: [],
    clicks: 0,
    hits: 0,
    misses: 0,
    score: 0,
    streak: 1,
    maxStreak: 1,
    timeTotal: 180,
    timeLeft: 180,
    loupeEnabled: true,
    cursorX: 0.5,
    cursorY: 0.5,
    activeSide: 'forg', // 'orig' | 'forg'
    cursorActive: true,
    rakingCharges: RAKING_CHARGES,
    rakingTimer: 0,
    hintCharges: HINT_CHARGES,
    activeHintId: null,
    clueMessage: 'Inspect twin plates with your 2.5× Brass Loupe [M]. Click any forgery on either frame.',
    missBlots: [], // { x, y, side, age }
    popups: [], // { x, y, side, text, color, age }
    findPulses: [], // { id, age }
    shakeTimer: 0,
    elapsed: 0,
    stars: 0,
    archive,
  };

  function currentTableau() {
    return TABLEAUX[state.caseIndex];
  }

  function loadCase(index, mode = state.mode) {
    const safeIdx = ((index % TABLEAUX.length) + TABLEAUX.length) % TABLEAUX.length;
    const tableau = TABLEAUX[safeIdx];
    const wing = getWingMeta(tableau.wing);
    state.mode = PLAY_MODES[mode] ? mode : 'campaign';
    state.caseIndex = safeIdx;
    state.paused = false;
    state.drawerOpen = false;
    state.status = 'playing';
    state.foundIds = [];
    state.clicks = 0;
    state.hits = 0;
    state.misses = 0;
    state.score = 0;
    state.streak = 1;
    state.maxStreak = 1;
    state.timeTotal = state.mode === 'blitz' ? BLITZ_SECONDS : wing.timerSec;
    state.timeLeft = state.timeTotal;
    state.rakingCharges = RAKING_CHARGES;
    state.rakingTimer = 0;
    state.hintCharges = HINT_CHARGES;
    state.activeHintId = null;
    state.missBlots = [];
    state.popups = [];
    state.findPulses = [];
    state.shakeTimer = 0;
    state.stars = 0;
    state.clueMessage = `Inspect "${tableau.title}" — ${tableau.diffs.length} alterations hidden across both plates.`;
  }

  function computeStars() {
    const acc = state.clicks > 0 ? state.hits / state.clicks : 1;
    if (state.status !== 'solved') return 0;
    if (!PLAY_MODES[state.mode].timed) return acc >= 0.85 ? 3 : 2;
    const timeRatio = state.timeLeft / Math.max(1, state.timeTotal);
    if (acc >= 0.78 && timeRatio >= 0.2) return 3;
    if (acc >= 0.55 || timeRatio >= 0.1) return 2;
    return 1;
  }

  function recordCompletion() {
    state.stars = computeStars();
    const t = currentTableau();
    const timeBonus = PLAY_MODES[state.mode].timed ? Math.round(state.timeLeft * 12) : 400;
    state.score += timeBonus;
    const prev = state.archive.solved[t.id];
    if (!prev || state.score > prev.bestScore || state.stars > prev.stars) {
      state.archive.solved[t.id] = {
        bestScore: Math.max(prev?.bestScore || 0, state.score),
        stars: Math.max(prev?.stars || 0, state.stars),
      };
      saveArchive(state.archive);
    }
  }

  function inspectPoint(nx, ny, side) {
    if (state.status !== 'playing' || state.paused || state.drawerOpen) return { type: 'ignored' };
    state.cursorX = Math.max(0.03, Math.min(0.97, nx));
    state.cursorY = Math.max(0.03, Math.min(0.97, ny));
    state.activeSide = side;
    state.clicks += 1;

    const tableau = currentTableau();
    let bestMatch = null;
    let bestDist = Infinity;

    for (const diff of tableau.diffs) {
      if (state.foundIds.includes(diff.id)) continue;
      const dist = Math.hypot(nx - diff.x, ny - diff.y);
      if (dist <= diff.r * 1.12 && dist < bestDist) {
        bestDist = dist;
        bestMatch = diff;
      }
    }

    if (bestMatch) {
      state.hits += 1;
      state.foundIds.push(bestMatch.id);
      const pts = 150 * state.streak;
      state.score += pts;
      state.findPulses.push({ id: bestMatch.id, age: 0 });
      state.popups.push({
        x: bestMatch.x,
        y: bestMatch.y,
        side,
        text: `+${pts} ×${state.streak}`,
        color: '#88f7bf',
        age: 0,
      });
      state.streak = Math.min(MAX_STREAK, state.streak + 1);
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;
      if (state.activeHintId === bestMatch.id) state.activeHintId = null;
      state.clueMessage = `Authenticated #${state.foundIds.length}: ${bestMatch.note}.`;

      if (state.foundIds.length === tableau.diffs.length) {
        state.status = 'solved';
        recordCompletion();
        state.clueMessage = `All ${tableau.diffs.length} alterations verified! Master Conservator Certificate issued.`;
        return { type: 'solved', diff: bestMatch, pts };
      }
      return { type: 'hit', diff: bestMatch, pts };
    }

    state.misses += 1;
    state.streak = 1;
    const modeCfg = PLAY_MODES[state.mode];
    if (modeCfg.penalty) {
      state.timeLeft = Math.max(0, state.timeLeft - MISS_PENALTY_SEC);
    }
    state.shakeTimer = 0.28;
    state.missBlots.push({ x: nx, y: ny, side, age: 0 });
    state.popups.push({
      x: nx,
      y: ny,
      side,
      text: modeCfg.penalty ? `-${MISS_PENALTY_SEC}s` : 'MISS',
      color: '#ff8a80',
      age: 0,
    });
    state.clueMessage = modeCfg.penalty
      ? `False tap (-${MISS_PENALTY_SEC}s penalty). Compare details carefully with the 2.5× Loupe.`
      : 'No alteration detected there. Sweep the 2.5× Loupe to compare closely.';

    if (modeCfg.timed && state.timeLeft <= 0) {
      state.status = 'expired';
      state.clueMessage = 'Exhibition candle burned down! Review missed evidence or replay.';
      return { type: 'expired' };
    }
    return { type: 'miss' };
  }

  function triggerRakingLight() {
    if (state.status !== 'playing' || state.paused || state.rakingCharges <= 0 || state.rakingTimer > 0.2) return false;
    state.rakingCharges -= 1;
    state.rakingTimer = RAKING_DURATION;
    state.clueMessage = 'Raking-Light Beam sweeping both plates — watch oblique surface edges & pigment clues!';
    return true;
  }

  function triggerHint() {
    if (state.status !== 'playing' || state.paused || state.hintCharges <= 0) return null;
    const tableau = currentTableau();
    const unfound = tableau.diffs.filter((item) => !state.foundIds.includes(item.id));
    if (unfound.length === 0) return null;
    state.hintCharges -= 1;
    const target = unfound[0];
    state.activeHintId = target.id;
    state.clueMessage = `Lantern Clue: ${target.hint}.`;
    return target;
  }

  function step(dt) {
    state.elapsed += dt;
    if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - dt);
    if (state.rakingTimer > 0) state.rakingTimer = Math.max(0, state.rakingTimer - dt);

    state.missBlots = state.missBlots
      .map((b) => ({ ...b, age: b.age + dt }))
      .filter((b) => b.age < 2.2);
    state.popups = state.popups
      .map((p) => ({ ...p, age: p.age + dt }))
      .filter((p) => p.age < 1.35);
    state.findPulses = state.findPulses
      .map((p) => ({ ...p, age: p.age + dt }))
      .filter((p) => p.age < 0.9);

    if (state.status === 'playing' && !state.paused && !state.drawerOpen && PLAY_MODES[state.mode].timed) {
      state.timeLeft = Math.max(0, state.timeLeft - dt);
      if (state.timeLeft <= 0) {
        state.status = 'expired';
        state.clueMessage = 'Exhibition time expired! Replay or inspect missed alterations.';
      }
    }
  }

  return {
    state,
    currentTableau,
    loadCase,
    inspectPoint,
    triggerRakingLight,
    triggerHint,
    step,
  };
}
