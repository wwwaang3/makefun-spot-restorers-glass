// Hero museum artifacts and semantic forgery renders for Wing III (Cases 9-12).

import {
  brassGrad, castShadow, circle, drawBook, drawFlame, drawGem, drawTassel,
  drawWaxSeal, ellipsePath, labelText, line, makeGrad, marbleGrad, paintGlow,
  poly, rect, silverGrad, umberEdge, velvetGrad, woodGrad,
} from './painter.js';

export function drawVaultProps(ctx, sceneId, isForgery) {
  const f = isForgery;
  if (sceneId === 9) drawCase9Alchemist(ctx, f);
  else if (sceneId === 10) drawCase10Treasury(ctx, f);
  else if (sceneId === 11) drawCase11OperaSalon(ctx, f);
  else if (sceneId === 12) drawCase12ClockworkVault(ctx, f);
}

function drawCase9Alchemist(ctx, f) {
  circle(ctx, 118, 114, 16, null, '#c89b44', 3);
  for (const kx of f ? [106, 130] : [100, 118, 136]) {
    const kg = brassGrad(ctx, kx - 5, 128, kx + 5, 186);
    rect(ctx, kx - 2.5, 128, 5, 48, kg);
    rect(ctx, kx - 2.5, 164, 10, 8, kg);
  }

  const heights = f ? [54, 34, 48] : [36, 56, 40];
  const cxList = [664, 706, 748];
  for (let i = 0; i < 3; i += 1) {
    rect(ctx, cxList[i] - 8, 182 - heights[i], 16, heights[i], '#efe0be');
    drawFlame(ctx, cxList[i], 180 - heights[i], 0.72);
  }

  rect(ctx, 88, 244, 162, 118, woodGrad(ctx, 84, 240, 256, 376, false), 6, 0.3);
  rect(ctx, 108, 276, 122, 38, brassGrad(ctx, 106, 274, 232, 316), 4);
  labelText(ctx, f ? 'MANDRAKE' : 'BELLADONNA', 169, 295, 14, '#2d1c10');

  castShadow(ctx, 655, 342, 36, 10, 0.3);
  ctx.fillStyle = marbleGrad(ctx, 622, 232, 688, 342);
  ellipsePath(ctx, 655, 292, 28, 44);
  ctx.fill();
  ellipsePath(ctx, 655, 248, 22, 20);
  ctx.fill();
  poly(ctx, [[636, 234], [644, 218], [650, 234]], '#cfc5b5');
  poly(ctx, [[674, 234], [666, 218], [660, 234]], '#cfc5b5');
  umberEdge(ctx, 1.2, 0.28);
  for (let row = 0; row < 3; row += 1) line(ctx, 642, 282 + row * 12, 668, 282 + row * 12, 'rgba(65, 52, 42, 0.25)', 1.6);
  drawGem(ctx, 646, 246, 6, f ? 'emerald' : 'amber');
  drawGem(ctx, 664, 246, 6, f ? 'emerald' : 'amber');

  paintGlow(ctx, 403, 316, 86, 'rgba(66, 212, 138, 0.36)');
  ctx.fillStyle = makeGrad(ctx, 354, 260, 452, 360, [[0, '#72f0b2'], [0.6, '#1f945c'], [1, '#0e472c']]);
  ellipsePath(ctx, 403, 326, 44, 34);
  ctx.fill();
  umberEdge(ctx, 1.4, 0.26);
  for (let i = 0; i < (f ? 3 : 4); i += 1) circle(ctx, 403, 254 + i * 12, 16, null, '#75e8af', 4.5);

  for (const dx of f ? [-10, 10] : [-14, 0, 14]) {
    line(ctx, 739, 336, 739 + dx, 412, '#5f7349', 2.5);
    ctx.fillStyle = '#9b6bc7';
    ellipsePath(ctx, 739 + dx, 406, 7, 15, dx * 0.02);
    ctx.fill();
  }

  rect(ctx, 180, 456, 112, 14, woodGrad(ctx, 178, 454, 294, 476, false));
  const phials = f ? ['#2a74c9', '#d88228', '#c73a48'] : ['#d88228', '#2a74c9', '#c73a48'];
  for (let i = 0; i < 3; i += 1) {
    const px = 202 + i * 34;
    rect(ctx, px - 10, 406, 20, 50, phials[i], 7, 0.26);
    rect(ctx, px - 5, 396, 10, 10, '#b48a54');
  }

  castShadow(ctx, 554, 474, 58, 12, 0.3);
  const sg = brassGrad(ctx, 504, 382, 604, 476);
  rect(ctx, 550, 392, 8, 78, sg);
  ctx.fillStyle = sg;
  ellipsePath(ctx, 554, 470, 32, 9);
  ctx.fill();
  ctx.save();
  ctx.translate(554, 396);
  ctx.rotate(f ? 0.22 : -0.04);
  ctx.fillRect(-46, -3, 92, 6);
  ctx.restore();
  rect(ctx, 496, 436, 36, 7, '#d4a648');
  rect(ctx, 576, f ? 446 : 436, 36, 7, '#d4a648');
  if (f) rect(ctx, 588, 432, 12, 14, '#ffe18c');

  castShadow(ctx, 386, 608, 66, 18, 0.38);
  paintGlow(ctx, 386, 488, 68, f ? 'rgba(202, 104, 240, 0.55)' : 'rgba(92, 232, 224, 0.55)');
  poly(ctx, [[334, 498], [438, 498], [422, 598], [350, 598]], brassGrad(ctx, 326, 492, 446, 606), 0.3);
  rect(ctx, 398, 456, 14, 52, '#cfc5b5');
  const studs = f ? 3 : 5;
  for (let i = 0; i < studs; i += 1) drawGem(ctx, 354 + (i / (studs - 1)) * 64, 582, 5.5, 'amber');

  castShadow(ctx, 118, 624, 60, 16, 0.36);
  rect(ctx, 66, 524, 104, 96, woodGrad(ctx, 64, 520, 172, 624, true), 5, 0.3);
  labelText(ctx, f ? 'VII' : 'XII', 118, 572, 30, '#efe1bd');

  ctx.fillStyle = brassGrad(ctx, 512, 560, 596, 644);
  ellipsePath(ctx, 554, 602, 42, 34);
  ctx.fill();
  const sides = f ? 3 : 6;
  const pts = [];
  for (let i = 0; i < sides; i += 1) {
    const a = (i / sides) * Math.PI * 2 - Math.PI / 2;
    pts.push([554 + Math.cos(a) * 24, 602 + Math.sin(a) * 20]);
  }
  poly(ctx, pts, null);
  ctx.strokeStyle = '#3b2412';
  ctx.lineWidth = 3;
  ctx.stroke();

  drawBook(ctx, 706, 560, 118, 86, '#6e1e26', '#3d0e13', 0.06);
  rect(ctx, 654, 552, 30, 16, brassGrad(ctx, 648, 548, 686, 574));
  if (!f) drawGem(ctx, 670, 560, 6, 'ruby');
}

