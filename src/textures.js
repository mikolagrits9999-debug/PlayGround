import * as THREE from 'three';

/* Детерминированный генератор — текстуры всегда выглядят одинаково. */
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeCanvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  return c;
}

export function canvasTexture(canvas, { srgb = true, repeat = true, anisotropy = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
  }
  t.anisotropy = anisotropy;
  t.needsUpdate = true;
  return t;
}

/* Рисует элемент с обёрткой по краям, чтобы текстура оставалась бесшовной. */
function wrapped(ctx, size, x, y, draw, pad = 80) {
  for (const dx of [-size, 0, size]) {
    for (const dy of [-size, 0, size]) {
      const px = x + dx;
      const py = y + dy;
      if (px < -pad || px > size + pad || py < -pad || py > size + pad) continue;
      ctx.save();
      ctx.translate(px, py);
      draw(ctx);
      ctx.restore();
    }
  }
}

function addPixelNoise(ctx, size, rand, amount = 12, alpha = 1) {
  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rand() - 0.5) * amount * 2;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
    if (alpha !== 1) d[i + 3] = Math.round(d[i + 3] * alpha);
  }
  ctx.putImageData(img, 0, 0);
}

function crack(ctx, rand, x, y, len, width = 1.2, color = 'rgba(20,16,12,0.55)') {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x, y);
  let cx = x;
  let cy = y;
  const seg = Math.max(4, Math.floor(len / 12));
  for (let i = 0; i < seg; i++) {
    cx += (rand() - 0.5) * 22;
    cy += len / seg;
    ctx.lineTo(cx, cy);
    if (rand() > 0.66) {
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + (rand() - 0.5) * 26, cy + rand() * 16);
      ctx.moveTo(cx, cy);
    }
  }
  ctx.stroke();
}

function makePlaster() {
  const S = 512;
  const rand = rng(101);
  return makeCanvas(S, S, (ctx) => {
    ctx.fillStyle = '#817b6c';
    ctx.fillRect(0, 0, S, S);
    addPixelNoise(ctx, S, rand, 11);
    // Крупные пятна сырости.
    for (let i = 0; i < 14; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const r = 30 + rand() * 95;
      const dark = rand() > 0.35;
      wrapped(ctx, S, x, y, (c) => {
        const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
        g.addColorStop(0, dark ? 'rgba(45,39,28,0.24)' : 'rgba(170,150,106,0.16)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = g;
        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);
        c.fill();
      }, 100);
    }
    // Потёки сверху.
    for (let i = 0; i < 18; i++) {
      const x = rand() * S;
      const len = 40 + rand() * 150;
      wrapped(ctx, S, x, (rand() - 0.5) * 160, (c) => {
        const g = c.createLinearGradient(0, 0, 0, len);
        g.addColorStop(0, 'rgba(40,33,22,0.3)');
        g.addColorStop(1, 'rgba(40,33,22,0)');
        c.fillStyle = g;
        c.fillRect(-1.5 - rand() * 3, 0, 3 + rand() * 5, len);
      }, 180);
    }
    // Трещины и сколы.
    for (let i = 0; i < 10; i++) {
      const x = rand() * S;
      const y = rand() * S;
      wrapped(ctx, S, x, y, (c) => crack(c, rand, 0, 0, 40 + rand() * 80, 0.9 + rand() * 0.8), 60);
    }
    for (let i = 0; i < 34; i++) {
      const x = rand() * S;
      const y = rand() * S;
      wrapped(ctx, S, x, y, (c) => {
        c.fillStyle = rand() > 0.5 ? 'rgba(35,30,23,0.4)' : 'rgba(172,162,140,0.25)';
        c.beginPath();
        c.ellipse(0, 0, 2 + rand() * 7, 1 + rand() * 3, rand() * 3, 0, Math.PI * 2);
        c.fill();
      }, 20);
    }
    // Грязь у нижней кромки (пригодится на стенах).
    const g = ctx.createLinearGradient(0, S * 0.72, 0, S);
    g.addColorStop(0, 'rgba(20,17,12,0)');
    g.addColorStop(1, 'rgba(20,17,12,0.32)');
    ctx.fillStyle = g;
    ctx.fillRect(0, S * 0.72, S, S * 0.28);
  });
}

