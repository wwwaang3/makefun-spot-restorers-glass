// Atmospheric room architecture renderer for all 12 museum chambers.

import { PLATE_H, PLATE_W } from './config.js';
import {
  brassGrad, castShadow, circle, drawFlame, drawGem, drawTassel, ellipsePath,
  line, makeGrad, marbleGrad, paintGlow, paintSunbeam, paintVignette, paintWash,
  poly, rect, rimLight, umberEdge, velvetGrad, woodGrad,
} from './painter.js';

function drawParquetFloor(ctx, yFloor, style = 'parquet') {
  const h = PLATE_H - yFloor;
  if (style === 'marble') {
    rect(ctx, 0, yFloor, PLATE_W, h, makeGrad(ctx, 0, yFloor, 0, PLATE_H, [[0, '#51473d'], [1, '#2b241d']]));
    for (let r = 0; r < 5; r += 1) {
      const y1 = yFloor + (r / 5) * h;
      const y2 = yFloor + ((r + 1) / 5) * h;
      for (let c = -1; c < 10; c += 1) {
        const s1 = (c - 4) * 98 * (0.7 + r * 0.08) + PLATE_W * 0.5;
        const s2 = (c - 3) * 98 * (0.7 + r * 0.08) + PLATE_W * 0.5;
        const s3 = (c - 3) * 98 * (0.7 + (r + 1) * 0.08) + PLATE_W * 0.5;
        const s4 = (c - 4) * 98 * (0.7 + (r + 1) * 0.08) + PLATE_W * 0.5;
        poly(ctx, [[s1, y1], [s2, y1], [s3, y2], [s4, y2]], (r + c) % 2 === 0 ? 'rgba(222, 211, 192, 0.18)' : 'rgba(42, 34, 28, 0.24)');
      }
    }
  } else {
    rect(ctx, 0, yFloor, PLATE_W, h, woodGrad(ctx, 0, yFloor, 0, PLATE_H, false));
    for (let x = -60; x < PLATE_W + 60; x += 54) line(ctx, x, yFloor, x + (x - PLATE_W * 0.5) * 0.36, PLATE_H, 'rgba(28, 16, 8, 0.26)', 1.2);
    for (let y = yFloor + 26; y < PLATE_H; y += 34) line(ctx, 0, y, PLATE_W, y, 'rgba(28, 16, 8, 0.26)', 1.2);
  }
}

function drawWorkbench(ctx, yTop, h, tone = 'oak') {
  castShadow(ctx, PLATE_W * 0.5, yTop + h + 12, PLATE_W * 0.48, 22, 0.42);
  const frontGrad = tone === 'velvet' ? velvetGrad(ctx, 0, yTop, PLATE_W, yTop + h, 'crimson')
    : tone === 'emerald' ? velvetGrad(ctx, 0, yTop, PLATE_W, yTop + h, 'emerald')
    : woodGrad(ctx, 0, yTop, 0, yTop + h, true);
  rect(ctx, 28, yTop, PLATE_W - 56, h, frontGrad);
  const topSurface = makeGrad(ctx, 0, yTop, 0, yTop + 86,
    tone === 'velvet' ? [[0, '#721f25'], [1, '#4f1218']]
    : tone === 'emerald' ? [[0, '#225942'], [1, '#153b2b']]
    : [[0, '#8d5730'], [1, '#58331a']]);
  poly(ctx, [[16, yTop + 84], [54, yTop], [PLATE_W - 54, yTop], [PLATE_W - 16, yTop + 84]], topSurface, 0.3);
  ctx.beginPath();
  ctx.moveTo(54, yTop + 1.5);
  ctx.lineTo(PLATE_W - 54, yTop + 1.5);
  rimLight(ctx, 1.5, 0.38);

  // Subtle painted wood planks & brass apron molding for rich tactile museum depth
  if (tone === 'oak') {
    for (let gy = yTop + 26; gy < yTop + 78; gy += 16) {
      line(ctx, 42, gy, PLATE_W - 42, gy, 'rgba(255, 220, 175, 0.08)', 1.1);
    }
    const apronY = yTop + 104;
    ctx.strokeStyle = 'rgba(232, 186, 102, 0.22)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(54, apronY, 220, 68);
    ctx.strokeRect(310, apronY, 220, 68);
    ctx.strokeRect(566, apronY, 220, 68);
    for (const px of [164, 420, 676]) circle(ctx, px, apronY + 34, 5, '#c99b44');
  }
}