function drawCase10Treasury(ctx, f) {
  paintGlow(ctx, 420, 74, 116, 'rgba(255, 240, 198, 0.4)');
  rect(ctx, 358, 52, 124, 8, brassGrad(ctx, 354, 34, 486, 78));
  for (const dx of f ? [376, 420, 464] : [368, 394, 420, 446, 472]) {
    poly(ctx, [[dx, 60], [dx + 8, 84], [dx, 108], [dx - 8, 84]], 'rgba(220, 246, 255, 0.75)', 0.22);
  }

  castShadow(ctx, 218, 356, 36, 10, 0.3);
  const bg = brassGrad(ctx, 200, 326, 236, 354);
  rect(ctx, 212, 328, 12, 22, bg);
  ctx.fillStyle = bg;
  ellipsePath(ctx, 218, 350, 22, 7);
  ctx.fill();
  ctx.fillStyle = '#25589e';
  ellipsePath(ctx, 218, 290, 28, 38);
  ctx.fill();
  umberEdge(ctx, 1.3, 0.26);
  if (f) {
    line(ctx, 192, 274, 244, 274, '#f2cc6e', 2.4);
    line(ctx, 192, 306, 244, 306, '#f2cc6e', 2.4);
  } else {
    line(ctx, 196, 272, 240, 308, '#f2cc6e', 2.4);
    line(ctx, 240, 272, 196, 308, '#f2cc6e', 2.4);
  }

  poly(ctx, [[384, 372], [400, 290], [440, 290], [456, 372]], velvetGrad(ctx, 376, 272, 464, 376, 'sapphire'));
  poly(ctx, [[382, 286], [394, 252], [408, 270], [420, 238], [432, 270], [446, 252], [458, 286]], silverGrad(ctx, 376, 240, 464, 286), 0.26);
  drawGem(ctx, 420, 264, 9, f ? 'emerald' : 'ruby');

  ctx.fillStyle = velvetGrad(ctx, 576, 250, 668, 356, 'crimson');
  ellipsePath(ctx, 622, 298, 40, 48);
  ctx.fill();
  for (let i = 0; i < 9; i += 1) {
    const a = (i / 8) * Math.PI;
    circle(ctx, 622 - Math.cos(a) * 32, 278 + Math.sin(a) * 26, 5.5, '#fbf3e8');
  }
  drawGem(ctx, 622, 304, 9.5, 'sapphire', f ? 'round' : 'oct');
  if (!f) circle(ctx, 622, 323, 6.5, '#fbf3e8');

  rect(ctx, 735, 326, 8, 92, '#2d1c16');
  drawGem(ctx, 739, 356, 13, 'emerald', 'oct');
  if (!f) {
    ctx.fillStyle = '#fcf4e4';
    ellipsePath(ctx, 739, 382, 6, 9);
    ctx.fill();
  }

  ctx.fillStyle = brassGrad(ctx, 88, 354, 148, 430);
  ellipsePath(ctx, 118, 392, 28, 36);
  ctx.fill();
  ctx.fillStyle = '#b4484e';
  ellipsePath(ctx, 118, 392, 22, 28);
  ctx.fill();
  ctx.save();
  ctx.translate(118, 392);
  if (f) ctx.scale(-1, 1);
  ctx.fillStyle = '#faeadd';
  ellipsePath(ctx, -2, -2, 10, 14);
  ctx.fill();
  poly(ctx, [[6, -6], [13, -1], [6, 4]], '#faeadd');
  ctx.restore();

  castShadow(ctx, 319, 464, 42, 12, 0.3);
  circle(ctx, 319, 434, 38, brassGrad(ctx, 280, 394, 358, 474));
  circle(ctx, 319, 434, 28, '#f5ecd4');
  poly(ctx, f ? [[319, 434], [298, 452], [312, 426]] : [[319, 434], [340, 416], [326, 442]], '#b62a2e');

  rect(ctx, 492, 404, 92, 58, velvetGrad(ctx, 492, 404, 584, 462, 'sapphire'), 8);
  drawGem(ctx, 518, 434, 13, 'sapphire', f ? 'round' : 'oct');
  drawGem(ctx, 558, 434, 13, 'sapphire', f ? 'round' : 'oct');

  ctx.save();
  ctx.translate(689, 504);
  ctx.rotate(-0.35);
  castShadow(ctx, 4, 14, 42, 64, 0.3);
  const sg = silverGrad(ctx, -38, -50, 38, 92);
  rect(ctx, -7, 26, 14, 56, sg);
  ctx.fillStyle = sg;
  ellipsePath(ctx, 0, -10, 34, 42);
  ctx.fill();
  umberEdge(ctx, 1.3, 0.28);
  if (!f) labelText(ctx, 'R', 0, -10, 26, '#3f4752');
  ctx.restore();

  rect(ctx, 88, 542, 108, 68, velvetGrad(ctx, 88, 542, 196, 610, 'crimson'), 12, 0.28);
  if (!f) drawTassel(ctx, 130, 590, 28, true);

  rect(ctx, 252, 554, 68, 62, '#2b181c', 8);
  circle(ctx, 286, 588, 20, null, '#ebc466', 7);
  drawGem(ctx, 286, 568, 9, f ? 'amber' : 'ruby');

  ctx.save();
  ctx.translate(454, 588);
  ctx.rotate(f ? 2.4 : -0.4);
  rect(ctx, 18, -7, 46, 14, '#f2e8d2', 6);
  circle(ctx, -4, 0, 24, brassGrad(ctx, -26, -26, 24, 24));
  circle(ctx, -4, 0, 17, 'rgba(215, 246, 255, 0.65)');
  ctx.restore();

  const kg = brassGrad(ctx, 566, 574, 678, 630);
  rect(ctx, 574, 598, 66, 8, kg);
  rect(ctx, 574, 604, 14, 14, kg);
  if (f) {
    circle(ctx, 646, 594, 11, kg);
    circle(ctx, 646, 610, 11, kg);
  } else circle(ctx, 650, 602, 16, kg);
}