function makeGreenPanel() {
  const S = 512;
  const rand = rng(202);
  return makeCanvas(S, S, (ctx) => {
    ctx.fillStyle = '#274035';
    ctx.fillRect(0, 0, S, S);
    addPixelNoise(ctx, S, rand, 7);
    const cols = 4;
    const w = S / cols;
    for (let i = 0; i < cols; i++) {
      const x = i * w;
      ctx.fillStyle = 'rgba(255,255,255,0.035)';
      ctx.fillRect(x + 2, 0, 5, S);
      ctx.fillStyle = 'rgba(8,10,9,0.55)';
      ctx.fillRect(x, 0, 3, S);
      const g = ctx.createLinearGradient(x, 0, x + w, 0);
      g.addColorStop(0, 'rgba(0,0,0,0.16)');
      g.addColorStop(0.5, 'rgba(255,255,255,0.04)');
      g.addColorStop(1, 'rgba(0,0,0,0.2)');
      ctx.fillStyle = g;
      ctx.fillRect(x + 3, 0, w - 3, S);
    }
    // Отслоившаяся краска.
    for (let i = 0; i < 16; i++) {
      const x = rand() * S;
      const y = 120 + rand() * 370;
      const rw = 6 + rand() * 26;
      const rh = 12 + rand() * 58;
      wrapped(ctx, S, x, y, (c) => {
        c.fillStyle = 'rgba(107,95,75,0.55)';
        c.beginPath();
        c.ellipse(0, 0, rw, rh, (rand() - 0.5) * 0.5, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = 'rgba(20,22,18,0.36)';
        c.beginPath();
        c.ellipse(rw * 0.2, rh * 0.3, rw * 0.72, rh * 0.72, 0, 0, Math.PI * 2);
        c.fill();
      }, 70);
    }
    // Царапины и потёртости.
    for (let i = 0; i < 42; i++) {
      const x = rand() * S;
      const y = 180 + rand() * 330;
      const len = 8 + rand() * 46;
      wrapped(ctx, S, x, y, (c) => {
        c.strokeStyle = rand() > 0.45 ? 'rgba(190,175,140,0.23)' : 'rgba(10,14,11,0.38)';
        c.lineWidth = 0.8 + rand() * 1.4;
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo((rand() - 0.5) * 14, len);
        c.stroke();
      }, 60);
    }
    const g = ctx.createLinearGradient(0, S * 0.72, 0, S);
    g.addColorStop(0, 'rgba(10,10,8,0)');
    g.addColorStop(1, 'rgba(10,10,8,0.5)');
    ctx.fillStyle = g;
    ctx.fillRect(0, S * 0.72, S, S * 0.28);
  });
}

function makeLino() {
  const S = 512;
  const rand = rng(303);
  return makeCanvas(S, S, (ctx) => {
    // В одном тайле 2×2 плитки линолеума.
    const t = S / 2;
    const tones = ['#4e3d2c', '#564431', '#48382a', '#51402f'];
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 2; j++) {
        ctx.fillStyle = tones[i * 2 + j];
        ctx.fillRect(i * t, j * t, t, t);
      }
    }
    // Крапчатый рисунок терраццо.
    for (let i = 0; i < 2600; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const light = rand() > 0.52;
      ctx.fillStyle = light ? `rgba(190,160,110,${0.08 + rand() * 0.17})` : `rgba(20,15,10,${0.1 + rand() * 0.2})`;
      ctx.beginPath();
      ctx.ellipse(x, y, 0.8 + rand() * 3.2, 0.5 + rand() * 1.8, rand() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    // Швы.
    ctx.strokeStyle = 'rgba(12,10,8,0.6)';
    ctx.lineWidth = 3;
    for (const p of [0, t, S]) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, S);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(S, p);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(190,170,130,0.09)';
    ctx.lineWidth = 1;
    for (const p of [3, t + 3]) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, S);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(S, p);
      ctx.stroke();
    }
    // Потёртости и царапины.
    for (let i = 0; i < 38; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const len = 16 + rand() * 80;
      ctx.strokeStyle = `rgba(210,186,140,${0.05 + rand() * 0.1})`;
      ctx.lineWidth = 0.7 + rand();
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + len * 0.5, y + (rand() - 0.5) * 16, x + len, y + (rand() - 0.5) * 20);
      ctx.stroke();
    }
    for (let i = 0; i < 12; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const r = 20 + rand() * 60;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(10,8,6,0.26)');
      g.addColorStop(1, 'rgba(10,8,6,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    addPixelNoise(ctx, S, rand, 6);
  });
}

