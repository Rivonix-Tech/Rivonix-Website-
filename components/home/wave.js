// Footer wordmark, the way reactbits.dev signs off. Adapted from react-bits "Shape Waves" (David Haz, MIT + Commons Clause;
// itself inspired by vercel.com/labs): a grid of small shapes whose kind follows a slow noise field, the word left out as
// empty space, and pointer ripples that travel across the grid and light it up. Drawn on a 2D canvas instead of WebGPU.
export function mountWave(el) {
  const FF = getComputedStyle(el).fontFamily;
const g = el.getContext('2d');
const still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a, b, t) => a + (b - a) * t;
const noise = (x, y, z) => {
const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), u = fade(x - xi), v = fade(y - yi);
const pl = (k) => lerp(lerp(hash(xi, yi, zi + k), hash(xi + 1, yi, zi + k), u), lerp(hash(xi, yi + 1, zi + k), hash(xi + 1, yi + 1, zi + k), u), v);
return lerp(pl(0), pl(1), fade(z - zi));
};
let cols = 0, rows = 0, cell = 9, d = 1, hole = null, ha = null, hb = null, raf = 0, vis = true, time = 0, last = 0, acc = 0, live = false, px = 0, py = 0, pt = 0, pin = false;
const shape = (x, y, s, c) => {
if (s === 0) g.rect(x - c, y - c, 2 * c, 2 * c);
else if (s === 1) { g.moveTo(x + c, y); g.arc(x, y, c, 0, 6.2832); }
else { g.moveTo(x, y - c); g.lineTo(x + c, y + c); g.lineTo(x - c, y + c); g.closePath(); }
};
/* the ripple: a damped wave equation on the grid, stepped at 60 Hz */
const step = () => {
let peak = 0;
for (let r = 0; r < rows; r++) {
const up = (r ? r - 1 : r) * cols, dn = (r === rows - 1 ? r : r + 1) * cols, b = r * cols;
for (let q = 0; q < cols; q++) {
const i = b + q, h = ha[i];
const nx = (h + (h - hb[i]) * .94 + .42 * (ha[b + (q ? q - 1 : q)] + ha[b + (q === cols - 1 ? q : q + 1)] + ha[up + q] + ha[dn + q] - 4 * h)) * .972;
hb[i] = nx;
if (nx > peak) peak = nx;
}
}
const s = ha; ha = hb; hb = s;
live = peak > .01;
if (!live) { ha.fill(0); hb.fill(0); }
};
const draw = (now) => {
raf = 0;
if (!vis || !hole) { last = 0; return; }
const dt = last ? Math.min(.1, (now - last) / 1000) : 0;
last = now;
time += dt * .1;
if (live) { acc += dt; let n = 0; while (acc >= 1 / 60 && n++ < 4) { step(); acc -= 1 / 60; } }
g.clearRect(0, 0, el.width, el.height);
const fs = 32 * cell, c = cell * .31, hot = [];
g.beginPath();
for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
const i = r * cols + q;
if (hole[i]) continue;
const x = (q + .5) * cell, y = (r + .5) * cell, nx = x / fs + 12.9898, ny = y / fs + 78.233;
const tone = Math.min(.999999, Math.max(0, ((noise(nx, ny, time) + .5 * noise(nx * 2, ny * 2, time * 2)) / 1.5 - .54) * 2.8 + .5));
const ch = Math.min(1, Math.max(0, ha[i]));
const sh = 2 - (Math.floor(tone * 3) + Math.floor(Math.min(ch, .999) * 3)) % 3;
if (ch > .15) hot.push(x, y, sh, ch); else shape(x, y, sh, c);
}
g.fillStyle = 'rgb(108,108,104)';
g.fill();
for (let k = 0; k < hot.length; k += 4) {
const s = Math.min(1, (hot[k + 3] - .15) / .7), e = s * s * (3 - 2 * s);
g.beginPath();
shape(hot[k], hot[k + 1], hot[k + 2], c);
g.fillStyle = 'rgb(' + Math.round(108 + 136 * e) + ',' + Math.round(108 + 135 * e) + ',' + Math.round(104 + 135 * e) + ')';
g.fill();
}
if (!still) raf = requestAnimationFrame(draw);
};
/* lay out the grid, then find the cells the word covers: those stay empty */
const build = () => {
d = Math.min(window.devicePixelRatio || 1, 2);
const w = Math.round(el.clientWidth * d), h = Math.round(el.clientHeight * d);
if (!w || !h) return;
el.width = w; el.height = h;
cols = Math.max(1, Math.round(w / (Math.max(5, Math.min(9, el.clientWidth / 140)) * d))); cell = w / cols; rows = Math.ceil(h / cell);
ha = new Float32Array(cols * rows); hb = new Float32Array(cols * rows); live = false;
const m = document.createElement('canvas');
m.width = w; m.height = h;
const c = m.getContext('2d');
c.font = '600 100px ' + FF;
let t = c.measureText('Rivonix');
c.font = '600 ' + (94 * w / (t.actualBoundingBoxLeft + t.actualBoundingBoxRight)) + 'px ' + FF;
t = c.measureText('Rivonix');
c.fillText('Rivonix', (w + t.actualBoundingBoxLeft - t.actualBoundingBoxRight) / 2, h * .2 + t.actualBoundingBoxAscent);
const a = c.getImageData(0, 0, w, h).data;
hole = new Uint8Array(cols * rows);
for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
hole[r * cols + q] = a[(Math.min(h - 1, Math.floor((r + .5) * cell)) * w + Math.min(w - 1, Math.floor((q + .5) * cell))) * 4 + 3] > 127 ? 1 : 0;
}
if (!raf) raf = requestAnimationFrame(draw);
};
const move = (e) => {
const b = el.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, now = performance.now();
const inside = x >= 0 && y >= 0 && x <= b.width && y <= b.height;
if (inside && hole && !still) {
const sp = pin ? Math.hypot(x - px, y - py) / Math.max(8, now - pt) * 1000 : 0;
const st = Math.min(1, .22 + sp * .0006) * .4, sg = Math.max(.5, 20 * d / cell), rr = Math.ceil(sg * 2.5), cq = x * d / cell - .5, cr = y * d / cell - .5;
for (let r = Math.max(0, Math.floor(cr - rr)); r <= Math.min(rows - 1, Math.ceil(cr + rr)); r++) for (let q = Math.max(0, Math.floor(cq - rr)); q <= Math.min(cols - 1, Math.ceil(cq + rr)); q++) {
ha[r * cols + q] = Math.min(1.2, ha[r * cols + q] + st * Math.exp(-((q - cq) * (q - cq) + (r - cr) * (r - cr)) / (2 * sg * sg)));
}
live = true;
}
px = x; py = y; pt = now; pin = inside;
};
window.addEventListener('pointermove', move, { passive: true });
const ro = 'ResizeObserver' in window ? new ResizeObserver(build) : null;
if (ro) ro.observe(el);
const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis && hole && !raf) raf = requestAnimationFrame(draw); }) : null;
if (io) io.observe(el);
  (document.fonts && document.fonts.load ? document.fonts.load('600 64px ' + FF) : Promise.resolve()).then(build, build);
  return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); if (ro) ro.disconnect(); if (io) io.disconnect(); };
}