function drawCase11OperaSalon(ctx, f) {
  rect(ctx, 344, 88, 152, 8, brassGrad(ctx, 336, 44, 504, 110));
  const arms = [352, 396, 444, 488];
  for (let i = 0; i < arms.length; i += 1) {
    rect(ctx, arms[i] - 5, 68, 10, 20, '#f5e9ce');
    if (!(f && i === 2)) drawFlame(ctx, arms[i], 66, 0.72);
  }

  rect(ctx, 658, 110, 96, 118, brassGrad(ctx, 654, 106, 758, 234), 6);
  rect(ctx, 670, 122, 72, 94, '#293242');
  ctx.fillStyle = '#f2ceb4';
  ellipsePath(ctx, 706, 156, 16, 20);
  ctx.fill();
  drawGem(ctx, 706, 194, 8, f ? 'ruby' : 'emerald');

  // Vanity mirror w/ prominent top-crown bulb at (403, 172) inside c11-bulbs hitbox!
  rect(ctx, 296, 152, 214, 220, brassGrad(ctx, 290, 146, 516, 378), 90);
  rect(ctx, 314, 170, 178, 186, makeGrad(ctx, 316, 172, 490, 354, [[0, '#728296'], [0.5, '#b8cad6'], [1, '#4c5a69']]), 74);
  const bulbs = [[324, 228], [362, 176], [403, 168], [444, 176], [482, 228]];
  for (let i = 0; i < bulbs.length; i += 1) {
    const [bx, by] = bulbs[i];
    const lit = !(f && i === 2);
    if (lit) paintGlow(ctx, bx, by, 28, 'rgba(255, 224, 142, 0.62)');
    circle(ctx, bx, by, 10, lit ? '#fff2b6' : '#585046');
  }

  castShadow(ctx, 218, 422, 40, 12, 0.3);
  ctx.fillStyle = silverGrad(ctx, 182, 366, 254, 420);
  ellipsePath(ctx, 218, 392, 34, 26);
  ctx.fill();
  umberEdge(ctx, 1.2, 0.26);
  labelText(ctx, f ? '★' : '♫', 218, 392, 20, '#474f5c');

  castShadow(ctx, 403, 444, 52, 12, 0.3);
  ctx.fillStyle = f ? '#b32836' : '#e2b54f';
  ctx.beginPath();
  ctx.moveTo(432, 398);
  ctx.quadraticCurveTo(464, 336, 486, 306);
  ctx.quadraticCurveTo(446, 338, 424, 394);
  ctx.closePath();
  ctx.fill();
  rect(ctx, 356, 390, 94, 38, '#f2e4c7', 16, 0.28);
  ctx.fillStyle = '#251a14';
  ellipsePath(ctx, 382, 409, 12, 7);
  ctx.fill();
  ellipsePath(ctx, 424, 409, 12, 7);
  ctx.fill();

  castShadow(ctx, 588, 428, 34, 10, 0.28);
  rect(ctx, 566, 376, 42, 48, 'rgba(225, 246, 255, 0.56)', 10, 0.24);
  ctx.fillStyle = f ? '#289999' : '#d65e84';
  ellipsePath(ctx, 622, 372, 15, 13);
  ctx.fill();

  rect(ctx, 688, 350, 68, 22, '#75381b', 8);
  const teeth = f ? 4 : 6;
  for (let i = 0; i < teeth; i += 1) rect(ctx, 694 + (i / (teeth - 1)) * 52, 372, 4, 34, '#75381b');
  drawGem(ctx, 722, 361, 6, 'amber');

  rect(ctx, 98, 486, 30, 34, '#f7efe0', 8);
  rect(ctx, 138, 486, 30, 34, '#f7efe0', 8);
  const og = brassGrad(ctx, 128, 496, 174, 540);
  rect(ctx, 128, 498, 10, 8, og);
  rect(ctx, f ? 168 : 90, 494, 8, 48, og);

  rect(ctx, 258, 512, 88, 36, '#f5ecda', 12, 0.24);
  if (!f) {
    ctx.fillStyle = '#d14c6c';
    ellipsePath(ctx, 286, 530, 12, 7, 0.3);
    ctx.fill();
    ellipsePath(ctx, 304, 530, 12, 7, -0.3);
    ctx.fill();
  }

  rect(ctx, 434, 502, 106, 90, '#f3e5c5', 4, 0.26);
  labelText(ctx, f ? 'ACT III' : 'ACT I', 487, 544, 21, '#6f1e24');

  poly(ctx, [[662, 536], [716, 536], [689, 588]], f ? '#7b43b8' : '#e3be62');
  for (const [rx, ry] of [[672, 524], [689, 516], [706, 524]]) circle(ctx, rx, ry, 12.5, '#b82838');

  // Music box shifted slightly left so key sits cleanly inside (202, 616) hitbox
  drawBook(ctx, 174, 612, 96, 56, '#381e1c', '#1e0f0e', 0);
  const mkg = brassGrad(ctx, 214, 600, 258, 632);
  const kx = f ? 236 : 220;
  rect(ctx, kx, 608, 18, 6, mkg);
  circle(ctx, kx + 18, 611, 8, mkg);

  ctx.fillStyle = '#f2c8ce';
  ellipsePath(ctx, 605, 634, 52, 16);
  ctx.fill();
  umberEdge(ctx, 1.1, 0.24);
  if (f) {
    ctx.fillStyle = '#e7b854';
    ellipsePath(ctx, 628, 626, 13, 9);
    ctx.fill();
  } else rect(ctx, 616, 616, 22, 18, '#f8fbff');
}

