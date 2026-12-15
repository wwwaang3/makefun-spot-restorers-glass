// Twin 840x700 plate renderer: offscreen masterwork caching, dust motes,
// Raking-Light Beam, Lantern Hint, Found markers, Miss blots, 2.5x Brass Loupe, and Twin MIRROR crosshair.

import { LOUPE_RADIUS, LOUPE_ZOOM, PLATE_H, PLATE_W, RAKING_DURATION } from './config.js';
import { brassGrad, circle, line, paintGlow, poly, rect } from './painter.js';
import { renderTableau } from './tableaux.js';

function createBuffer() {
  const c = document.createElement('canvas');
  c.width = PLATE_W;
  c.height = PLATE_H;
  return c;
}

const MOTES = Array.from({ length: 24 }, (_, idx) => ({
  x: ((idx * 173 + 47) % 780) + 30,
  y: ((idx * 127 + 83) % 540) + 40,
  r: 1.3 + (idx % 3) * 0.7,
  speed: 6 + (idx % 5) * 2.5,
  phase: idx * 0.7,
}));

export function createViewport(canvasOrig, canvasForg) {
  const ctxOrig = canvasOrig.getContext('2d');
  const ctxForg = canvasForg.getContext('2d');
  const origBuf = createBuffer();
  const forgBuf = createBuffer();
  const origBufCtx = origBuf.getContext('2d');
  const forgBufCtx = forgBuf.getContext('2d');
  let cachedCaseId = -1;

  function ensureBuffers(tableau) {
    if (cachedCaseId === tableau.id) return;
    renderTableau(origBufCtx, tableau, false);
    renderTableau(forgBufCtx, tableau, true);
    cachedCaseId = tableau.id;
  }

  function drawDustMotes(ctx, elapsed) {
    for (const m of MOTES) {
      const mx = (m.x + elapsed * m.speed * 0.7) % PLATE_W;
      const my = m.y + Math.sin(elapsed * 0.9 + m.phase) * 10;
      const a = 0.22 + 0.14 * Math.sin(elapsed * 1.4 + m.phase);
      circle(ctx, mx, my, m.r, `rgba(255, 236, 178, ${a.toFixed(3)})`);
    }
  }

  function drawRakingBeam(ctx, tableau, state) {
    if (state.rakingTimer <= 0) return;
    const progress = 1 - state.rakingTimer / RAKING_DURATION;
    const beamX = 110 + progress * (PLATE_W - 220);
    const beamW = 190;
    const g = ctx.createLinearGradient(beamX - beamW, 0, beamX + beamW * 0.8, PLATE_H);
    g.addColorStop(0, 'rgba(255, 224, 138, 0)');
    g.addColorStop(0.35, 'rgba(255, 232, 165, 0.26)');
    g.addColorStop(0.5, 'rgba(255, 245, 200, 0.38)');
    g.addColorStop(0.65, 'rgba(255, 224, 138, 0.22)');
    g.addColorStop(1, 'rgba(255, 224, 138, 0)');
    poly(ctx, [[beamX - beamW * 0.55, 0], [beamX + beamW * 0.45, 0], [beamX + beamW * 1.05, PLATE_H], [beamX - beamW * 0.05, PLATE_H]], g);

    for (const diff of tableau.diffs) {
      if (state.foundIds.includes(diff.id)) continue;
      const dx = diff.x * PLATE_W;
      const dy = diff.y * PLATE_H;
      const dist = Math.abs(dx - (beamX + (dy / PLATE_H) * (beamW * 0.48)));
      if (dist < 115) {
        const s = (1 - dist / 115) * 0.65;
        paintGlow(ctx, dx, dy, diff.r * PLATE_W * 1.2, `rgba(255, 236, 150, ${s.toFixed(2)})`);
        ctx.strokeStyle = `rgba(255, 244, 192, ${(s * 0.9).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(dx, dy, diff.r * PLATE_W * 0.72, -0.8, 0.8);
        ctx.stroke();
      }
    }
  }

  function drawFoundMarkers(ctx, tableau, state) {
    for (let i = 0; i < state.foundIds.length; i += 1) {
      const id = state.foundIds[i];
      const diff = tableau.diffs.find((item) => item.id === id);
      if (!diff) continue;
      const cx = diff.x * PLATE_W;
      const cy = diff.y * PLATE_H;
      const rad = Math.max(27, diff.r * PLATE_W * 0.74);

      const pulse = state.findPulses.find((p) => p.id === id);
      if (pulse) circle(ctx, cx, cy, rad + pulse.age * 46, null, `rgba(125, 245, 185, ${Math.max(0, 1 - pulse.age / 0.9).toFixed(2)})`, 3);

      circle(ctx, cx, cy, rad, null, 'rgba(18, 28, 22, 0.68)', 5.2);
      circle(ctx, cx, cy, rad, null, '#62e6a5', 2.6);
      circle(ctx, cx, cy, rad + 3.5, null, 'rgba(244, 216, 138, 0.85)', 1.1);

      const bx = cx + rad * 0.72;
      const by = cy - rad * 0.72;
      circle(ctx, bx, by, 12, '#143827', '#75f0b3', 1.6);
      ctx.fillStyle = '#eafff4';
      ctx.font = 'bold 11.5px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), bx, by + 0.5);
    }
  }

  function drawHintSpotlight(ctx, tableau, state) {
    if (!state.activeHintId || state.status !== 'playing') return;
    const diff = tableau.diffs.find((item) => item.id === state.activeHintId);
    if (!diff || state.foundIds.includes(diff.id)) return;
    const cx = diff.x * PLATE_W;
    const cy = diff.y * PLATE_H;
    const pulse = 0.75 + 0.25 * Math.sin(state.elapsed * 5.2);
    const rad = diff.r * PLATE_W * (0.98 + 0.1 * Math.sin(state.elapsed * 5.2));
    paintGlow(ctx, cx, cy, rad * 1.45, `rgba(255, 198, 72, ${(0.34 * pulse).toFixed(2)})`);
    ctx.save();
    ctx.setLineDash([8, 5]);
    circle(ctx, cx, cy, rad, null, `rgba(255, 214, 102, ${(0.9 * pulse).toFixed(2)})`, 3.2);
    ctx.restore();
    rect(ctx, cx - 26, cy + rad + 4, 52, 17, 'rgba(42, 26, 10, 0.92)');
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(cx - 26, cy + rad + 4, 52, 17);
    ctx.fillStyle = '#ffe599';
    ctx.font = 'bold 10.5px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CLUE', cx, cy + rad + 12.5);
  }

  function drawMissBlots(ctx, state, side) {
    for (const blot of state.missBlots) {
      if (blot.side !== side) continue;
      const bx = blot.x * PLATE_W;
      const by = blot.y * PLATE_H;
      const a = Math.max(0, 1 - blot.age / 2.2);
      circle(ctx, bx, by, 20, `rgba(148, 28, 32, ${(0.88 * a).toFixed(2)})`, `rgba(255, 168, 160, ${(0.9 * a).toFixed(2)})`, 2.2);
      const xCol = `rgba(255, 236, 230, ${(0.95 * a).toFixed(2)})`;
      line(ctx, bx - 8, by - 8, bx + 8, by + 8, xCol, 3.2);
      line(ctx, bx + 8, by - 8, bx - 8, by + 8, xCol, 3.2);
    }
    for (const pop of state.popups) {
      if (pop.side !== side) continue;
      const px = pop.x * PLATE_W;
      const py = pop.y * PLATE_H - 22 - pop.age * 28;
      const a = Math.max(0, 1 - pop.age / 1.35);
      ctx.font = 'bold 16px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = `rgba(22, 14, 10, ${(0.75 * a).toFixed(2)})`;
      ctx.fillText(pop.text, px + 1, py + 1);
      ctx.globalAlpha = a;
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, px, py);
      ctx.globalAlpha = 1;
    }
  }

  function drawPill(ctx, cx, y, w, text, borderCol) {
    rect(ctx, cx - w / 2, y - 9, w, 18, 'rgba(26, 18, 12, 0.92)');
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(cx - w / 2, y - 9, w, 18);
    ctx.fillStyle = '#ffe59c';
    ctx.font = 'bold 10.5px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, y);
  }

  function drawLoupeOrMirror(ctx, buf, state, side) {
    if (!state.cursorActive || state.status !== 'playing') return;
    const cx = state.cursorX * PLATE_W;
    const cy = state.cursorY * PLATE_H;
    const isMain = state.activeSide === side;

    if (isMain && state.loupeEnabled) {
      const r = LOUPE_RADIUS;
      const srcW = (r * 2) / LOUPE_ZOOM;
      const srcH = (r * 2) / LOUPE_ZOOM;
      const sx = Math.max(0, Math.min(PLATE_W - srcW, cx - srcW / 2));
      const sy = Math.max(0, Math.min(PLATE_H - srcH, cy - srcH / 2));
      circle(ctx, cx + 5, cy + 7, r + 6, 'rgba(18, 11, 6, 0.42)');
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      rect(ctx, cx - r, cy - r, r * 2, r * 2, '#1b140f');
      ctx.drawImage(buf, sx, sy, srcW, srcH, cx - r, cy - r, r * 2, r * 2);
      const rim = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.32, r * 0.1, cx, cy, r);
      rim.addColorStop(0, 'rgba(255, 250, 232, 0.14)');
      rim.addColorStop(0.75, 'rgba(255, 240, 200, 0.02)');
      rim.addColorStop(1, 'rgba(32, 22, 12, 0.28)');
      rect(ctx, cx - r, cy - r, r * 2, r * 2, rim);
      line(ctx, cx - 14, cy, cx - 4, cy, 'rgba(255, 232, 165, 0.45)', 1.2);
      line(ctx, cx + 4, cy, cx + 14, cy, 'rgba(255, 232, 165, 0.45)', 1.2);
      line(ctx, cx, cy - 14, cx, cy - 4, 'rgba(255, 232, 165, 0.45)', 1.2);
      line(ctx, cx, cy + 4, cx, cy + 14, 'rgba(255, 232, 165, 0.45)', 1.2);
      ctx.restore();
      circle(ctx, cx, cy, r, null, brassGrad(ctx, cx - r, cy - r, cx + r, cy + r), 8.5);
      ctx.strokeStyle = 'rgba(255, 244, 204, 0.72)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 3.5, Math.PI * 1.05, Math.PI * 1.55);
      ctx.stroke();
      drawPill(ctx, cx, cy + r + 14 > PLATE_H - 12 ? cy - r - 15 : cy + r + 15, 76, '2.5× LOUPE', '#dfba62');
    } else if (!isMain) {
      const rr = 34;
      circle(ctx, cx, cy, rr, null, 'rgba(18, 12, 8, 0.65)', 4.5);
      circle(ctx, cx, cy, rr, null, '#f5d276', 2);
      line(ctx, cx - rr - 8, cy, cx - 10, cy, '#f5d276', 2);
      line(ctx, cx + 10, cy, cx + rr + 8, cy, '#f5d276', 2);
      line(ctx, cx, cy - rr - 8, cx, cy - 10, '#f5d276', 2);
      line(ctx, cx, cy + 10, cx, cy + rr + 8, '#f5d276', 2);
      circle(ctx, cx, cy, 3, '#ffe79c');
      drawPill(ctx, cx, cy + rr + 14 > PLATE_H - 12 ? cy - rr - 14 : cy + rr + 14, 60, 'MIRROR', '#d9b154');
    } else {
      circle(ctx, cx, cy, 18, null, 'rgba(244, 216, 138, 0.8)', 2);
    }
  }

  function renderPlate(ctx, buf, tableau, state, side) {
    ctx.save();
    ctx.clearRect(0, 0, PLATE_W, PLATE_H);
    if (state.shakeTimer > 0) {
      const mag = (state.shakeTimer / 0.28) * 5;
      ctx.translate(Math.sin(state.elapsed * 60) * mag, Math.cos(state.elapsed * 52) * mag * 0.6);
    }
    ctx.drawImage(buf, 0, 0);
    drawDustMotes(ctx, state.elapsed);
    drawRakingBeam(ctx, tableau, state);
    drawFoundMarkers(ctx, tableau, state);
    drawHintSpotlight(ctx, tableau, state);
    drawMissBlots(ctx, state, side);
    drawLoupeOrMirror(ctx, buf, state, side);
    ctx.restore();
  }

  return {
    draw(tableau, state) {
      ensureBuffers(tableau);
      renderPlate(ctxOrig, origBuf, tableau, state, 'orig');
      renderPlate(ctxForg, forgBuf, tableau, state, 'forg');
    },
    getPlateBuffers(tableau) {
      ensureBuffers(tableau);
      return { origBuf, forgBuf };
    },
  };
}