function drawWallSconce(ctx, x, y, lit = true) {
  rect(ctx, x - 9, y - 16, 18, 44, brassGrad(ctx, x - 12, y - 20, x + 12, y + 32), 6, 0.25);
  ctx.beginPath();
  ctx.moveTo(x, y + 12);
  ctx.quadraticCurveTo(x + 16, y + 20, x + 22, y + 2);
  ctx.strokeStyle = '#d3a54c';
  ctx.lineWidth = 4;
  ctx.stroke();
  rect(ctx, x + 17, y - 18, 10, 20, '#f2e5cb');
  if (lit) drawFlame(ctx, x + 22, y - 20, 0.78);
}

function drawCurtain(ctx, side, color = 'crimson', tieDrop = false) {
  const xBase = side === 'left' ? 0 : PLATE_W;
  const dir = side === 'left' ? 1 : -1;
  const ty = tieDrop ? 236 : 196;
  const tx = xBase + dir * 116;
  ctx.fillStyle = velvetGrad(ctx, xBase, 0, xBase + dir * 135, PLATE_H * 0.75, color);
  ctx.beginPath();
  ctx.moveTo(xBase, 0);
  ctx.lineTo(xBase + dir * 138, 0);
  ctx.quadraticCurveTo(xBase + dir * 102, 165, xBase + dir * 74, ty);
  ctx.quadraticCurveTo(xBase + dir * 116, 330, xBase + dir * 114, 495);
  ctx.lineTo(xBase, 505);
  ctx.closePath();
  ctx.fill();
  umberEdge(ctx, 1.4, 0.3);

  ctx.strokeStyle = 'rgba(255, 224, 195, 0.16)';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(xBase + dir * (24 + i * 28), 8);
    ctx.quadraticCurveTo(xBase + dir * (38 + i * 22), 140, xBase + dir * (58 + i * 6), ty);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(xBase, ty - 14);
  ctx.quadraticCurveTo(xBase + dir * 68, ty + 14, tx, ty);
  ctx.strokeStyle = '#e3b85b';
  ctx.lineWidth = 4.5;
  ctx.stroke();
  drawTassel(ctx, tx, ty + 2, tieDrop ? 32 : 22, true);
}