function drawCase12ClockworkVault(ctx, f) {
  circle(ctx, 706, 154, 42, brassGrad(ctx, 664, 112, 748, 196));
  circle(ctx, 706, 154, 32, '#f2e8d0');
  line(ctx, 706, 154, f ? 682 : 730, 134, '#3e2715', 3);

  const ag = brassGrad(ctx, 198, 204, 272, 286);
  circle(ctx, 235, 248, 36, ag);
  if (f) {
    circle(ctx, 227, 206, 7, ag);
    circle(ctx, 243, 206, 7, ag);
    circle(ctx, 235, 198, 7, ag);
  } else poly(ctx, [[222, 212], [235, 192], [248, 212]], ag);

  rect(ctx, 574, 242, 96, 108, silverGrad(ctx, 568, 238, 676, 350), 10, 0.3);
  const khg = brassGrad(ctx, 606, 272, 638, 326);
  if (f) rect(ctx, 608, 276, 28, 42, khg);
  else {
    circle(ctx, 622, 286, 11, khg);
    poly(ctx, [[616, 292], [628, 292], [632, 320], [612, 320]], khg);
  }

  circle(ctx, 420, 308, 64, brassGrad(ctx, 354, 242, 486, 374));
  circle(ctx, 420, 308, 50, '#18243a');
  const zAng = f ? 0.5 : -2.2;
  line(ctx, 420, 308, 420 + Math.cos(zAng) * 42, 308 + Math.sin(zAng) * 42, '#ffd978', 4);

  for (const [cx, h] of [[96, f ? 54 : 84], [140, f ? 84 : 54]]) {
    const cg = brassGrad(ctx, cx - 12, 434 - h, cx + 12, 436);
    rect(ctx, cx - 5, 434 - h, 10, h, cg);
    ctx.fillStyle = cg;
    ellipsePath(ctx, cx, 434, 16, 6);
    ctx.fill();
    drawFlame(ctx, cx, 430 - h, 0.76);
  }

  castShadow(ctx, 302, 474, 48, 12, 0.3);
  rect(ctx, 260, 446, 84, 28, brassGrad(ctx, 258, 444, 346, 474), 5);
  ctx.fillStyle = '#e7c165';
  ellipsePath(ctx, 302, 430, 20, 14);
  ctx.fill();
  circle(ctx, 322, 418, 9, '#e7c165');
  ctx.fillStyle = '#d19b38';
  ellipsePath(ctx, 294, f ? 406 : 430, 18, 9, f ? -0.8 : 0.1);
  ctx.fill();

  castShadow(ctx, 554, 478, 62, 14, 0.3);
  rect(ctx, 498, 426, 112, 52, woodGrad(ctx, 496, 424, 612, 480, true), 6);
  rect(ctx, 528, 440, 66, 22, brassGrad(ctx, 524, 438, 594, 464), 6);
  if (!f) drawGem(ctx, 514, 451, 8.5, 'ruby');

  drawBook(ctx, 151, 588, 116, 84, '#701d27', '#3c0c12', -0.04);
  labelText(ctx, f ? 'IX' : 'IV', 151, 586, 26, '#f5d682');

  castShadow(ctx, 353, 608, 48, 16, 0.32);
  circle(ctx, 353, 588, 43, brassGrad(ctx, 308, 544, 398, 632));
  circle(ctx, 353, 588, 33, '#202632');
  const tb = f ? 0.78 : 0;
  line(ctx, 353 - Math.cos(tb) * 32, 588 - Math.sin(tb) * 32, 353 + Math.cos(tb) * 32, 588 + Math.sin(tb) * 32, '#f2cc6f', 6);

  rect(ctx, 494, 548, 88, 80, woodGrad(ctx, 492, 546, 584, 628, false), 10);
  circle(ctx, 538, 588, 28, null, '#e5be62', 5);
  circle(ctx, 538, 588, 18, '#f4ebd4');
  line(ctx, 538, 588, f ? 524 : 552, 578, '#47301b', 2.5);

  rect(ctx, 646, 566, 120, 72, '#f0e2c0', 5, 0.26);
  drawWaxSeal(ctx, 706, 598, 15, f ? 'sapphire' : 'crimson', true);
}
