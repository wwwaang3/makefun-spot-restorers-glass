// Hero museum artifacts and semantic forgery renders for Wing I (Cases 1-4) & Wing II (Cases 5-8).

import {
  brassGrad, castShadow, circle, drawBook, drawFlame, drawGem, drawTassel,
  drawWaxSeal, ellipsePath, labelText, line, makeGrad, marbleGrad, paintGlow,
  poly, rect, rimLight, silverGrad, umberEdge, velvetGrad, woodGrad,
} from './painter.js';

export function drawAtelierProps(ctx, sceneId, isForgery) {
  const f = isForgery;
  if (sceneId === 1) drawCase1Horologist(ctx, f);
  else if (sceneId === 2) drawCase2Solarium(ctx, f);
  else if (sceneId === 3) drawCase3Luthier(ctx, f);
  else if (sceneId === 4) drawCase4Scriptorium(ctx, f);
  else if (sceneId === 5) drawCase5FlemishSalon(ctx, f);
  else if (sceneId === 6) drawCase6Orrery(ctx, f);
  else if (sceneId === 7) drawCase7TeaPavilion(ctx, f);
  else if (sceneId === 8) drawCase8Cartographer(ctx, f);
}

function drawClockDial(ctx, x, y, r, topNum, hAng, mAng) {
  circle(ctx, x, y, r, '#f5ecd7', '#9b7229', 4);
  umberEdge(ctx, 1.2, 0.25);
  const s = Math.round(r * 0.31);
  labelText(ctx, topNum, x, y - r * 0.64, s, '#3b2817');
  labelText(ctx, 'III', x + r * 0.68, y, s, '#3b2817');
  labelText(ctx, 'VI', x, y + r * 0.68, s, '#3b2817');
  labelText(ctx, 'IX', x - r * 0.68, y, s, '#3b2817');
  line(ctx, x, y, x + Math.cos(hAng) * r * 0.48, y + Math.sin(hAng) * r * 0.48, '#3e2918', 2.8);
  line(ctx, x, y, x + Math.cos(mAng) * r * 0.72, y + Math.sin(mAng) * r * 0.72, '#3e2918', 1.9);
}

function drawCase1Horologist(ctx, f) {
  castShadow(ctx, 189, 178, 56, 130, 0.3);
  rect(ctx, 138, 72, 94, 210, woodGrad(ctx, 138, 72, 232, 282, true), 14, 0.3);
  rect(ctx, 156, 198, 58, 68, '#25170e', 6);
  circle(ctx, 185, 240, 15, brassGrad(ctx, 170, 224, 200, 254));
  drawClockDial(ctx, 185, 136, 36, f ? 'IX' : 'XII', -2.2, -0.4);

  const mx = f ? 454 : 437;
  ctx.save();
  ctx.translate(mx, 142);
  if (f) ctx.scale(-1, 1);
  ctx.fillStyle = '#d49d4b';
  ellipsePath(ctx, -10, -4, 14, 9, -0.45);
  ctx.fill();
  ellipsePath(ctx, 10, -4, 14, 9, 0.45);
  ctx.fill();
  ctx.fillStyle = '#4c3220';
  ellipsePath(ctx, 0, 0, 3.5, 11);
  ctx.fill();
  circle(ctx, -12, -5, 3.5, '#fff3ca');
  ctx.restore();

  castShadow(ctx, 675, 186, 78, 64, 0.28);
  rect(ctx, 602, 124, 142, 114, '#244b6b', 3);
  ctx.strokeStyle = 'rgba(220, 242, 255, 0.72)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(610, 132, 126, 98);
  for (const r of f ? [18, 36] : [14, 27, 40]) circle(ctx, 672, 182, r, null, 'rgba(220, 242, 255, 0.72)', 1.6);
  drawGem(ctx, 608, 130, 4, 'amber');
  drawGem(ctx, 738, 130, 4, 'amber');

  castShadow(ctx, 706, 454, 48, 12, 0.34);
  const bg = brassGrad(ctx, 678, 340, 734, 456);
  rect(ctx, 700, 345, 12, 102, bg);
  ctx.fillStyle = bg;
  ellipsePath(ctx, 706, 450, 34, 11);
  ctx.fill();
  if (f) poly(ctx, [[706, 294], [714, 326], [698, 326]], bg, 0.26);
  else circle(ctx, 706, 316, 10, bg);
  paintGlow(ctx, 706, 376, 84, 'rgba(130, 232, 152, 0.32)');
  ctx.fillStyle = makeGrad(ctx, 656, 322, 756, 370, [[0, '#3ca367'], [0.5, '#1e6e44'], [1, '#14442b']]);
  ctx.beginPath();
  ctx.moveTo(662, 366);
  ctx.quadraticCurveTo(706, 316, 750, 366);
  ctx.closePath();
  ctx.fill();
  umberEdge(ctx, 1.3, 0.28);

  const tins = f ? 2 : 3;
  for (let i = 0; i < tins; i += 1) {
    const ty = 434 - i * 26;
    castShadow(ctx, 118, ty + 14, 44, 11, 0.24);
    rect(ctx, 78, ty - 12, 80, 24, brassGrad(ctx, 76, ty - 12, 160, ty + 14), 8, 0.26);
    rect(ctx, 92, ty - 5, 52, 9, '#702424');
  }

  castShadow(ctx, 302, 434, 54, 14, 0.34);
  circle(ctx, 302, 378, 46, brassGrad(ctx, 252, 328, 352, 428));
  umberEdge(ctx, 1.4, 0.28);
  circle(ctx, 302, 378, 36, '#332419');
  circle(ctx, 302, 378, 24, null, '#e8c46a', 3);
  drawGem(ctx, 302, 378, 12, f ? 'sapphire' : 'ruby');

  castShadow(ctx, 521, 444, 38, 12, 0.3);
  poly(ctx, [[494, 442], [506, 384], [536, 384], [548, 442]], brassGrad(ctx, 490, 380, 552, 445), 0.28);
  ctx.strokeStyle = '#e7c165';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(521, 384);
  if (f) ctx.quadraticCurveTo(504, 344, 468, 356);
  else ctx.quadraticCurveTo(538, 344, 574, 356);
  ctx.stroke();

  castShadow(ctx, 206, 562, 62, 46, 0.38);
  const wg = brassGrad(ctx, 146, 488, 258, 600);
  ctx.fillStyle = wg;
  ellipsePath(ctx, 202, 546, 54, 50);
  ctx.fill();
  umberEdge(ctx, 1.5, 0.3);
  ellipsePath(ctx, 202, 482, 34, 18);
  ctx.fill();
  drawClockDial(ctx, 202, 546, 40, 'XII', f ? 0.6 : -2.5, f ? 1.8 : -0.7);

  castShadow(ctx, 422, 576, 98, 22, 0.3);
  const cg = brassGrad(ctx, 326, 540, 514, 578);
  rect(ctx, 328, 548, 184, 15, cg, 3);
  poly(ctx, [[334, 548], [352, 520], [358, 594], [336, 594]], cg, 0.26);
  const jx = f ? 454 : 398;
  poly(ctx, [[jx, 548], [jx + 16, 520], [jx + 22, 594], [jx, 594]], cg, 0.28);

  drawBook(ctx, 638, 546, 126, 94, '#6e2e24', '#401812', -0.06);
  drawWaxSeal(ctx, 648, 550, 17, f ? 'emerald' : 'crimson', true);

  castShadow(ctx, 420, 488, 60, 14, 0.24);
  rect(ctx, 366, 470, 108, 32, velvetGrad(ctx, 366, 470, 474, 502, 'emerald'), 6);
  circle(ctx, 392, 486, 8, null, '#e5c165', 2.4);
  circle(ctx, 412, 488, 5.5, null, '#d4a348', 2);
  line(ctx, 428, 482, 462, 486, '#cfd8e4', 2);
  line(ctx, 428, 490, 462, 486, '#cfd8e4', 2);
}