export function drawRoomArchitecture(ctx, sceneId, isForgery) {
  const f = isForgery;

  if (sceneId === 1) {
    paintWash(ctx, PLATE_W, PLATE_H, '#36271c', '#4a3525', '#2a1d14');
    rect(ctx, 0, 330, PLATE_W, 195, woodGrad(ctx, 0, 330, 0, 520, false));
    for (let x = 24; x < PLATE_W - 24; x += 98) {
      ctx.strokeStyle = 'rgba(235, 198, 134, 0.16)';
      ctx.strokeRect(x, 348, 80, 145);
    }
    drawParquetFloor(ctx, 515, 'parquet');
    const wx = 436; const wy = 148;
    const wg = ctx.createRadialGradient(wx, wy, 12, wx, wy, 160);
    wg.addColorStop(0, '#fff4cf');
    wg.addColorStop(0.55, '#ebd09a');
    wg.addColorStop(1, '#8ba3b5');
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.arc(wx, wy, 98, Math.PI, 0);
    ctx.lineTo(wx + 98, wy + 178);
    ctx.lineTo(wx - 98, wy + 178);
    ctx.closePath();
    ctx.fill();
    umberEdge(ctx, 3, 0.32);
    for (let gx = -56; gx <= 56; gx += 28) line(ctx, wx + gx, wy - 76, wx + gx, wy + 178, 'rgba(54, 41, 28, 0.32)', 2.4);
    for (let gy = wy - 20; gy <= wy + 150; gy += 38) line(ctx, wx - 96, gy, wx + 96, gy, 'rgba(54, 41, 28, 0.32)', 2.4);
    paintSunbeam(ctx, wx - 10, 150, wx + 130, 390, 90, 620, '255, 224, 150', 0.21);
    drawCurtain(ctx, 'left', 'crimson', false);
    drawWorkbench(ctx, 430, 270, 'oak');
    drawWallSconce(ctx, 84, 240, true);
  } else if (sceneId === 2) {
    paintWash(ctx, PLATE_W, PLATE_H, '#253d44', '#395b5d', '#243430');
    rect(ctx, 60, 22, PLATE_W - 120, 310, makeGrad(ctx, 0, 20, 0, 340, [[0, '#c8e5eb'], [0.6, '#f6e7c4'], [1, '#79a89d']]));
    for (let x = 70; x <= PLATE_W - 70; x += 115) line(ctx, x, 22, x, 340, 'rgba(56, 72, 65, 0.32)', 4);
    const fx = 168; const fy = 112;
    ctx.strokeStyle = '#3c4b44';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(fx + 252, fy + 80, 260, Math.PI, Math.PI * 1.45);
    ctx.stroke();
    const fg = brassGrad(ctx, fx - 14, fy - 24, fx + 14, fy + 24);
    if (f) circle(ctx, fx, fy, 11, fg);
    else poly(ctx, [[fx, fy - 22], [fx + 14, fy], [fx, fy + 20], [fx - 14, fy]], fg, 0.28);

    const ox = 420; const oy = 126;
    paintGlow(ctx, ox, oy, 110, 'rgba(255, 236, 175, 0.42)');
    circle(ctx, ox, oy, 64, '#254a4d');
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2;
      ctx.fillStyle = i % 2 === 0 ? '#d89b44' : '#52a799';
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.arc(ox, oy, 56, a, a + Math.PI / 6);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#fff3be';
    ctx.beginPath();
    if (f) {
      ctx.arc(ox - 4, oy, 22, 0.4, Math.PI * 1.65);
      ctx.arc(ox + 8, oy, 17, Math.PI * 1.55, 0.45, true);
    } else {
      for (let i = 0; i < 16; i += 1) {
        const a = (i / 16) * Math.PI * 2;
        const r = i % 2 === 0 ? 26 : 14;
        if (i === 0) ctx.moveTo(ox + Math.cos(a) * r, oy + Math.sin(a) * r);
        else ctx.lineTo(ox + Math.cos(a) * r, oy + Math.sin(a) * r);
      }
    }
    ctx.closePath();
    ctx.fill();
    umberEdge(ctx, 1.3, 0.28);
    rect(ctx, 0, 330, PLATE_W, 115, marbleGrad(ctx, 0, 330, 0, 440));
    drawParquetFloor(ctx, 445, 'marble');

    rect(ctx, 540, 576, 270, 56, '#2f2923');
    for (let i = 0; i < 6; i += 1) {
      const tx = 562 + i * 42;
      const ty = 604;
      if (f) rect(ctx, tx - 12, ty - 12, 24, 24, '#4ea69a', 0, 0.22);
      else poly(ctx, [[tx, ty - 15], [tx + 15, ty], [tx, ty + 15], [tx - 15, ty]], '#dfb055', 0.22);
    }
    paintSunbeam(ctx, ox, 160, ox + 120, 420, 120, 660, '255, 242, 185', 0.2);
  } else if (sceneId === 3) {
    paintWash(ctx, PLATE_W, PLATE_H, '#4b301c', '#6e4628', '#331f12');
    rect(ctx, 0, 0, PLATE_W, 42, woodGrad(ctx, 0, 0, 0, 48, false));
    const cx = 436; const cy = 160;
    ctx.fillStyle = makeGrad(ctx, cx, 50, cx, 320, [[0, '#96c5d4'], [0.55, '#f2d9a4'], [1, '#4c7b8c']]);
    ctx.beginPath();
    ctx.arc(cx, cy, 108, Math.PI, 0);
    ctx.lineTo(cx + 108, cy + 165);
    ctx.lineTo(cx - 108, cy + 165);
    ctx.closePath();
    ctx.fill();
    umberEdge(ctx, 3, 0.32);
    rect(ctx, cx - 106, cy + 28, 212, 136, '#2d5c6d');
    for (let wy = cy + 48; wy < cy + 150; wy += 20) line(ctx, cx - 80, wy, cx + 70, wy, 'rgba(255, 232, 164, 0.48)', 1.6);
    if (!f) {
      rect(ctx, cx - 16, cy - 22, 11, 78, '#8d2a2e');
      rect(ctx, cx - 16, cy - 8, 11, 14, '#f2e0ba');
      rect(ctx, cx - 16, cy + 20, 11, 14, '#f2e0ba');
      paintGlow(ctx, cx + 20, cy - 4, 24, 'rgba(255, 210, 120, 0.65)');
      ellipsePath(ctx, cx + 20, cy - 4, 6, 7);
      ctx.fillStyle = '#ffd978';
      ctx.fill();
    }
    paintSunbeam(ctx, cx, 170, cx - 100, 370, 90, 620, '255, 224, 155', 0.19);
    drawParquetFloor(ctx, 515, 'parquet');
    drawWorkbench(ctx, 438, 262, 'oak');
    drawWallSconce(ctx, 585, 200, true);
  } else if (sceneId === 4) {
    paintWash(ctx, PLATE_W, PLATE_H, '#2c2623', '#3f352e', '#221c18');
    ctx.strokeStyle = 'rgba(218, 205, 188, 0.25)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(420, 210, 180, Math.PI, 0);
    ctx.stroke();
    const rx = 420; const ry = 140;
    paintGlow(ctx, rx, ry, 130, 'rgba(255, 212, 138, 0.35)');
    circle(ctx, rx, ry, 86, '#241e28');
    const petals = f ? 6 : 8;
    for (let i = 0; i < petals; i += 1) {
      const a = (i / petals) * Math.PI * 2;
      ctx.fillStyle = i % 2 === 0 ? '#c84b44' : '#3b73b8';
      ellipsePath(ctx, rx + Math.cos(a) * 44, ry + Math.sin(a) * 44, 24, 15, a);
      ctx.fill();
      umberEdge(ctx, 1.4, 0.3);
    }
    circle(ctx, rx, ry, 17, '#ffd878');
    paintSunbeam(ctx, rx, 150, rx - 40, 390, 140, 660, '255, 216, 145', 0.18);
    rect(ctx, 42, 326, 200, 18, woodGrad(ctx, 0, 260, 0, 355, false));
    rect(ctx, 598, 326, 200, 18, woodGrad(ctx, 0, 260, 0, 355, false));
    drawParquetFloor(ctx, 515, 'marble');
    drawWorkbench(ctx, 430, 270, 'velvet');
  } else if (sceneId === 5) {
    paintWash(ctx, PLATE_W, PLATE_H, '#3f161b', '#561f25', '#2a0e12');
    for (let y = 76; y < 380; y += 92) {
      for (let x = 78; x < PLATE_W - 40; x += 128) {
        const isTarget = x > 680 && y > 120 && y < 220;
        const mx = isTarget ? 722 : x;
        const my = isTarget ? 168 : y;
        const col = isTarget ? 'rgba(242, 198, 128, 0.24)' : 'rgba(232, 180, 118, 0.12)';
        if (isTarget && f) circle(ctx, mx, my, 20, col);
        else poly(ctx, [[mx, my - 24], [mx + 18, my], [mx, my + 24], [mx - 18, my]], col);
      }
    }
    drawCurtain(ctx, 'left', 'crimson', false);
    poly(ctx, [[116, 114], [156, 114], [156, 146], [136, 164], [116, 146]], brassGrad(ctx, 110, 115, 160, 165), 0.28);
    poly(ctx, f ? [[124, 128], [136, 146], [148, 128]] : [[124, 144], [136, 126], [148, 144]], null, 0, false);
    ctx.strokeStyle = '#6f1b21';
    ctx.lineWidth = 4;
    ctx.stroke();
    drawParquetFloor(ctx, 515, 'parquet');
    drawWorkbench(ctx, 435, 265, 'velvet');
    drawTassel(ctx, 116, 588, f ? 18 : 38, true);
    paintSunbeam(ctx, 250, 180, 460, 440, 20, 620, '255, 222, 165', 0.16);
  } else if (sceneId === 6) {
    paintWash(ctx, PLATE_W, PLATE_H, '#12192d', '#1d2945', '#101524');
    rect(ctx, 0, 0, PLATE_W, 88, woodGrad(ctx, 0, 0, 0, 96, false));
    for (let x = 151; x < PLATE_W - 80; x += 180) {
      if (x < 210 && f) continue;
      circle(ctx, x, 72, 16, brassGrad(ctx, x - 18, 56, x + 18, 86));
    }
    const ox = 420; const oy = 112;
    ctx.fillStyle = '#0c1428';
    ellipsePath(ctx, ox, oy, 112, 68);
    ctx.fill();
    ctx.strokeStyle = '#c99c45';
    ctx.lineWidth = 4;
    ctx.stroke();
    const stars = [[-54, -18], [-18, -32], [22, -20], [58, -10], [0, 14], [-42, 22]];
    for (let i = 0; i < stars.length; i += 1) {
      if (i === 2 && f) continue;
      circle(ctx, ox + stars[i][0], oy + stars[i][1], i === 2 ? 7.5 : 4.5, '#ffe594');
    }
    paintSunbeam(ctx, ox, 150, ox + 40, 390, 90, 640, '182, 208, 255', 0.14);
    drawParquetFloor(ctx, 520, 'parquet');
    drawWorkbench(ctx, 444, 256, 'oak');
  } else if (sceneId === 7) {
    paintWash(ctx, PLATE_W, PLATE_H, '#2c251d', '#44382a', '#241d16');
    const sx = 240; const sy = 52; const sw = 300; const sh = 320;
    rect(ctx, sx, sy, sw, sh, makeGrad(ctx, sx, sy, sx, sy + sh, [[0, '#faecd0'], [1, '#dcc49b']]));
    ctx.strokeStyle = 'rgba(72, 82, 58, 0.36)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(sx + 135, sy + sh);
    ctx.quadraticCurveTo(sx + 148, sy + 160, sx + 125, sy + 20);
    ctx.stroke();
    // Bamboo leaves centered right inside (386, 168) hitbox
    const leaves = f ? [[386, 110]] : [[396, 110], [384, 156], [404, 182], [386, 204]];
    ctx.fillStyle = 'rgba(66, 78, 52, 0.44)';
    for (const [lx, ly] of leaves) {
      ellipsePath(ctx, lx, ly, 24, 7, -0.4);
      ctx.fill();
    }
    ctx.strokeStyle = '#5c3c22';
    ctx.lineWidth = 4;
    ctx.strokeRect(sx, sy, sw, sh);
    for (let x = sx + 75; x < sx + sw; x += 75) line(ctx, x, sy, x, sy + sh, '#5c3c22', 3);
    for (let y = sy + 64; y < sy + sh; y += 64) line(ctx, sx, y, sx + sw, y, '#5c3c22', 3);

    const ltx = 64; const lty = 240;
    rect(ctx, ltx, lty, 104, 220, woodGrad(ctx, ltx, lty, ltx + 100, lty + 230, false));
    for (let row = 0; row < 4; row += 1) {
      const cy = lty + 32 + row * 48;
      if (f) {
        line(ctx, ltx + 34, cy - 16, ltx + 34, cy + 16, '#b98d48', 2);
        line(ctx, ltx + 70, cy - 16, ltx + 70, cy + 16, '#b98d48', 2);
      } else {
        poly(ctx, [[ltx + 52, cy - 18], [ltx + 74, cy], [ltx + 52, cy + 18], [ltx + 30, cy]], null, 0);
        ctx.strokeStyle = '#b98d48';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }
    drawParquetFloor(ctx, 515, 'marble');
    drawWorkbench(ctx, 430, 220, 'oak');
  } else if (sceneId === 8) {
    paintWash(ctx, PLATE_W, PLATE_H, '#1e2c36', '#2e414f', '#19232b');
    const wg = woodGrad(ctx, 0, 0, 0, 430, false);
    for (let x = 20; x < PLATE_W; x += 200) rect(ctx, x, 0, 22, 435, wg);
    paintSunbeam(ctx, 560, 170, 380, 410, 0, 620, '255, 225, 160', 0.18);
    drawParquetFloor(ctx, 515, 'parquet');
    drawWorkbench(ctx, 425, 275, 'oak');
    drawWallSconce(ctx, 64, 220, true);
  } else if (sceneId === 9) {
    paintWash(ctx, PLATE_W, PLATE_H, '#1a1521', '#282030', '#16111b');
    for (let y = 76; y < 420; y += 56) line(ctx, 0, y, PLATE_W, y, 'rgba(130, 118, 138, 0.09)', 1.2);
    for (let x = 90; x < PLATE_W; x += 140) line(ctx, x, 20, x, 420, 'rgba(130, 118, 138, 0.07)', 1.2);
    ctx.strokeStyle = 'rgba(130, 118, 138, 0.22)';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.arc(420, 240, 280, Math.PI, 0);
    ctx.stroke();
    const lx = 420; const ly = 98;
    ctx.fillStyle = '#15203a';
    ctx.beginPath();
    ctx.arc(lx, ly, 46, Math.PI, 0);
    ctx.lineTo(lx + 46, ly + 88);
    ctx.lineTo(lx - 46, ly + 88);
    ctx.closePath();
    ctx.fill();
    umberEdge(ctx, 2, 0.3);
    ctx.fillStyle = '#fae49c';
    ctx.beginPath();
    if (f) {
      ctx.arc(lx - 4, ly - 4, 22, 0.4, Math.PI * 1.65);
      ctx.arc(lx + 8, ly - 4, 17, Math.PI * 1.55, 0.4, true);
    } else ctx.arc(lx, ly - 4, 22, 0, Math.PI * 2);
    ctx.fill();
    rect(ctx, 625, 182, 170, 18, '#473d4a');
    drawParquetFloor(ctx, 515, 'marble');
    drawWorkbench(ctx, 430, 270, 'oak');
  } else if (sceneId === 10) {
    paintWash(ctx, PLATE_W, PLATE_H, '#2a121b', '#411b29', '#1c0b12');
    rect(ctx, 58, 128, PLATE_W - 116, 260, 'rgba(165, 205, 225, 0.12)');
    ctx.strokeStyle = '#d4a84e';
    ctx.lineWidth = 4;
    ctx.strokeRect(58, 128, PLATE_W - 116, 260);
    ctx.fillStyle = brassGrad(ctx, 58, 128, 152, 214);
    ctx.beginPath();
    ctx.moveTo(58, 128);
    ctx.lineTo(148, 128);
    ctx.quadraticCurveTo(106, 172, 58, 212);
    ctx.closePath();
    ctx.fill();
    if (!f) drawGem(ctx, 114, 164, 9, 'ruby');
    drawParquetFloor(ctx, 520, 'marble');
    drawWorkbench(ctx, 442, 258, 'velvet');
    drawWallSconce(ctx, 88, 280, true);
    drawWallSconce(ctx, PLATE_W - 110, 280, true);
  } else if (sceneId === 11) {
    paintWash(ctx, PLATE_W, PLATE_H, '#36141a', '#4e1e26', '#280f14');
    ctx.strokeStyle = 'rgba(232, 188, 102, 0.25)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(210, 72, 420, 310);
    drawCurtain(ctx, 'left', 'crimson', f);
    drawParquetFloor(ctx, 520, 'parquet');
    drawWorkbench(ctx, 445, 255, 'velvet');
  } else {
    paintWash(ctx, PLATE_W, PLATE_H, '#161b22', '#222a34', '#12161c');
    const cx = 420; const cy = 98;
    paintGlow(ctx, cx, cy, 118, 'rgba(255, 224, 145, 0.34)');
    ctx.fillStyle = '#1e2736';
    ellipsePath(ctx, cx, cy, 78, 52);
    ctx.fill();
    ctx.strokeStyle = '#cfa045';
    ctx.lineWidth = 4;
    ctx.stroke();
    poly(ctx, [[cx, cy - 36], [cx + 38, cy], [cx, cy + 36], [cx - 38, cy]], f ? '#3269c2' : '#ebc258', 0.28);

    const lx = 118; const ly = 154;
    ctx.fillStyle = marbleGrad(ctx, lx - 36, ly - 38, lx + 36, ly + 42);
    ellipsePath(ctx, lx, ly, 36, 38);
    ctx.fill();
    umberEdge(ctx, 1.3, 0.28);
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2;
      ellipsePath(ctx, lx + Math.cos(a) * 32, ly + Math.sin(a) * 34, 9, 9);
      ctx.fill();
    }
    drawGem(ctx, lx - 12, ly - 6, 5.5, f ? 'emerald' : 'amber');
    drawGem(ctx, lx + 12, ly - 6, 5.5, f ? 'emerald' : 'amber');
    drawParquetFloor(ctx, 515, 'marble');
    drawWorkbench(ctx, 438, 262, 'emerald');
    if (!f) poly(ctx, [[764, 440], [712, 440], [764, 492]], brassGrad(ctx, 706, 440, 766, 496), 0.24);
  }
}

export function finishAtmosphere(ctx) {
  paintVignette(ctx, PLATE_W, PLATE_H, 0.34);
}