function makeWoodFloor() {
  const S = 512;
  const rand = rng(404);
  return makeCanvas(S, S, (ctx) => {
    ctx.fillStyle = '#4b3222';
    ctx.fillRect(0, 0, S, S);
    const rows = 6;
    const h = S / rows;
    for (let r = 0; r < rows; r++) {
      const y = r * h;
      const tone = 0.86 + rand() * 0.28;
      ctx.fillStyle = `rgb(${Math.round(79 * tone)},${Math.round(52 * tone)},${Math.round(34 * tone)})`;
      ctx.fillRect(0, y, S, h);
      // Смещение стыка досок.
      const seam = rand() * S;
      for (const sx of [seam, seam + S / 2]) {
        ctx.fillStyle = 'rgba(15,10,7,0.58)';
        ctx.fillRect(sx % S, y, 2, h);
      }
      // Продольные волокна.
      for (let i = 0; i < 26; i++) {
        const gy = y + rand() * h;
        const gx = rand() * S;
        const len = 35 + rand() * 180;
        ctx.strokeStyle = rand() > 0.5 ? 'rgba(25,15,8,0.26)' : 'rgba(160,112,72,0.15)';
        ctx.lineWidth = 0.6 + rand() * 1.6;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.bezierCurveTo(gx + len * 0.3, gy + (rand() - 0.5) * 5, gx + len * 0.7, gy + (rand() - 0.5) * 5, gx + len, gy + (rand() - 0.5) * 3);
        ctx.stroke();
      }
      // Тёмные швы между досками.
      ctx.fillStyle = 'rgba(8,6,5,0.68)';
      ctx.fillRect(0, y, S, 2.5);
      ctx.fillStyle = 'rgba(200,160,110,0.07)';
      ctx.fillRect(0, y + 2.5, S, 1.5);
    }
    // Потёртые пятна.
    for (let i = 0; i < 9; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const r = 30 + rand() * 80;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(15,10,6,0.22)');
      g.addColorStop(1, 'rgba(15,10,6,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    addPixelNoise(ctx, S, rand, 7);
  });
}

function makeConcrete() {
  const S = 512;
  const rand = rng(505);
  return makeCanvas(S, S, (ctx) => {
    ctx.fillStyle = '#5c5d58';
    ctx.fillRect(0, 0, S, S);
    addPixelNoise(ctx, S, rand, 14);
    for (let i = 0; i < 24; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const r = 24 + rand() * 85;
      wrapped(ctx, S, x, y, (c) => {
        const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
        g.addColorStop(0, rand() > 0.5 ? 'rgba(20,20,18,0.3)' : 'rgba(145,140,125,0.16)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = g;
        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);
        c.fill();
      }, 90);
    }
    for (let i = 0; i < 8; i++) {
      const x = rand() * S;
      const y = rand() * S;
      wrapped(ctx, S, x, y, (c) => crack(c, rand, 0, 0, 50 + rand() * 90, 1 + rand(), 'rgba(15,15,13,0.5)'), 70);
    }
    // Масляные пятна.
    for (let i = 0; i < 5; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const r = 22 + rand() * 42;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(8,8,7,0.45)');
      g.addColorStop(0.7, 'rgba(8,8,7,0.16)');
      g.addColorStop(1, 'rgba(8,8,7,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
  });
}

function makeCeiling() {
  const S = 512;
  const rand = rng(606);
  return makeCanvas(S, S, (ctx) => {
    ctx.fillStyle = '#8d897c';
    ctx.fillRect(0, 0, S, S);
    addPixelNoise(ctx, S, rand, 9);
    // Плиты 2×2.
    ctx.strokeStyle = 'rgba(25,22,18,0.5)';
    ctx.lineWidth = 4;
    for (const p of [2, S / 2, S - 2]) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, S);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(S, p);
      ctx.stroke();
    }
    for (let i = 0; i < 6; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const r = 28 + rand() * 70;
      wrapped(ctx, S, x, y, (c) => {
        const g = c.createRadialGradient(0, 0, 4, 0, 0, r);
        g.addColorStop(0, 'rgba(84,62,34,0.38)');
        g.addColorStop(0.72, 'rgba(84,62,34,0.22)');
        g.addColorStop(1, 'rgba(84,62,34,0)');
        c.fillStyle = g;
        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = 'rgba(50,36,20,0.3)';
        c.lineWidth = 1.5;
        c.beginPath();
        c.arc(0, 0, r * 0.72, 0, Math.PI * 2);
        c.stroke();
      }, 80);
    }
    for (let i = 0; i < 14; i++) {
      const x = rand() * S;
      const y = rand() * S;
      ctx.fillStyle = 'rgba(30,26,21,0.28)';
      ctx.beginPath();
      ctx.arc(x, y, 1.5 + rand() * 4, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

function makeWood(base = [75, 47, 30], seed = 707) {
  const S = 256;
  const rand = rng(seed);
  return makeCanvas(S, S, (ctx) => {
    ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
    ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 120; i++) {
      const x = rand() * S;
      const w = 0.5 + rand() * 2;
      ctx.strokeStyle = rand() > 0.45 ? 'rgba(20,10,5,0.3)' : 'rgba(170,120,75,0.13)';
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x + (rand() - 0.5) * 16, S * 0.33, x + (rand() - 0.5) * 16, S * 0.66, x + (rand() - 0.5) * 8, S);
      ctx.stroke();
    }
    for (let i = 0; i < 4; i++) {
      const x = rand() * S;
      const y = rand() * S;
      ctx.strokeStyle = 'rgba(20,12,7,0.35)';
      ctx.lineWidth = 1.5;
      for (let k = 1; k < 4; k++) {
        ctx.beginPath();
        ctx.ellipse(x, y, 4 + k * 3, 2 + k * 2.2, 0.4, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    addPixelNoise(ctx, S, rand, 8);
  });
}

function makeMetal(base = '#454d48', rust = false, seed = 808) {
  const S = 256;
  const rand = rng(seed);
  return makeCanvas(S, S, (ctx) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, S, S);
    addPixelNoise(ctx, S, rand, 8);
    for (let i = 0; i < 22; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const len = 15 + rand() * 100;
      ctx.strokeStyle = rand() > 0.5 ? 'rgba(210,210,200,0.1)' : 'rgba(10,12,10,0.28)';
      ctx.lineWidth = 0.5 + rand();
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rand() - 0.5) * 20, y + len);
      ctx.stroke();
    }
    if (rust) {
      for (let i = 0; i < 20; i++) {
        const x = rand() * S;
        const y = rand() * S;
        const r = 10 + rand() * 36;
        wrapped(ctx, S, x, y, (c) => {
          const g = c.createRadialGradient(0, 0, 1, 0, 0, r);
          g.addColorStop(0, 'rgba(122,62,28,0.72)');
          g.addColorStop(0.5, 'rgba(96,49,25,0.4)');
          g.addColorStop(1, 'rgba(96,49,25,0)');
          c.fillStyle = g;
          c.beginPath();
          c.arc(0, 0, r, 0, Math.PI * 2);
          c.fill();
        }, 40);
      }
      addPixelNoise(ctx, S, rand, 11);
    }
    // Потёртости по краям.
    const g = ctx.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, 'rgba(0,0,0,0.25)');
    g.addColorStop(0.12, 'rgba(0,0,0,0)');
    g.addColorStop(0.88, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(0,0,0,0.3)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  });
}

function makeFabric(base = '#3c4b3c', seed = 909) {
  const S = 128;
  const rand = rng(seed);
  return makeCanvas(S, S, (ctx) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 3) {
      ctx.fillStyle = 'rgba(255,255,255,0.045)';
      ctx.fillRect(0, y, S, 1);
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      ctx.fillRect(0, y + 1, S, 1);
    }
    for (let x = 0; x < S; x += 3) {
      ctx.fillStyle = 'rgba(0,0,0,0.06)';
      ctx.fillRect(x, 0, 1, S);
    }
    addPixelNoise(ctx, S, rand, 10);
    for (let i = 0; i < 6; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const r = 10 + rand() * 22;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(0,0,0,0.2)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
  });
}

function makeCardboard() {
  const S = 256;
  const rand = rng(1001);
  return makeCanvas(S, S, (ctx) => {
    ctx.fillStyle = '#8a6a45';
    ctx.fillRect(0, 0, S, S);
    addPixelNoise(ctx, S, rand, 9);
    for (let y = 0; y < S; y += 7) {
      ctx.fillStyle = 'rgba(40,26,14,0.12)';
      ctx.fillRect(0, y, S, 1);
    }
    ctx.fillStyle = 'rgba(40,28,18,0.35)';
    ctx.fillRect(0, S * 0.42, S, 3);
    ctx.fillStyle = 'rgba(200,180,140,0.3)';
    ctx.fillRect(S * 0.44, 0, S * 0.12, S);
    for (let i = 0; i < 8; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const r = 8 + rand() * 30;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(35,25,15,0.25)');
      g.addColorStop(1, 'rgba(35,25,15,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
  });
}

function makeCheckerTile() {
  const S = 512;
  const rand = rng(1111);
  return makeCanvas(S, S, (ctx) => {
    const n = 4;
    const t = S / n;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        ctx.fillStyle = (i + j) % 2 === 0 ? '#8c8a78' : '#3d4c40';
        ctx.fillRect(i * t, j * t, t, t);
        ctx.fillStyle = (i + j) % 2 === 0 ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)';
        ctx.fillRect(i * t + 4, j * t + 4, t - 8, t - 8);
      }
    }
    ctx.strokeStyle = 'rgba(14,15,13,0.65)';
    ctx.lineWidth = 4;
    for (let i = 0; i <= n; i++) {
      ctx.beginPath();
      ctx.moveTo(i * t, 0);
      ctx.lineTo(i * t, S);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * t);
      ctx.lineTo(S, i * t);
      ctx.stroke();
    }
    for (let i = 0; i < 26; i++) {
      const x = rand() * S;
      const y = rand() * S;
      const r = 16 + rand() * 60;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(15,12,8,0.34)');
      g.addColorStop(1, 'rgba(15,12,8,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    addPixelNoise(ctx, S, rand, 8);
  });
}

function makeRug() {
  const W = 512;
  const H = 384;
  const rand = rng(1212);
  return makeCanvas(W, H, (ctx) => {
    ctx.fillStyle = '#5a2620';
    ctx.fillRect(0, 0, W, H);
    addPixelNoise(ctx, W, rand, 8);
    // Рамка.
    ctx.strokeStyle = '#a07b45';
    ctx.lineWidth = 10;
    ctx.strokeRect(16, 16, W - 32, H - 32);
    ctx.strokeStyle = '#2c1a14';
    ctx.lineWidth = 5;
    ctx.strokeRect(30, 30, W - 60, H - 60);
    // Орнамент.
    ctx.strokeStyle = 'rgba(196,158,92,0.55)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      const cx = 92 + i * 66;
      const cy = H / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 52);
      ctx.lineTo(cx + 28, cy);
      ctx.lineTo(cx, cy + 52);
      ctx.lineTo(cx - 28, cy);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let i = 0; i < 1500; i++) {
      ctx.fillStyle = `rgba(0,0,0,${rand() * 0.12})`;
      ctx.fillRect(rand() * W, rand() * H, 1, 1);
    }
    const g = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.65);
    g.addColorStop(0, 'rgba(255,235,200,0.05)');
    g.addColorStop(1, 'rgba(0,0,0,0.36)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  });
}

function makeWindowNight(seed = 1301) {
  const W = 512;
  const H = 512;
  const rand = rng(seed);
  return makeCanvas(W, H, (ctx) => {
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#0b1420');
    sky.addColorStop(0.55, '#16283a');
    sky.addColorStop(0.78, '#2d3e4e');
    sky.addColorStop(1, '#101820');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
    // Холодное свечение луны/фонаря.
    const moon = ctx.createRadialGradient(370, 95, 2, 370, 95, 130);
    moon.addColorStop(0, 'rgba(196,216,235,0.75)');
    moon.addColorStop(0.18, 'rgba(150,180,210,0.3)');
    moon.addColorStop(1, 'rgba(80,110,150,0)');
    ctx.fillStyle = moon;
    ctx.fillRect(200, 0, 312, 280);
    // Дальние дома.
    for (let layer = 0; layer < 3; layer++) {
      const base = 300 + layer * 52;
      const col = ['#111b26', '#0d151e', '#090e14'][layer];
      let x = -20;
      while (x < W + 20) {
        const w = 46 + rand() * 82;
        const h = 60 + rand() * (110 - layer * 26);
        ctx.fillStyle = col;
        ctx.fillRect(x, base - h, w, h + 80);
        // Антенны и трубы.
        if (rand() > 0.6) ctx.fillRect(x + w * 0.3, base - h - 16, 2, 16);
        // Окна.
        const cols = Math.floor(w / 17);
        const rows = Math.floor(h / 20);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (rand() > 0.64) {
              ctx.fillStyle = rand() > 0.7 ? 'rgba(240,206,128,0.9)' : 'rgba(170,196,214,0.55)';
              ctx.fillRect(x + 7 + c * 17, base - h + 10 + r * 20, 6, 8);
            }
          }
        }
        x += w + 4 + rand() * 12;
      }
    }
    // Голые ветви.
    ctx.strokeStyle = 'rgba(4,7,10,0.95)';
    for (let b = 0; b < 3; b++) {
      const bx = [70, 440, 250][b];
      const by = [380, 330, 420][b];
      const drawBranch = (x, y, ang, len, depth) => {
        if (depth <= 0 || len < 4) return;
        const nx = x + Math.cos(ang) * len;
        const ny = y + Math.sin(ang) * len;
        ctx.lineWidth = depth * 0.9 + 1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        drawBranch(nx, ny, ang + 0.35 + rand() * 0.3, len * 0.68, depth - 1);
        drawBranch(nx, ny, ang - 0.3 - rand() * 0.4, len * 0.6, depth - 1);
      };
      drawBranch(bx, by, -Math.PI / 2 + (rand() - 0.5) * 0.5, 70 + rand() * 30, 5);
    }
    // Дождевые капли и потёки на стекле.
    for (let i = 0; i < 90; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const len = 8 + rand() * 44;
      ctx.strokeStyle = `rgba(190,215,235,${0.05 + rand() * 0.14})`;
      ctx.lineWidth = 0.7 + rand() * 1.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rand() - 0.5) * 4, y + len);
      ctx.stroke();
    }
    for (let i = 0; i < 140; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const r = 0.7 + rand() * 2.4;
      ctx.fillStyle = `rgba(205,226,244,${0.08 + rand() * 0.22})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Отражение комнаты на стекле.
    const refl = ctx.createLinearGradient(0, 0, W, H);
    refl.addColorStop(0, 'rgba(255,255,255,0.06)');
    refl.addColorStop(0.3, 'rgba(255,255,255,0)');
    refl.addColorStop(0.7, 'rgba(255,255,255,0.03)');
    refl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = refl;
    ctx.fillRect(0, 0, W, H);
  });
}

function makeStreetNight() {
  const W = 1024;
  const H = 512;
  const rand = rng(1401);
  return makeCanvas(W, H, (ctx) => {
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#08111b');
    sky.addColorStop(0.55, '#1b2d3c');
    sky.addColorStop(0.8, '#3e4b52');
    sky.addColorStop(1, '#0f1418');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
    // Дома.
    let x = -30;
    while (x < W + 30) {
      const w = 80 + rand() * 130;
      const h = 130 + rand() * 190;
      ctx.fillStyle = '#0b131b';
      ctx.fillRect(x, H - 118 - h, w, h + 50);
      for (let r = 0; r < Math.floor(h / 28); r++) {
        for (let c = 0; c < Math.floor(w / 24); c++) {
          if (rand() > 0.72) {
            ctx.fillStyle = rand() > 0.6 ? 'rgba(236,200,126,0.85)' : 'rgba(150,186,214,0.5)';
            ctx.fillRect(x + 10 + c * 24, H - 118 - h + 12 + r * 28, 9, 12);
          }
        }
      }
      x += w + 8 + rand() * 26;
    }
    // Асфальт и бордюр.
    const road = ctx.createLinearGradient(0, H - 140, 0, H);
    road.addColorStop(0, '#1b2024');
    road.addColorStop(1, '#090c0f');
    ctx.fillStyle = road;
    ctx.fillRect(0, H - 140, W, 140);
    ctx.fillStyle = 'rgba(190,190,170,0.18)';
    ctx.fillRect(0, H - 142, W, 4);
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = 'rgba(220,210,180,0.24)';
      ctx.fillRect(40 + i * 140, H - 62, 72, 7);
    }
    // Фонарь.
    ctx.fillStyle = '#05090c';
    ctx.fillRect(760, 84, 9, H - 190);
    ctx.fillRect(760, 84, 92, 8);
    ctx.fillStyle = '#ffe8b0';
    ctx.beginPath();
    ctx.ellipse(852, 96, 16, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    const halo = ctx.createRadialGradient(852, 100, 2, 852, 100, 190);
    halo.addColorStop(0, 'rgba(255,224,160,0.72)');
    halo.addColorStop(0.2, 'rgba(255,212,140,0.3)');
    halo.addColorStop(1, 'rgba(255,200,120,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(640, 0, 400, 330);
    const pool = ctx.createRadialGradient(852, H - 68, 10, 852, H - 68, 240);
    pool.addColorStop(0, 'rgba(255,220,150,0.28)');
    pool.addColorStop(1, 'rgba(255,220,150,0)');
    ctx.fillStyle = pool;
    ctx.fillRect(560, H - 180, 460, 180);
    // Дождь.
    for (let i = 0; i < 250; i++) {
      const rx = rand() * W;
      const ry = rand() * H;
      const len = 10 + rand() * 26;
      ctx.strokeStyle = `rgba(200,220,235,${0.04 + rand() * 0.09})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 3, ry + len);
      ctx.stroke();
    }
    // Виньетка.
    const v = ctx.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, W * 0.62);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);
  });
}