function drawCase2Solarium(ctx, f) {
  for (const x of f ? [662, 716] : [662, 689, 716]) line(ctx, 689, 24, x, 142, '#d3aa54', 2);
  ctx.fillStyle = brassGrad(ctx, 650, 140, 728, 178);
  ctx.beginPath();
  ctx.arc(689, 142, 38, 0, Math.PI);
  ctx.closePath();
  ctx.fill();
  const fronds = f ? 7 : 5;
  for (let i = 0; i < fronds; i += 1) {
    const ang = -0.9 + (i / (fronds - 1)) * 1.8;
    ctx.fillStyle = i % 2 === 0 ? '#4d925b' : '#2f6d40';
    ellipsePath(ctx, 689 + Math.sin(ang) * 44, 134 + Math.cos(ang) * 18, 28, 8, ang);
    ctx.fill();
  }

  line(ctx, 151, 180, 151, 244, '#d3a64a', 2.5);
  rect(ctx, 112, 246, 78, 110, 'rgba(244, 224, 174, 0.14)', 38);
  ctx.strokeStyle = '#e7c165';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  for (let bx = 128; bx <= 174; bx += 15) line(ctx, bx, 250, bx, 354, '#e7c165', 2);
  ctx.save();
  ctx.translate(151, 314);
  if (f) ctx.scale(-1, 1);
  ctx.fillStyle = '#f2c649';
  ellipsePath(ctx, 0, 0, 15, 10, -0.3);
  ctx.fill();
  circle(ctx, 11, -10, 7, '#f2c649');
  poly(ctx, [[17, -11], [24, -9], [17, -7]], '#c86a28');
  ctx.restore();

  castShadow(ctx, 420, 398, 42, 12, 0.3);
  poly(ctx, [[392, 344], [448, 344], [438, 398], [402, 398]], '#8b422d');
  ctx.strokeStyle = '#3c7748';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(420, 344);
  ctx.quadraticCurveTo(408, 300, 426, 260);
  ctx.stroke();
  // Fourth orchid bloom placed squarely inside (420, 308) hitbox
  const blooms = f ? [[412, 326], [428, 282], [416, 262]] : [[412, 326], [426, 306], [428, 282], [416, 262]];
  for (const [bx, by] of blooms) {
    ctx.fillStyle = '#fff5f7';
    ellipsePath(ctx, bx - 7, by, 7, 5, -0.3);
    ctx.fill();
    ellipsePath(ctx, bx + 7, by, 7, 5, 0.3);
    ctx.fill();
    ellipsePath(ctx, bx, by - 6, 5, 7);
    ctx.fill();
    circle(ctx, bx, by, 4.5, '#c73a6b');
  }

  castShadow(ctx, 672, 412, 48, 12, 0.32);
  rect(ctx, 628, 392, 88, 20, woodGrad(ctx, 628, 390, 716, 414, false), 6);
  ctx.fillStyle = f ? '#7f44c7' : '#24a67e';
  ellipsePath(ctx, 672, 360, 17, 22);
  ctx.fill();
  umberEdge(ctx, 1.2, 0.25);
  ctx.fillStyle = 'rgba(220, 248, 255, 0.22)';
  ctx.beginPath();
  ctx.arc(672, 336, 36, Math.PI, 0);
  ctx.lineTo(708, 392);
  ctx.lineTo(636, 392);
  ctx.closePath();
  ctx.fill();
  rimLight(ctx, 1.8, 0.55);

  castShadow(ctx, 134, 594, 48, 14, 0.34);
  ctx.fillStyle = '#ede4d2';
  ctx.beginPath();
  ctx.moveTo(108, 466);
  ctx.bezierCurveTo(84, 502, 92, 560, 114, 590);
  ctx.lineTo(154, 590);
  ctx.bezierCurveTo(176, 560, 184, 502, 160, 466);
  ctx.closePath();
  ctx.fill();
  umberEdge(ctx, 1.3, 0.28);
  rect(ctx, 98, 516, 72, 22, f ? '#c55b38' : '#2c64a8');

  castShadow(ctx, 336, 594, 62, 14, 0.34);
  rect(ctx, 290, 446, 92, 142, marbleGrad(ctx, 286, 444, 386, 592), 4, 0.28);
  labelText(ctx, f ? 'VI' : 'IV', 336, 512, 28, '#4e4235');

  castShadow(ctx, 554, 578, 58, 14, 0.32);
  rect(ctx, 520, 484, 68, 86, makeGrad(ctx, 516, 472, 592, 576, [[0, '#de8a54'], [0.5, '#f4b888'], [1, '#8c4421']]), 12, 0.28);
  line(ctx, 586, 540, 626, 486, '#cf7a46', 9);
  ctx.fillStyle = brassGrad(ctx, 616, 468, 646, 500);
  ellipsePath(ctx, 630, 482, f ? 7 : 18, f ? 11 : 18, 0.4);
  ctx.fill();
}

