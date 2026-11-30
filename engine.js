/* Глазомер — утилиты, тема, рисование на canvas, мини-3D */
const $ = id => document.getElementById(id);
let rand = Math.random;
function seeded(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const rnd = (a, b) => a + rand() * (b - a);
const rint = (a, b) => Math.floor(rnd(a, b + 1));
const pick = arr => arr[Math.floor(rand() * arr.length)];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const LOCALE = () => LANG === "en" ? "en-US" : LANG === "ky" ? "ky-KG" : "ru-RU";
const fmt = (x, d = 3) => Number.isFinite(x) ? (+x.toFixed(d)).toLocaleString(LOCALE()) : "—";
const pct = x => Number.isFinite(x) ? (x * 100).toLocaleString(LOCALE(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "%" : "—";
function parseAnswer(s) {
  s = s.trim().replace(",", ".").replace(/\s+/g, "");
  if (!s) return NaN;
  const m = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (m) return parseFloat(m[1]) / parseFloat(m[2]);
  return /^-?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
}
const gradeBy = (e, t) => e < t[0] ? "excellent" : e < t[1] ? "good" : e < t[2] ? "sat" : "bad";
// «день» считается по времени Бишкека (UTC+6), чтобы глазомер дня был одинаковым у всех
const todayKey = () => { const d = new Date(Date.now() + 6 * 3600e3); return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`; };
/* Все пороги в одном месте — предварительные, согласуются с автором метода (статья, замечание 12: «по сложности задачи») */
const CFG = { contestTime: 20, num: [0.10, 0.20, 0.40], point: [0.05, 0.10, 0.20], interval: [0.25, 0.5, 1.0], onceShare: 1 / 3 };
const SITE = "zef1r1210.github.io/glazomer";
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

/* ---------- тема ---------- */
let THEME = "dark";
let BG, NEON, WHITE, MUTED, MINT, AMBER, RED, DIM, INK3;
function setThemeColors(t) {
  THEME = t;
  if (t === "light") { BG = "#fbfcfd"; NEON = "#1c5fae"; WHITE = "#10233d"; MUTED = "#52657e"; MINT = "#0f7a55"; AMBER = "#c4720a"; RED = "#c62828"; DIM = "#b3c1d2"; INK3 = "rgba(16,35,61,"; }
  else { BG = "#0e1a2b"; NEON = "#5cc8f5"; WHITE = "#eaf1f8"; MUTED = "#8ea3bb"; MINT = "#7ee0b5"; AMBER = "#f2b13c"; RED = "#ff7b72"; DIM = "#3b5272"; INK3 = "rgba(234,241,248,"; }
}
setThemeColors("dark");
// полупрозрачный голубой, который работает в обеих темах
const tint = a => THEME === "light" ? `rgba(28,95,174,${a})` : `rgba(92,200,245,${a})`;
const ambT = a => THEME === "light" ? `rgba(196,114,10,${a})` : `rgba(242,177,60,${a})`;
const minT = a => THEME === "light" ? `rgba(15,122,85,${a})` : `rgba(126,224,181,${a})`;

/* ---------- canvas ---------- */
const W = 680;
function prep(el, h) {
  const dpr = window.devicePixelRatio || 1;
  el.width = W * dpr; el.height = h * dpr; el.style.aspectRatio = `${W} / ${h}`; el.dataset.h = h;
  const g = el.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.fillStyle = BG; g.fillRect(0, 0, W, h); g.lineCap = "round"; g.lineJoin = "round";
  el.hidden = false; return g;
}
// чертёжный стиль — чёткие линии без свечения
const glow = g => { g.shadowBlur = 0; };
const noGlow = g => { g.shadowBlur = 0; };
// на узком экране холст уменьшается — подписи увеличиваем, чтобы они оставались читаемыми (≈ не меньше 12 px)
const fontK = g => { const cw = g.canvas.clientWidth || W; return Math.max(1, Math.min(1.45, 460 / cw)); };
function txt(g, s, x, y, { c = MUTED, size = 22, align = "center", w = 400 } = {}) { g.fillStyle = c; g.font = `${w} ${Math.round(size * fontK(g))}px "Golos Text", system-ui, sans-serif`; g.textAlign = align; g.fillText(s, x, y); }
function dot(g, x, y, r, c, b = 14) { glow(g, c, b); g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); noGlow(g); }
function cross(g, x, y, c) { glow(g, c, 12); g.strokeStyle = c; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x - 10, y); g.lineTo(x + 10, y); g.moveTo(x, y - 10); g.lineTo(x, y + 10); g.stroke(); noGlow(g); }
function poly(g, pts, stroke, fill, lw = 2) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } }
function inPoly(x, y, P) { let ins = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; } return ins; }
function toCanvas(el, e) { const r = el.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * (+el.dataset.h) / r.height]; }
function draggable(el, handles, onDrag) {
  let active = null;
  el.style.cursor = "grab";
  el.onpointerdown = e => {
    const [x, y] = toCanvas(el, e), r = el.getBoundingClientRect(), tol = 28 * W / r.width;
    let best = null, bd = tol;
    handles().forEach(h => { const d = Math.hypot(h.x - x, h.y - y); if (d < bd) { bd = d; best = h.id; } });
    if (best === null) return;
    active = best; el.setPointerCapture(e.pointerId); el.style.cursor = "grabbing"; e.preventDefault();
  };
  el.onpointermove = e => { if (active === null) return; const [x, y] = toCanvas(el, e); onDrag(active, x, y); };
  el.onpointerup = el.onpointercancel = () => { active = null; el.style.cursor = "grab"; };
}
function slider(host, label, min, max, step, val, fmtv, onInput) {
  const row = document.createElement("label"); row.className = "sl";
  row.innerHTML = `<span></span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}"><output></output>`;
  row.firstChild.textContent = label;
  const inp = row.querySelector("input"), out = row.querySelector("output");
  inp.addEventListener("input", () => { out.textContent = fmtv(+inp.value); onInput(+inp.value); });
  host.appendChild(row); out.textContent = fmtv(val);
  return inp;
}
function explorerShell(host, intro) {
  host.innerHTML = "";
  const box = document.createElement("div"); box.className = "explore";
  box.innerHTML = `<div class="xt"><span class="xt-h"></span> <span class="xt-b"></span></div><canvas></canvas><div class="sliders"></div><div class="xcap"></div>`;
  box.querySelector(".xt-h").textContent = t("tryYourself");
  box.querySelector(".xt-b").textContent = intro;
  host.appendChild(box);
  return { el: box.querySelector("canvas"), sl: box.querySelector(".sliders"), cap: box.querySelector(".xcap"), box };
}

/* ---------- мини-3D: ортографическая проекция, вращение мышью/пальцем ---------- */
function View3D(el, h, onDraw) {
  const v = { yaw: -0.6, pitch: 0.38, scale: 120, cx: W / 2, cy: h / 2 + 6, h };
  v.rot = ([x, y, z]) => {
    const cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), cp = Math.cos(v.pitch), sp = Math.sin(v.pitch);
    const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
    const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
    return [x1, y2, z2];
  };
  v.P = p => { const [x, y, z] = v.rot(p); return [v.cx + x * v.scale, v.cy - y * v.scale, z]; };
  v.draw = () => onDraw(prep(el, h), v);
  let drag = null, auto = !reduced, raf = 0, last = 0;
  el.style.cursor = "grab"; el.style.touchAction = "none";
  el.onpointerdown = e => { drag = [e.clientX, e.clientY, v.yaw, v.pitch]; auto = false; el.setPointerCapture(e.pointerId); el.style.cursor = "grabbing"; };
  el.onpointermove = e => { if (!drag) return; const r = el.getBoundingClientRect(), k = 3.2 / r.width;
    v.yaw = drag[2] + (e.clientX - drag[0]) * k; v.pitch = Math.max(-1.4, Math.min(1.4, drag[3] + (e.clientY - drag[1]) * k)); v.draw(); };
  el.onpointerup = el.onpointercancel = () => { drag = null; el.style.cursor = "grab"; };
  // плавное автовращение в начале, пока человек не тронет фигуру
  const spin = now => { if (!auto || !el.isConnected) return; if (last) v.yaw += (now - last) / 1000 * 0.35; last = now; v.draw(); raf = requestAnimationFrame(spin); };
  v.start = () => { v.draw(); if (auto) raf = requestAnimationFrame(spin); };
  v.stopSpin = () => { auto = false; };
  v.setView = (yaw, pitch) => { auto = false; const y0 = v.yaw, p0 = v.pitch, t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / 500), e = 1 - Math.pow(1 - k, 3); v.yaw = y0 + (yaw - y0) * e; v.pitch = p0 + (pitch - p0) * e; v.draw(); if (k < 1 && !reduced) requestAnimationFrame(step); else { v.yaw = yaw; v.pitch = pitch; v.draw(); } };
    requestAnimationFrame(step); };
  return v;
}
// Полилиния в 3D: задняя часть пунктиром и тусклее, передняя — сплошная
function line3(g, v, pts, color, { lw = 2, closed = false, back = true, glowIt = false, depthRef = 0 } = {}) {
  const P = pts.map(v.P), n = closed ? P.length : P.length - 1;
  for (let pass = 0; pass < 2; pass++) {
    g.beginPath(); let open = false;
    for (let i = 0; i < n; i++) {
      const a = P[i], b = P[(i + 1) % P.length], front = (a[2] + b[2]) / 2 >= depthRef;
      if (front !== (pass === 1)) { open = false; continue; }
      if (!open) { g.moveTo(a[0], a[1]); open = true; }
      g.lineTo(b[0], b[1]);
    }
    if (pass === 0) { if (!back) continue; g.setLineDash([4, 6]); g.strokeStyle = color; g.globalAlpha = .45; g.lineWidth = lw * .7; g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
    else { if (glowIt) glow(g, color, 10); g.strokeStyle = color; g.lineWidth = lw; g.stroke(); noGlow(g); }
  }
}
const circle3 = (r, y, n = 72) => Array.from({ length: n }, (_, i) => { const t = i / n * 2 * Math.PI; return [r * Math.cos(t), y, r * Math.sin(t)]; });
const vcircle3 = (r, n = 72) => Array.from({ length: n }, (_, i) => { const t = i / n * 2 * Math.PI; return [r * Math.cos(t), r * Math.sin(t), 0]; });
function cube3(g, v, a, color, opts = {}) {
  const V = [-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x * a, y * a, z * a])));
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  if (opts.fill) { // полупрозрачные грани
    const F = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]];
    F.forEach(f => poly(g, f.map(i => v.P(V[i])), null, opts.fill));
  }
  E.forEach(([i, j]) => line3(g, v, [V[i], V[j]], color, opts));
}
function sphere3(g, v, r, color, fillA = .22) {
  const [cx, cy] = v.P([0, 0, 0]), R = r * v.scale;
  const gr = g.createRadialGradient(cx - R * .35, cy - R * .4, R * .05, cx, cy, R);
  gr.addColorStop(0, tint(fillA * 2.2)); gr.addColorStop(1, tint(fillA * .35));
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  glow(g, color, 12); g.strokeStyle = color; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); noGlow(g);
  line3(g, v, circle3(r, 0), color, { closed: true, lw: 1.2 });
  line3(g, v, vcircle3(r), color, { closed: true, lw: 1.2 });
}
// силуэтные образующие цилиндра/конуса: точки окружности, крайние поперёк проекции оси
function silhouette(v, r, y) {
  const a = v.P([0, 1, 0]), o = v.P([0, 0, 0]); let nx = -(a[1] - o[1]), ny = a[0] - o[0]; const L = Math.hypot(nx, ny) || 1; nx /= L; ny /= L;
  let best = [null, null], bv = [Infinity, -Infinity];
  circle3(r, y, 180).forEach(p => { const q = v.P(p), d = q[0] * nx + q[1] * ny; if (d < bv[0]) { bv[0] = d; best[0] = p; } if (d > bv[1]) { bv[1] = d; best[1] = p; } });
  return best;
}
function cylinder3(g, v, r, hh, color, fill) {
  const top = circle3(r, hh), bot = circle3(r, -hh), [s1, s2] = silhouette(v, r, -hh);
  if (fill) { const pts = [...top.map(v.P)]; poly(g, pts, null, fill); poly(g, bot.map(v.P), null, fill); }
  line3(g, v, bot, color, { closed: true }); line3(g, v, top, color, { closed: true });
  [s1, s2].forEach(p => line3(g, v, [p, [p[0], hh, p[2]]], color, { back: false }));
}
function cone3(g, v, r, hh, color, fill) {
  const bot = circle3(r, -hh), apex = [0, hh, 0], [s1, s2] = silhouette(v, r, -hh);
  if (fill) poly(g, [v.P(apex), v.P(s1), ...bot.map(v.P), v.P(s2)], null, fill);
  line3(g, v, bot, color, { closed: true });
  [s1, s2].forEach(p => line3(g, v, [p, apex], color, { back: false, glowIt: true }));
}
// плоскость сечения y = h
function plane3(g, v, y, s, color) {
  const Q = [[-s, y, -s], [s, y, -s], [s, y, s], [-s, y, s]].map(v.P);
  poly(g, Q, color, ambT(.10), 1.5);
}
