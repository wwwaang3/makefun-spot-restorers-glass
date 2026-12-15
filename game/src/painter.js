// Painterly oil/gouache chiaroscuro rendering primitives.
// Strict rule: zero harsh black strokes; soft sepia/umber edge glazing (alpha <= 0.34),
// multi-stop gradients, warm cast shadows, rim lights, sunbeams, and candle halos.

export function umberEdge(ctx, lineWidth = 1.4, alpha = 0.28) {
  ctx.strokeStyle = `rgba(30, 20, 12, ${Math.min(0.34, alpha)})`;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function rimLight(ctx, lineWidth = 1.4, alpha = 0.45) {
  ctx.strokeStyle = `rgba(255, 240, 204, ${alpha})`;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function rrect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export function ellipsePath(ctx, cx, cy, rx, ry, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, Math.max(0.5, rx), Math.max(0.5, ry), rot, 0, Math.PI * 2);
}

export function poly(ctx, pts, fill, edgeAlpha = 0, close = true) {
  ctx.beginPath();
  for (let i = 0; i < pts.length; i += 1) {
    if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
    else ctx.lineTo(pts[i][0], pts[i][1]);
  }
  if (close) ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (edgeAlpha > 0) umberEdge(ctx, 1.2, edgeAlpha);
}

export function circle(ctx, x, y, r, fill, stroke = null, lw = 2) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

export function line(ctx, x1, y1, x2, y2, stroke, lw = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function rect(ctx, x, y, w, h, fill, r = 0, edgeAlpha = 0) {
  if (r > 0) rrect(ctx, x, y, w, h, r);
  else {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
  }
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (edgeAlpha > 0) umberEdge(ctx, 1.2, edgeAlpha);
}

export function labelText(ctx, txt, x, y, size, color, align = 'center') {
  ctx.fillStyle = color;
  ctx.font = `bold ${size}px Georgia, serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(txt, x, y);
}

export function castShadow(ctx, cx, cy, rx, ry, alpha = 0.32, rot = 0) {
  const g = ctx.createRadialGradient(cx, cy, rx * 0.12, cx, cy, Math.max(rx, ry));
  g.addColorStop(0, `rgba(28, 17, 10, ${alpha})`);
  g.addColorStop(0.65, `rgba(36, 22, 13, ${alpha * 0.52})`);
  g.addColorStop(1, 'rgba(36, 22, 13, 0)');
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.scale(1, ry / Math.max(1, rx));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function makeGrad(ctx, x1, y1, x2, y2, stops) {
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  for (let i = 0; i < stops.length; i += 1) g.addColorStop(stops[i][0], stops[i][1]);
  return g;
}

export function brassGrad(ctx, x1, y1, x2, y2) {
  return makeGrad(ctx, x1, y1, x2, y2, [[0, '#856022'], [0.24, '#e7c36a'], [0.48, '#fff0b8'], [0.72, '#b98732'], [1, '#684716']]);
}

export function silverGrad(ctx, x1, y1, x2, y2) {
  return makeGrad(ctx, x1, y1, x2, y2, [[0, '#6c737c'], [0.25, '#cfd6df'], [0.5, '#f6f8fb'], [0.76, '#9ba4b0'], [1, '#585f69']]);
}

export function woodGrad(ctx, x1, y1, x2, y2, warm = true) {
  return makeGrad(ctx, x1, y1, x2, y2, warm
    ? [[0, '#4a2b17'], [0.35, '#7c4c28'], [0.7, '#5c361c'], [1, '#3b2111']]
    : [[0, '#2d1c13'], [0.45, '#4b3121'], [1, '#26170f']]);
}

export function marbleGrad(ctx, x1, y1, x2, y2) {
  return makeGrad(ctx, x1, y1, x2, y2, [[0, '#dfd8cc'], [0.32, '#f5efe4'], [0.68, '#cfc5b5'], [1, '#a99f90']]);
}

export function velvetGrad(ctx, x1, y1, x2, y2, hue = 'crimson') {
  if (hue === 'emerald') return makeGrad(ctx, x1, y1, x2, y2, [[0, '#164533'], [0.45, '#2b7054'], [1, '#102e22']]);
  if (hue === 'sapphire') return makeGrad(ctx, x1, y1, x2, y2, [[0, '#162749'], [0.45, '#2b497d'], [1, '#111c36']]);
  return makeGrad(ctx, x1, y1, x2, y2, [[0, '#5a171c'], [0.45, '#8f2930'], [1, '#3e0f14']]);
}

export function paintWash(ctx, w, h, topCol, midCol, botCol) {
  ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [[0, topCol], [0.55, midCol], [1, botCol]]);
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 238, 200, 0.025)';
  ctx.lineWidth = 1;
  for (let y = 12; y < h; y += 18) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(w * 0.3, y + ((y % 36) - 18) * 0.2, w * 0.7, y - ((y % 36) - 18) * 0.2, w, y);
    ctx.stroke();
  }
  ctx.restore();
}

export function paintSunbeam(ctx, xTop, wTop, xBot, wBot, yTop, yBot, color = '255, 224, 152', alpha = 0.22) {
  const g = makeGrad(ctx, xTop, yTop, xBot, yBot, [[0, `rgba(${color}, ${alpha})`], [0.55, `rgba(${color}, ${alpha * 0.58})`], [1, `rgba(${color}, 0)`]]);
  poly(ctx, [[xTop - wTop / 2, yTop], [xTop + wTop / 2, yTop], [xBot + wBot / 2, yBot], [xBot - wBot / 2, yBot]], g);
}

export function paintGlow(ctx, x, y, r, inner = 'rgba(255, 214, 130, 0.42)') {
  const g = ctx.createRadialGradient(x, y, r * 0.05, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(0.45, inner.replace(/[\d.]+\)$/, '0.16)'));
  g.addColorStop(1, 'rgba(255, 165, 72, 0)');
  circle(ctx, x, y, r, g);
}

export function paintVignette(ctx, w, h, strength = 0.34) {
  const g = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.28, w * 0.5, h * 0.5, w * 0.74);
  g.addColorStop(0, 'rgba(28, 18, 10, 0)');
  g.addColorStop(1, `rgba(22, 13, 8, ${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function drawFlame(ctx, x, y, scale = 1, crooked = false) {
  paintGlow(ctx, x, y - 4 * scale, 48 * scale, 'rgba(255, 205, 112, 0.46)');
  ctx.save();
  ctx.translate(x, y);
  if (crooked) ctx.rotate(0.26);
  const og = ctx.createRadialGradient(0, -6 * scale, 1, 0, -5 * scale, 14 * scale);
  og.addColorStop(0, '#fff9df');
  og.addColorStop(0.42, '#ffcf61');
  og.addColorStop(1, 'rgba(232, 108, 36, 0.05)');
  ctx.fillStyle = og;
  ctx.beginPath();
  ctx.moveTo(0, -16 * scale);
  ctx.bezierCurveTo(8 * scale, -6 * scale, 6 * scale, 4 * scale, 0, 5 * scale);
  ctx.bezierCurveTo(-6 * scale, 4 * scale, -8 * scale, -6 * scale, 0, -16 * scale);
  ctx.fill();
  ctx.fillStyle = '#fffdf2';
  ellipsePath(ctx, 0, -2 * scale, 2.5 * scale, 5 * scale);
  ctx.fill();
  ctx.restore();
}

export function drawGem(ctx, x, y, r, color = 'ruby', shape = 'round') {
  const pals = {
    ruby: ['#ffd1d6', '#d82b44', '#6d0e1c'],
    sapphire: ['#d1ebff', '#2767d8', '#0e2863'],
    emerald: ['#d4ffe7', '#209e63', '#0b472c'],
    amber: ['#fff0c4', '#e39624', '#704109'],
    violet: ['#f0d6ff', '#9348c7', '#431668'],
  };
  const pal = pals[color] || pals.ruby;
  const g = ctx.createRadialGradient(x - r * 0.28, y - r * 0.3, r * 0.1, x, y, r);
  g.addColorStop(0, pal[0]);
  g.addColorStop(0.5, pal[1]);
  g.addColorStop(1, pal[2]);
  ctx.fillStyle = g;
  ctx.beginPath();
  if (shape === 'oct') {
    for (let i = 0; i < 8; i += 1) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      if (i === 0) ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      else ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    ctx.closePath();
  } else ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  umberEdge(ctx, 1.1, 0.26);
  ctx.fillStyle = 'rgba(255, 250, 240, 0.72)';
  ellipsePath(ctx, x - r * 0.3, y - r * 0.32, r * 0.28, r * 0.16, -0.5);
  ctx.fill();
}

export function drawWaxSeal(ctx, x, y, r, hue = 'crimson', ribbon = false) {
  castShadow(ctx, x + 2, y + 3, r * 1.15, r * 0.85, 0.28);
  if (ribbon) {
    const rCol = hue === 'emerald' ? '#2c7e58' : hue === 'sapphire' ? '#274d8f' : '#a32a32';
    poly(ctx, [[x - r * 0.5, y], [x - r * 0.9, y + r * 2.1], [x - r * 0.25, y + r * 1.6], [x + r * 0.25, y + r * 2.1], [x + r * 0.5, y]], rCol);
  }
  const col = hue === 'emerald' ? ['#58ba87', '#1f6443'] : hue === 'sapphire' ? ['#5884d1', '#1c376b'] : ['#d14448', '#73161b'];
  const g = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
  g.addColorStop(0, col[0]);
  g.addColorStop(1, col[1]);
  ctx.fillStyle = g;
  ctx.beginPath();
  for (let i = 0; i < 16; i += 1) {
    const a = (i / 16) * Math.PI * 2;
    const rad = r * (0.92 + (i % 2) * 0.1);
    if (i === 0) ctx.moveTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    else ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  umberEdge(ctx, 1.1, 0.28);
  circle(ctx, x, y, r * 0.62, null, 'rgba(255, 224, 175, 0.34)', 1.2);
}

export function drawTassel(ctx, x, y, len, gold = true) {
  ctx.fillStyle = gold ? brassGrad(ctx, x - 6, y, x + 6, y + 12) : '#8e2830';
  ellipsePath(ctx, x, y + 4, 6, 6);
  ctx.fill();
  umberEdge(ctx, 1, 0.24);
  for (let i = -3; i <= 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + i * 1.4, y + 8);
    ctx.quadraticCurveTo(x + i * 2.6, y + 8 + len * 0.55, x + i * 2.2, y + 8 + len);
    ctx.strokeStyle = i % 2 === 0 ? '#e3b859' : '#9c6f22';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
}

export function drawBook(ctx, x, y, w, h, colA, colB, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  castShadow(ctx, 2, h * 0.45, w * 0.56, 12, 0.28);
  rect(ctx, -w / 2, -h / 2, w, h, makeGrad(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, colA], [1, colB]]), 4, 0.3);
  rect(ctx, -w * 0.44, h * 0.26, w * 0.88, h * 0.16, '#ede0c4');
  ctx.strokeStyle = 'rgba(232, 189, 102, 0.65)';
  ctx.lineWidth = 1.3;
  ctx.strokeRect(-w * 0.38, -h * 0.36, w * 0.76, h * 0.55);
  ctx.restore();
}