function drawCase3Luthier(ctx, f) {
  castShadow(ctx, 158, 224, 58, 126, 0.3);
  ctx.fillStyle = makeGrad(ctx, 98, 180, 204, 340, [[0, '#c25722'], [0.45, '#e27d35'], [1, '#6c260d']]);
  ellipsePath(ctx, 151, 226, 36, 42);
  ctx.fill();
  ellipsePath(ctx, 151, 298, 48, 52);
  ctx.fill();
  umberEdge(ctx, 1.4, 0.3);
  if (!f) {
    ctx.strokeStyle = '#f2e0b6';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(151, 298, 40, 44, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, 144, 118, 14, 88, '#472816');
  circle(ctx, f ? 161 : 141, 112, 13, '#b45120');
  umberEdge(ctx, 1.2, 0.28);

  rect(ctx, 278, 122, 16, 118, woodGrad(ctx, 274, 112, 298, 250, true));
  const pegCount = f ? 3 : 4;
  for (let i = 0; i < pegCount; i += 1) {
    const py = 142 + i * 16;
    const dir = i % 2 === 0 ? -1 : 1;
    rect(ctx, 286 + (dir < 0 ? -26 : 8), py - 3, 18, 6, '#2d2018');
    circle(ctx, 286 + dir * 27, py, 5.5, '#2d2018');
  }

  rect(ctx, 578, 292, 166, 16, woodGrad(ctx, 575, 290, 745, 310, false));
  for (const [vx, vh, col, stop] of [[615, 64, '#d88326', '#b38956'], [658, 74, '#2b7a68', f ? '#3876d4' : '#b38956'], [702, 58, '#9e2e2a', '#b38956']]) {
    rect(ctx, vx - 16, 292 - vh, 32, vh, col, 8, 0.28);
    rect(ctx, vx - 7, 292 - vh - 14, 14, 14, stop);
  }

  ctx.fillStyle = brassGrad(ctx, 686, 424, 726, 444);
  ellipsePath(ctx, 706, 434, 22, 8);
  ctx.fill();
  rect(ctx, 697, 392, 18, 40, '#f3e5c7');
  drawFlame(ctx, 706, 390, 0.92, f);

  ctx.save();
  ctx.translate(386, 456);
  ctx.rotate(-0.42);
  castShadow(ctx, 8, 22, 108, 62, 0.34);
  ctx.fillStyle = makeGrad(ctx, -100, -60, 100, 60, [[0, '#c86024'], [0.5, '#e88d3e'], [1, '#702a0d']]);
  ellipsePath(ctx, -40, 0, 56, 48);
  ctx.fill();
  ellipsePath(ctx, 42, 0, 66, 56);
  ctx.fill();
  umberEdge(ctx, 1.5, 0.3);
  ctx.strokeStyle = '#3b1e0f';
  ctx.lineWidth = 4;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    if (f) { ctx.moveTo(-12, side * 22); ctx.lineTo(28, side * 22); }
    else { ctx.moveTo(-14, side * 18); ctx.bezierCurveTo(-2, side * 34, 18, side * 10, 30, side * 26); }
    ctx.stroke();
  }
  ctx.restore();

  castShadow(ctx, 172, 558, 72, 50, 0.3);
  rect(ctx, 108, 496, 120, 104, '#f4e7cb', 5, 0.25);
  for (let ly = 518; ly <= 574; ly += 11) line(ctx, 122, ly, 214, ly, 'rgba(72, 52, 34, 0.45)', 1.4);
  labelText(ctx, f ? '𝄢' : '𝄞', 152, 548, 48, '#47301d');

  castShadow(ctx, 538, 574, 40, 16, 0.3);
  ctx.fillStyle = velvetGrad(ctx, 496, 538, 580, 586, 'crimson');
  ellipsePath(ctx, 538, 562, 36, 22);
  ctx.fill();
  if (f) rect(ctx, 518, 542, 40, 34, '#573017', 0, 0.26);
  else {
    circle(ctx, 538, 558, 21, '#e89d2b');
    umberEdge(ctx, 1.2, 0.26);
  }

  castShadow(ctx, 706, 608, 48, 16, 0.32);
  rect(ctx, 662, 574, 88, 30, brassGrad(ctx, 658, 566, 754, 606), 10, 0.28);
  const sg = silverGrad(ctx, 692, 536, 728, 586);
  poly(ctx, f ? [[698, 574], [718, 574], [726, 558], [706, 558]] : [[696, 574], [716, 574], [736, 536], [716, 536]], sg);
}