function makeDustSprite() {
  return makeCanvas(64, 64, (ctx) => {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,244,220,1)');
    g.addColorStop(0.25, 'rgba(255,238,200,0.65)');
    g.addColorStop(0.6, 'rgba(255,230,180,0.18)');
    g.addColorStop(1, 'rgba(255,230,180,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  });
}

function makePaperSheet() {
  const S = 256;
  const rand = rng(1515);
  return makeCanvas(S, S, (ctx) => {
    ctx.fillStyle = '#cfc5ad';
    ctx.fillRect(0, 0, S, S);
    addPixelNoise(ctx, S, rand, 6);
    ctx.fillStyle = 'rgba(40,36,30,0.45)';
    for (let y = 34; y < 220; y += 18) {
      let x = 24;
      while (x < 220) {
        const w = 12 + rand() * 46;
        ctx.fillRect(x, y, w, 3);
        x += w + 7;
      }
    }
    ctx.strokeStyle = 'rgba(120,40,30,0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(168, 24, 48, 26);
    ctx.beginPath();
    ctx.moveTo(174, 36);
    ctx.lineTo(200, 30);
    ctx.lineTo(212, 44);
    ctx.stroke();
  });
}

function makeNoiseStatic(seed = 1616) {
  const W = 256;
  const H = 160;
  const rand = rng(seed);
  return makeCanvas(W, H, (ctx) => {
    ctx.fillStyle = '#101a18';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 2200; i++) {
      const v = 50 + Math.floor(rand() * 100);
      ctx.fillStyle = `rgba(${v},${v + 18},${v + 6},${0.2 + rand() * 0.35})`;
      ctx.fillRect(rand() * W, rand() * H, 1 + rand() * 4, 1 + rand() * 2);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1);
    ctx.fillStyle = 'rgba(170,210,180,0.75)';
    ctx.font = '11px monospace';
    ctx.fillText('CAM 03  КОРИДОР', 10, 18);
    ctx.fillText('02:17:43', W - 70, H - 10);
  });
}

export function createTextures() {
  const t = {};
  t.plaster = canvasTexture(makePlaster());
  t.greenPanel = canvasTexture(makeGreenPanel());
  t.lino = canvasTexture(makeLino());
  t.woodFloor = canvasTexture(makeWoodFloor());
  t.concrete = canvasTexture(makeConcrete());
  t.ceiling = canvasTexture(makeCeiling());
  t.wood = canvasTexture(makeWood([76, 47, 29], 707));
  t.woodDark = canvasTexture(makeWood([42, 27, 18], 717));
  t.woodLight = canvasTexture(makeWood([124, 88, 53], 727));
  t.metal = canvasTexture(makeMetal('#454d48', false, 808));
  t.metalLight = canvasTexture(makeMetal('#6c746f', false, 818));
  t.metalDark = canvasTexture(makeMetal('#282d2b', true, 828));
  t.rust = canvasTexture(makeMetal('#3c3832', true, 838));
  t.fabricGreen = canvasTexture(makeFabric('#364636', 909));
  t.fabricBrown = canvasTexture(makeFabric('#4c3a2e', 919));
  t.fabricBlue = canvasTexture(makeFabric('#2c3947', 929));
  t.fabricRed = canvasTexture(makeFabric('#59302b', 939));
  t.cardboard = canvasTexture(makeCardboard());
  t.checker = canvasTexture(makeCheckerTile());
  t.rug = canvasTexture(makeRug(), { repeat: false });
  t.windowNight = canvasTexture(makeWindowNight(), { repeat: false });
  t.windowNight2 = canvasTexture(makeWindowNight(1337), { repeat: false });
  t.streetNight = canvasTexture(makeStreetNight(), { repeat: false });
  t.nightFar = canvasTexture(makeWindowNight(1420), { repeat: false });
  t.dust = canvasTexture(makeDustSprite(), { repeat: false, anisotropy: 1 });
  t.paperSheet = canvasTexture(makePaperSheet(), { repeat: false });
  t.static = canvasTexture(makeNoiseStatic(), { repeat: false });
  return t;
}

/* Универсальная табличка: строки текста, фон, рамка. */
export function makeSignTexture(lines, {
  width = 512,
  height = 128,
  bg = '#1b2a24',
  fg = '#e9e2d2',
  accent = '#d9a55b',
  border = '#c8bfa8',
  font = 'Oswald',
  titleSize = 54,
  subSize = 22,
  align = 'center',
  padding = 14,
  grunge = true,
} = {}) {
  return canvasTexture(makeCanvas(width, height, (ctx) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = Math.max(3, height * 0.03);
      ctx.strokeRect(7, 7, width - 14, height - 14);
    }
    const items = Array.isArray(lines) ? lines : [{ text: lines, size: titleSize, color: fg }];
    const total = items.reduce((s, it) => s + (it.size || titleSize) + (it.gap ?? 4), 0) - (items[items.length - 1].gap ?? 4);
    let y = (height - total) / 2;
    ctx.textBaseline = 'middle';
    ctx.textAlign = align;
    const x = align === 'center' ? width / 2 : padding;
    for (const it of items) {
      const size = it.size || titleSize;
      ctx.font = `${it.weight || 600} ${size}px "${it.font || font}", "Arial Narrow", Arial, sans-serif`;
      ctx.fillStyle = it.color || fg;
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 3;
      ctx.shadowOffsetY = 2;
      ctx.fillText(it.text, x, y + size / 2);
      y += size + (it.gap ?? 4);
    }
    ctx.shadowColor = 'transparent';
    if (grunge) {
      const rand = rng(width * 13 + height);
      for (let i = 0; i < 18; i++) {
        ctx.fillStyle = `rgba(0,0,0,${0.08 + rand() * 0.16})`;
        ctx.fillRect(rand() * width, rand() * height, 6 + rand() * 60, 2 + rand() * 8);
      }
    }
  }), { repeat: false });
}