function drawCase4Scriptorium(ctx, f) {
  castShadow(ctx, 134, 326, 36, 10, 0.28);
  const wg = woodGrad(ctx, 104, 250, 164, 326, true);
  rect(ctx, 108, 252, 52, 8, wg);
  rect(ctx, 108, 318, 52, 8, wg);
  poly(ctx, [[116, 260], [152, 260], [134, 290], [152, 318], [116, 318], [134, 290]], 'rgba(224, 245, 255, 0.28)');
  poly(ctx, f ? [[120, 268], [148, 268], [134, 288]] : [[120, 318], [148, 318], [134, 298]], '#e5be69');

  const lCol = f ? '#c93a32' : '#2c5ba8';
  const rCol = f ? '#2c5ba8' : '#c93a32';
  for (const [mx, col] of [[656, lCol], [722, rCol]]) {
    castShadow(ctx, mx, 326, 28, 9, 0.28);
    ctx.fillStyle = '#c8bfb2';
    ctx.beginPath();
    ctx.arc(mx, 298, 26, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    umberEdge(ctx, 1.2, 0.25);
    ctx.fillStyle = col;
    ellipsePath(ctx, mx, 298, 20, 8);
    ctx.fill();
  }

  castShadow(ctx, 370, 428, 128, 32, 0.34);
  rect(ctx, 280, 304, 180, 134, '#efe1c1', 8, 0.28);
  rect(ctx, 302, 324, 72, 74, brassGrad(ctx, 302, 324, 384, 410), 6);
  labelText(ctx, f ? 'Ω' : 'A', 338, 362, 52, '#8b1e24');
  for (let ly = 332; ly <= 394; ly += 14) line(ctx, 388, ly, 444, ly, 'rgba(72, 50, 32, 0.45)', 2);

  rect(ctx, 516, 388, 44, 32, brassGrad(ctx, 514, 388, 562, 424), 8);
  ctx.strokeStyle = '#d9b561';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(536, 392);
  ctx.quadraticCurveTo(552, 334, 578, 284);
  ctx.stroke();
  ctx.fillStyle = f ? '#b33442' : '#256fa8';
  ellipsePath(ctx, 572, 294, 18, 26, 0.4);
  ctx.fill();
  drawGem(ctx, 572, 294, 7, f ? 'emerald' : 'amber');

  castShadow(ctx, 218, 466, 44, 20, 0.3);
  circle(ctx, 218, 448, 35, brassGrad(ctx, 182, 412, 254, 484));
  circle(ctx, 218, 448, 27, 'rgba(215, 245, 255, 0.52)');
  ctx.fillStyle = 'rgba(255, 252, 240, 0.8)';
  ellipsePath(ctx, f ? 228 : 206, f ? 456 : 438, 9, 5, -0.5);
  ctx.fill();

  drawBook(ctx, 672, 462, 118, 86, '#3b4e68', '#222d3d', 0.08);
  const bcg = brassGrad(ctx, 622, 452, 668, 474);
  if (f) rect(ctx, 614, 456, 30, 12, bcg);
  else {
    rect(ctx, 628, 456, 46, 12, bcg);
    circle(ctx, 666, 462, 8, bcg);
  }

  for (let i = 0; i < 2; i += 1) {
    const sy = 574 + i * 28;
    castShadow(ctx, 151, sy + 12, 66, 10, 0.28);
    rect(ctx, 88, sy - 11, 126, 22, '#efe0be', 10, 0.25);
    rect(ctx, 142, sy - 12, 16, 24, f ? '#a6282e' : '#dca842');
  }
  drawTassel(ctx, 420, 540, f ? 24 : 52, !f);
  drawWaxSeal(ctx, 622, 588, 16, 'crimson', false);
  circle(ctx, f ? 654 : 622, 588, 14, null, '#f2cc6e', 5);
}

function drawCase5FlemishSalon(ctx, f) {
  castShadow(ctx, 440, 186, 140, 110, 0.34);
  rect(ctx, 316, 82, 232, 174, brassGrad(ctx, 310, 74, 570, 270), 8);
  rect(ctx, 338, 104, 188, 130, '#252b34');
  ctx.fillStyle = '#b46f38';
  ellipsePath(ctx, 432, 178, 36, 26);
  ctx.fill();
  const fg = brassGrad(ctx, 514, 72, 558, 116);
  if (f) rect(ctx, 522, 82, 26, 26, fg);
  else {
    circle(ctx, 536, 95, 18, fg);
    drawGem(ctx, 536, 95, 6, 'ruby');
  }

  castShadow(ctx, 134, 424, 48, 12, 0.34);
  const mg = marbleGrad(ctx, 96, 266, 172, 420);
  poly(ctx, [[96, 420], [172, 420], [158, 368], [110, 368]], mg);
  ctx.fillStyle = mg;
  ellipsePath(ctx, 134, 318, 28, 36);
  ctx.fill();
  umberEdge(ctx, 1.3, 0.25);
  ctx.strokeStyle = f ? '#c99c45' : '#427f4e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(134, 304, 24, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();

  castShadow(ctx, 319, 432, 48, 12, 0.32);
  ctx.fillStyle = '#f2f5f8';
  ctx.beginPath();
  ctx.moveTo(298, 252);
  ctx.bezierCurveTo(268, 318, 276, 392, 296, 428);
  ctx.lineTo(342, 428);
  ctx.bezierCurveTo(362, 392, 370, 318, 340, 252);
  ctx.closePath();
  ctx.fill();
  umberEdge(ctx, 1.3, 0.26);
  if (f) {
    for (let y = 310; y <= 370; y += 24) rect(ctx, 284, y, 70, 10, '#2558a6');
  } else {
    circle(ctx, 319, 338, 26, '#2558a6');
    circle(ctx, 319, 338, 12, '#f2f5f8');
  }

  castShadow(ctx, 689, 432, 52, 12, 0.32);
  const cg = brassGrad(ctx, 646, 286, 732, 432);
  rect(ctx, 684, 320, 10, 106, cg);
  ctx.fillStyle = cg;
  ellipsePath(ctx, 689, 428, 32, 9);
  ctx.fill();
  ctx.strokeStyle = '#d8ae50';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(689, 334, 34, 0, Math.PI);
  ctx.stroke();
  for (const cx of [655, 689, 723]) {
    rect(ctx, cx - 5, 296, 10, 28, '#f3e7ce');
    if (!(f && cx === 689)) drawFlame(ctx, cx, 294, 0.72);
  }

  castShadow(ctx, 470, 444, 48, 14, 0.34);
  ctx.fillStyle = silverGrad(ctx, 430, 298, 510, 440);
  ctx.beginPath();
  ctx.moveTo(454, 304);
  ctx.bezierCurveTo(422, 348, 430, 412, 448, 440);
  ctx.lineTo(492, 440);
  ctx.bezierCurveTo(510, 412, 518, 348, 486, 304);
  ctx.closePath();
  ctx.fill();
  umberEdge(ctx, 1.3, 0.26);
  ctx.strokeStyle = '#cfd8e4';
  ctx.lineWidth = 5;
  ctx.beginPath();
  if (f) ctx.arc(432, 354, 22, Math.PI * 0.5, Math.PI * 1.5);
  else ctx.arc(508, 354, 22, -Math.PI * 0.5, Math.PI * 0.5);
  ctx.stroke();

  castShadow(ctx, 218, 560, 32, 10, 0.3);
  ctx.fillStyle = 'rgba(218, 240, 250, 0.28)';
  ctx.beginPath();
  ctx.arc(218, 492, 28, 0, Math.PI);
  ctx.lineTo(190, 466);
  ctx.lineTo(246, 466);
  ctx.closePath();
  ctx.fill();
  const fillTop = f ? 498 : 476;
  rect(ctx, 194, fillTop, 48, 518 - fillTop, '#8b1627');
  rect(ctx, 215, 518, 6, 36, '#dcebf2');
  ctx.fillStyle = '#dcebf2';
  ellipsePath(ctx, 218, 556, 22, 6);
  ctx.fill();

  castShadow(ctx, 403, 558, 56, 18, 0.3);
  ctx.fillStyle = silverGrad(ctx, 350, 520, 456, 562);
  ellipsePath(ctx, 403, 542, 52, 22);
  ctx.fill();
  circle(ctx, 403, 530, 23, '#f39224');
  const segs = f ? 4 : 6;
  ctx.fillStyle = '#ffd06b';
  for (let i = 0; i < segs; i += 1) {
    const a = (i / segs) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(403, 530);
    ctx.arc(403, 530, 18, a, a + 0.55);
    ctx.closePath();
    ctx.fill();
  }

  for (let i = 0; i < 11; i += 1) {
    const a = (i / 10) * Math.PI;
    circle(ctx, 571 - Math.cos(a) * 38, 502 + Math.sin(a) * 32, 6, '#f9f2e6');
    umberEdge(ctx, 0.9, 0.22);
  }
  if (!f) drawGem(ctx, 571, 546, 8, 'ruby');

  ctx.save();
  ctx.translate(706, 548);
  ctx.rotate(0.35);
  castShadow(ctx, 6, 18, 52, 34, 0.32);
  ctx.fillStyle = woodGrad(ctx, -45, -35, 45, 45, true);
  ellipsePath(ctx, 0, 10, 40, 46);
  ctx.fill();
  ctx.fillRect(-7, -76, 14, 52);
  umberEdge(ctx, 1.3, 0.28);
  circle(ctx, 0, 4, 14, '#2b1b12');
  for (let i = 0; i < (f ? 2 : 5); i += 1) line(ctx, -6 + i * 3, -68, -6 + i * 3, 36, '#f2deb6', 1);
  ctx.restore();
}

function drawCase6Orrery(ctx, f) {
  rect(ctx, 646, 92, 120, 98, '#18243a', 6);
  ctx.strokeStyle = '#c99c45';
  ctx.lineWidth = 3;
  ctx.stroke();
  for (let i = 0; i < 3; i += 1) {
    const lx = 674 + i * 32;
    if (i === 1 && f) {
      ctx.fillStyle = '#f4d986';
      ctx.beginPath();
      ctx.arc(lx, 140, 12, 0.4, Math.PI * 1.6);
      ctx.arc(lx + 6, 140, 10, Math.PI * 1.5, 0.5, true);
      ctx.fill();
    } else circle(ctx, lx, 140, 12, '#f4d986');
  }

  const px = f ? 98 : 122;
  line(ctx, 118, 120, px, 294, '#d5ab52', 2);
  poly(ctx, [[px - 14, 290], [px + 14, 290], [px, 326]], brassGrad(ctx, px - 14, 278, px + 14, 326));

  line(ctx, 269, 100, 269, 200, '#c99c45', 2);
  circle(ctx, 269, 252, 48, brassGrad(ctx, 218, 202, 320, 302));
  umberEdge(ctx, 1.3, 0.28);
  circle(ctx, 269, 252, 36, '#18243c');
  const ang = f ? -0.9 : 0.65;
  line(ctx, 269 - Math.cos(ang) * 34, 252 - Math.sin(ang) * 34, 269 + Math.cos(ang) * 34, 252 + Math.sin(ang) * 34, '#ffe08a', 4);

  // Brass Refractor Telescope shifted so objective lens cap sits dead inside (638, 294) hitbox
  ctx.save();
  ctx.translate(602, 314);
  ctx.rotate(-0.28);
  rect(ctx, -84, -14, 150, 28, brassGrad(ctx, -84, -14, 72, 18), 6, 0.26);
  if (f) rect(ctx, 56, 16, 18, 24, '#9e7428');
  else rect(ctx, 56, -17, 16, 34, '#d4a64a');
  ctx.restore();

  castShadow(ctx, 454, 524, 96, 18, 0.36);
  circle(ctx, 454, 412, 92, null, '#d4a648', 8);
  labelText(ctx, f ? 'VIII' : 'XII', 454, 340, 16, '#ffe392');
  circle(ctx, 454, 464, 22, brassGrad(ctx, 434, 444, 474, 484));
  ctx.strokeStyle = '#c89b44';
  ctx.lineWidth = 3;
  ellipsePath(ctx, 454, 476, 86, 26);
  ctx.stroke();
  drawGem(ctx, f ? 488 : 420, 476, 12, 'sapphire');

  castShadow(ctx, 151, 594, 52, 14, 0.34);
  rect(ctx, 142, 558, 18, 34, woodGrad(ctx, 126, 560, 176, 596, false));
  circle(ctx, 151, 514, 48, makeGrad(ctx, 102, 464, 200, 562, [[0, '#5a8f94'], [0.6, '#365f6b'], [1, '#1e3842']]));
  umberEdge(ctx, 1.3, 0.28);
  ctx.fillStyle = f ? '#52a379' : '#d8b467';
  ellipsePath(ctx, 154, 518, 22, 14, 0.2);
  ctx.fill();

  paintGlow(ctx, 706, 448, 76, f ? 'rgba(92, 224, 154, 0.42)' : 'rgba(255, 204, 102, 0.48)');
  rect(ctx, 682, 422, 48, 56, f ? '#38b577' : '#f2be52', 6);
  ctx.strokeStyle = '#c7973c';
  ctx.lineWidth = 4;
  ctx.stroke();

  castShadow(ctx, 302, 608, 52, 14, 0.3);
  ctx.strokeStyle = '#dfb559';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(302, 556, 46, 0.4, Math.PI - 0.4);
  ctx.stroke();
  line(ctx, 302, 556, f ? 334 : 272, 594, '#dfb559', 5);

  drawBook(ctx, 638, 578, 128, 86, '#323f5f', '#1c2438', 0.04);
  rect(ctx, 632, 588, 14, 44, f ? '#3b73c9' : '#b82e34');
}

function drawCase7TeaPavilion(ctx, f) {
  paintGlow(ctx, 134, 134, 84, 'rgba(255, 198, 112, 0.46)');
  ctx.fillStyle = makeGrad(ctx, 98, 88, 170, 178, [[0, '#ffe8b5'], [0.6, '#f29e4c'], [1, '#b84b28']]);
  ellipsePath(ctx, 134, 134, 38, 44);
  ctx.fill();
  umberEdge(ctx, 1.2, 0.24);
  drawTassel(ctx, 134, 178, f ? 16 : 38, false);

  castShadow(ctx, 676, 176, 54, 96, 0.3);
  rect(ctx, 628, 72, 88, 194, '#efe2c6', 0, 0.26);
  poly(ctx, [[638, 224], [664, 138], [692, 192], [708, 162], [708, 224]], '#475c58');
  rect(ctx, f ? 644 : 680, f ? 136 : 162, 18, 20, '#bd302d');

  castShadow(ctx, 286, 428, 48, 12, 0.32);
  ctx.fillStyle = '#f2f4f7';
  ctx.beginPath();
  ctx.moveTo(266, 260);
  ctx.bezierCurveTo(234, 316, 244, 392, 264, 424);
  ctx.lineTo(308, 424);
  ctx.bezierCurveTo(328, 392, 338, 316, 306, 260);
  ctx.closePath();
  ctx.fill();
  umberEdge(ctx, 1.2, 0.26);
  for (let i = 0; i < (f ? 2 : 3); i += 1) {
    const ty = 374 - i * 24;
    poly(ctx, [[266 + i * 4, ty], [306 - i * 4, ty], [286, ty - 16]], '#2d5ea6');
  }

  castShadow(ctx, 538, 418, 56, 12, 0.3);
  rect(ctx, 492, 394, 92, 24, '#2c4d69', 6);
  ctx.strokeStyle = '#523421';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(536, 396);
  ctx.quadraticCurveTo(516, 344, 546, 304);
  ctx.stroke();
  for (const [bx, by] of [[506, 326], [538, 298], [568, 320], [548, 336]]) {
    ctx.fillStyle = f ? '#fbf7ee' : '#f29cb4';
    ellipsePath(ctx, bx, by, 18, 14);
    ctx.fill();
    umberEdge(ctx, 1, 0.2);
  }

  castShadow(ctx, 706, 426, 34, 10, 0.28);
  ctx.fillStyle = makeGrad(ctx, 682, 384, 730, 426, [[0, '#72c299'], [1, '#26694a']]);
  ellipsePath(ctx, 706, 404, 24, 18);
  ctx.fill();
  ctx.strokeStyle = 'rgba(238, 242, 236, 0.52)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(706, 384);
  if (f) ctx.bezierCurveTo(682, 356, 728, 324, 686, 292);
  else ctx.bezierCurveTo(732, 356, 686, 324, 728, 292);
  ctx.stroke();

  castShadow(ctx, 403, 492, 46, 12, 0.3);
  ctx.fillStyle = makeGrad(ctx, 366, 428, 440, 492, [[0, '#9bd0b6'], [1, '#4c826a']]);
  ellipsePath(ctx, 403, 462, 36, 28);
  ctx.fill();
  umberEdge(ctx, 1.2, 0.26);
  if (f) rect(ctx, 391, 428, 24, 8, '#c5e4d4');
  else {
    ctx.fillStyle = '#c5e4d4';
    ellipsePath(ctx, 403, 426, 9, 11);
    ctx.fill();
  }

  castShadow(ctx, 554, 496, 26, 8, 0.28);
  ctx.fillStyle = '#f2ede2';
  ctx.beginPath();
  ctx.arc(554, 466, 22, 0, Math.PI);
  ctx.closePath();
  ctx.fill();
  if (!f) line(ctx, 532, 466, 576, 466, '#e5b84b', 3.5);

  castShadow(ctx, 218, 578, 72, 24, 0.34);
  rect(ctx, 152, 520, 132, 52, '#2d1c19', 12);
  ctx.strokeStyle = '#d3a548';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  for (const cx of f ? [218] : [192, 244]) {
    ctx.fillStyle = '#f2d37c';
    ellipsePath(ctx, cx, 548, 12, 7, -0.3);
    ctx.fill();
    rect(ctx, cx + 8, 532, 3, 14, '#f2d37c');
  }

  castShadow(ctx, 689, 594, 56, 16, 0.3);
  ctx.fillStyle = '#f4e6c7';
  ctx.beginPath();
  ctx.moveTo(689, 596);
  ctx.arc(689, 596, 56, Math.PI * 1.15, Math.PI * 1.85);
  ctx.closePath();
  ctx.fill();
  umberEdge(ctx, 1.2, 0.26);
  const ribs = f ? 4 : 7;
  for (let i = 0; i < ribs; i += 1) {
    const a = Math.PI * 1.2 + (i / (ribs - 1)) * (Math.PI * 0.6);
    line(ctx, 689, 596, 689 + Math.cos(a) * 54, 596 + Math.sin(a) * 54, '#7e552a', 1.6);
  }

  ctx.fillStyle = makeGrad(ctx, 336, 560, 538, 646, [[0, '#275966'], [1, '#16353e']]);
  ellipsePath(ctx, 437, 604, 102, 42);
  ctx.fill();
  ctx.strokeStyle = '#7e7568';
  ctx.lineWidth = 6;
  ctx.stroke();
  const kois = f ? [[408, 602], [464, 608]] : [[392, 604], [438, 594], [478, 610]];
  for (let i = 0; i < kois.length; i += 1) {
    ctx.fillStyle = i === 1 ? '#f5efe6' : '#ea7a38';
    ellipsePath(ctx, kois[i][0], kois[i][1], 16, 6, 0.25 * (i - 1));
    ctx.fill();
  }
}

function drawCase8Cartographer(ctx, f) {
  castShadow(ctx, 154, 146, 44, 44, 0.28);
  circle(ctx, 151, 140, 42, brassGrad(ctx, 110, 98, 192, 182));
  circle(ctx, 151, 140, 32, '#f2e8cf');
  line(ctx, 151, 140, f ? 174 : 128, 120, '#47301b', 2.6);

  circle(ctx, 420, 126, 44, brassGrad(ctx, 376, 80, 464, 170));
  circle(ctx, 420, 126, 33, '#1b2b36');
  const a = f ? -0.75 : 0.75;
  line(ctx, 420 - Math.cos(a) * 32, 126 - Math.sin(a) * 32, 420 + Math.cos(a) * 32, 126 + Math.sin(a) * 32, '#f0cb6f', 4);

  ctx.fillStyle = brassGrad(ctx, 670, 96, 742, 176);
  ctx.beginPath();
  ctx.moveTo(686, 106);
  ctx.quadraticCurveTo(676, 154, 666, 168);
  ctx.lineTo(746, 168);
  ctx.quadraticCurveTo(736, 154, 726, 106);
  ctx.closePath();
  ctx.fill();
  umberEdge(ctx, 1.2, 0.28);
  if (!f) circle(ctx, 706, 176, 8, brassGrad(ctx, 670, 96, 742, 176));

  const sg = brassGrad(ctx, 102, 286, 166, 386);
  rect(ctx, 104, 290, 60, 10, sg);
  rect(ctx, 104, 376, 60, 10, sg);
  rect(ctx, 116, 300, 36, 76, 'rgba(220, 245, 255, 0.35)');
  drawGem(ctx, 134, 295, 8.5, f ? 'emerald' : 'ruby');

  castShadow(ctx, 319, 344, 58, 12, 0.3);
  rect(ctx, 266, 282, 106, 52, 'rgba(182, 232, 235, 0.28)', 24, 0.26);
  rect(ctx, 298, 314, 44, 12, '#5a331d');
  rect(ctx, 306, 294, 12, 18, '#f4ebd4');
  rect(ctx, 322, 292, 12, 20, '#f4ebd4');
  poly(ctx, [[316, 278], [338, 284], [316, 291]], f ? '#22478f' : '#c92e36');

  castShadow(ctx, 655, 332, 64, 12, 0.3);
  for (let i = 0; i < (f ? 4 : 3); i += 1) {
    rect(ctx, 596 + i * 28, 296 + i * 2, 34, 24 - i * 4, brassGrad(ctx, 594 + i * 28, 294, 634 + i * 28, 322), 3, 0.25);
  }

  castShadow(ctx, 456, 514, 176, 98, 0.3);
  rect(ctx, 292, 356, 328, 206, '#ebdcba', 6, 0.26);
  const rx = 470; const ry = 398;
  const pts = f ? 4 : 8;
  for (let i = 0; i < pts; i += 1) {
    const ang = (i / pts) * Math.PI * 2;
    poly(ctx, [[rx, ry], [rx + Math.cos(ang - 0.18) * 10, ry + Math.sin(ang - 0.18) * 10], [rx + Math.cos(ang) * 32, ry + Math.sin(ang) * 32], [rx + Math.cos(ang + 0.18) * 10, ry + Math.sin(ang + 0.18) * 10]], '#9b3628');
  }
  ctx.strokeStyle = '#2d6870';
  ctx.lineWidth = 7;
  ctx.beginPath();
  for (let i = 0; i < (f ? 2 : 3); i += 1) ctx.arc(330 + i * 24, 518, 12, Math.PI, 0);
  ctx.stroke();

  const spread = f ? 44 : 20;
  line(ctx, 571, 480, 571 - spread, 550, '#e5be62', 5);
  line(ctx, 571, 480, 571 + spread, 550, '#e5be62', 5);
  circle(ctx, 571, 480, 7, '#c89b3b');

  rect(ctx, 94, 556, 114, 24, '#e8d7b2', 10, 0.24);
  rect(ctx, 142, 555, 16, 26, f ? '#dca93c' : '#2c7e58');
  rect(ctx, 376, 586, 122, 62, '#f2e4c2', 4, 0.26);
  drawWaxSeal(ctx, 437, 614, 14, 'crimson', !f);

  drawBook(ctx, 706, 574, 122, 86, '#5c3420', '#381e11', -0.05);
  rect(ctx, f ? 638 : 656, 568, f ? 26 : 44, 12, brassGrad(ctx, 646, 566, 702, 586));
}