/* Плакат/объявление на стену: заголовок + строки мелким шрифтом. */
export function makePosterTexture({ title, subtitle = '', lines = [], bg = '#d3c8ae', fg = '#28231b', accent = '#8c3a2c', width = 512, height = 720, stamp = '', header = '' }) {
  return canvasTexture(makeCanvas(width, height, (ctx) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    const rand = rng(width + title.length * 7);
    if (header) {
      ctx.fillStyle = accent;
      ctx.fillRect(0, 0, width, 70);
      ctx.fillStyle = '#f2e8d4';
      ctx.font = '600 26px "Oswald", "Arial Narrow", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(header, width / 2, 45);
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = fg;
    const titleSize = title.length > 15 ? 44 : 58;
    ctx.font = `700 ${titleSize}px "Oswald", "Arial Narrow", sans-serif`;
    const linesArr = title.split('\n');
    let y = header ? 140 : 104;
    for (const l of linesArr) {
      ctx.fillText(l, width / 2, y);
      y += titleSize + 2;
    }
    if (subtitle) {
      ctx.font = '400 24px "PT Mono", monospace';
      ctx.fillStyle = accent;
      ctx.fillText(subtitle, width / 2, y + 8);
      y += 46;
    }
    ctx.fillStyle = 'rgba(40,35,27,0.45)';
    ctx.fillRect(60, y, width - 120, 3);
    y += 38;
    ctx.font = '400 25px "PT Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = fg;
    for (const line of lines) {
      const wrapped = [];
      let cur = '';
      for (const word of line.split(' ')) {
        if ((cur + ' ' + word).trim().length > 32) {
          wrapped.push(cur.trim());
          cur = word;
        } else cur += word + ' ';
      }
      if (cur.trim()) wrapped.push(cur.trim());
      for (const w of wrapped) {
        ctx.fillText(w, 56, y);
        y += 34;
      }
      y += 8;
    }
    if (stamp) {
      ctx.save();
      ctx.translate(width - 134, height - 116);
      ctx.rotate(-0.14);
      ctx.strokeStyle = 'rgba(140,50,38,0.65)';
      ctx.lineWidth = 5;
      ctx.strokeRect(-80, -32, 160, 64);
      ctx.fillStyle = 'rgba(140,50,38,0.7)';
      ctx.font = '700 26px "Oswald", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(stamp, 0, 9);
      ctx.restore();
    }
    // Потёртости и заломы.
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = `rgba(20,16,12,${0.04 + rand() * 0.08})`;
      ctx.beginPath();
      ctx.ellipse(rand() * width, rand() * height, 20 + rand() * 70, 8 + rand() * 30, rand() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    const g = ctx.createLinearGradient(0, height * 0.75, 0, height);
    g.addColorStop(0, 'rgba(30,22,12,0)');
    g.addColorStop(1, 'rgba(30,22,12,0.28)');
    ctx.fillStyle = g;
    ctx.fillRect(0, height * 0.75, width, height * 0.25);
  }), { repeat: false });
}

/* Портрет для коридорной галереи (без реальных лиц). */
export function makePortraitTexture(seed = 1, label = 'ПОЧЁТНАЯ ГРАМОТА') {
  const W = 384;
  const H = 480;
  const rand = rng(seed * 41 + 3);
  return canvasTexture(makeCanvas(W, H, (ctx) => {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#2e332c');
    bg.addColorStop(1, '#131713');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    // Силуэт в пиджаке.
    ctx.fillStyle = '#0b0d0b';
    ctx.beginPath();
    ctx.ellipse(W / 2, H * 0.95, W * 0.42, H * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#181a16';
    ctx.beginPath();
    ctx.ellipse(W / 2, H * 0.99, W * 0.26, H * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
    // Голова.
    ctx.fillStyle = '#b79b82';
    ctx.beginPath();
    ctx.ellipse(W / 2, H * 0.43, 62, 78, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(30,24,18,0.38)';
    ctx.beginPath();
    ctx.ellipse(W / 2 + 18, H * 0.43, 46, 74, 0.1, 0, Math.PI * 2);
    ctx.fill();
    // Волосы.
    ctx.fillStyle = '#2a241d';
    ctx.beginPath();
    ctx.ellipse(W / 2 - 6, H * 0.36, 64, 34, -0.08, Math.PI, Math.PI * 2);
    ctx.fill();
    // Глаза — тёмные провалы.
    ctx.fillStyle = 'rgba(12,10,8,0.86)';
    ctx.beginPath();
    ctx.ellipse(W / 2 - 24, H * 0.43, 13, 6, 0.05, 0, Math.PI * 2);
    ctx.ellipse(W / 2 + 24, H * 0.43, 13, 6, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(10,8,6,0.55)';
    ctx.fillRect(W / 2 - 13, H * 0.55, 26, 3);
    // Портретная «плёнка».
    for (let i = 0; i < 36; i++) {
      ctx.strokeStyle = `rgba(255,255,255,${0.025 + rand() * 0.05})`;
      ctx.lineWidth = 1 + rand() * 2;
      ctx.beginPath();
      const x = rand() * W;
      ctx.moveTo(x, 0);
      ctx.lineTo(x + (rand() - 0.5) * 30, H);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(232,220,190,0.84)';
    ctx.fillRect(0, H - 58, W, 58);
    ctx.fillStyle = '#2a241c';
    ctx.font = '600 21px "Oswald", "Arial Narrow", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, W / 2, H - 23);
  }), { repeat: false });
}
