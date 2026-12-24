// Crate that slides or tips, gate that opens by itself, hydraulic jack, nine piles, earthquake on each floor and level between two rods, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, line, rect, ground, verticalDimension } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const turned = (deg, x, y, body) => `<g transform="rotate(${deg.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})">${body}</g>`;

// ---------- Crate ----------
const CR = { x: 250, g: 330, k: 110 };
export const pushHeight = (py) => (CR.g - py) / CR.k;
export function figLiveCrate(v, r) {
  const { x, g, k } = CR; const w = v.b * k; const t = g - v.h * k; const front = x + w; const lean = r.tips ? 7 : 0; const p = g - v.y * k; const cut = Math.min(v.h, r.top); const len = 34 + r.P * 45;
  const body = rect('fig-member', x, t, w, v.h * k) + dot('fig-ink-fill', x + w / 2, t + (v.h * k) / 2, 5);
  const out = [ground(60, 590, g), lean ? turned(lean, front, g, body) : body];
  if (r.top < v.h) out.push(line('fig-guide', 130, g - cut * k, front + 40, g - cut * k), tag('fig-moment-text', front + 48, g - cut * k - 8, 'tips above', 'start'), dimText(front + 48, g - cut * k + 16, `${n3(r.top)} m`));
  const reach = r.tips ? x + (v.y * k) * Math.sin((lean * Math.PI) / 180) : x; out.push(arrowTo('fig-load', reach - len, p, reach - 2, p), tag('', 60, 40, `push of ${n3(r.P)} kN`, 'start'));
  out.push(arrowTo('fig-arrow-v', front - r.x * k, g + 58, front - r.x * k, g + 6), tag('fig-shear-text', front - r.x * k + 14, g + 52, 'floor', 'start'), handle('push', reach - len, p));
  return svgFigure({ height: g + 74, label: `Crate ${n3(v.b)} m wide and ${n3(v.h)} m high, pushed ${n3(v.y)} m above the floor. It ${r.tips ? 'tips over' : 'slides'} at ${n3(r.P)} kN.`, body: out.join('') });
}

// ---------- Gate that opens by itself ----------
const TG = { x: 330, e: 350, k: 40 };
export const gateWater = (py, v) => (TG.e - py) / TG.k - v.h;
export const gateShaft = (py) => (TG.e - py) / TG.k;
export function figLiveTipGate(v, r) {
  const { x, e, k } = TG; const t = e - v.h * k; const top = t - v.y * k; const s = e - v.a * k; const open = r.M > 1e-9; const c = e - r.c * k;
  const gate = rect('fig-member', x - 5, t, 10, v.h * k);
  const out = [rect('fig-water', 40, top, x - 40, e - top), line('fig-ink', 40, top, x - 4, top), rect('fig-wall', x - 5, 20, 24, t - 20), ground(40, 600, e), open ? turned(26, x, s, gate) : gate, dot('fig-ink-fill', x, s, 7)];
  if (open) out.push(area('fig-water', [[x, e - 16], [x + 230, e - 9], [x + 230, e], [x, e]]));
  out.push(arrowTo(open ? 'fig-arrow-m' : 'fig-arrow-v', x - 40 - r.F * 0.32, c, x - 8, c), tag(open ? 'fig-moment-text' : 'fig-shear-text', 54, clamp(c - 12, top + 22, e - 8), `${n3(r.F)} kN`, 'start'));
  if (Number.isFinite(r.at) && r.at >= 0) { const q = t - r.at * k; if (q > 24) out.push(line('fig-guide', 40, q, 590, q), dimText(596, q - 7, 'opens at this level', 'end')); }
  out.push(tag('', x + 32, s + 5, 'shaft', 'start'), handle('water', 150, top), handle('shaft', x, s));
  return svgFigure({ height: e + 20, label: `Gate ${n3(v.h)} m high on a shaft ${n3(v.a)} m above its bottom edge, with water ${n3(v.y)} m above its top edge. It is ${open ? 'open' : 'shut'}.`, body: out.join('') });
}

// ---------- Hydraulic jack ----------
const JK = { x: 90, y: 150, e: 300, p: 350, k: 0.26 };
export const handPlace = (px) => (px - JK.p) / JK.k;
export function figLiveJack(v, r) {
  const { x, y, e, p, k } = JK; const W = 70 + v.D * 0.3; const w = 14 + v.d * 0.5; const c = p + 30; const h = p + v.L * k; const lifts = r.can >= v.W; const up = lifts ? 16 : 0; const box = 24 + v.W * 0.3;
  const out = [rect('fig-water', x, y - up + 14, W, e - y + up - 14), rect('fig-water', x + W, e - 26, c - w / 2 - x - W, 26), rect('fig-water', c - w / 2, y + 44, w, e - y - 44), line('fig-line-ink', x, y - 40, x, e), line('fig-line-ink', x, e, c + w / 2, e), line('fig-line-ink', c + w / 2, e, c + w / 2, y + 10), line('fig-line-ink', x + W, y - 40, x + W, e - 26), line('fig-line-ink', x + W, e - 26, c - w / 2, e - 26), line('fig-line-ink', c - w / 2, e - 26, c - w / 2, y + 10)];
  out.push(rect('fig-member', x, y - up, W, 14), rect(lifts ? 'fig-shear' : 'fig-moment', x + W / 2 - 34, y - up - box, 68, box), tag('', x + W / 2, y - up - box - 12, `${v.W} kN`), rect('fig-member', c - w / 2, y + 32, w, 12), line('fig-line-ink', c, y - 20, c, y + 32), line('fig-line-ink', p, y - 20, h, y - 20), dot('fig-ink-fill', c, y - 20, 5), area('fig-ink-fill', [[p, y - 20], [p - 9, y - 4], [p + 9, y - 4]]));
  out.push(arrowTo('fig-load', h, y - 76 - v.P * 0.1, h, y - 34), tag('', clamp(h, 420, 560), y - 90 - v.P * 0.1, `${v.P} N`), tag('fig-shear-text', x + W / 2, e + 30, `${v.D} mm`), tag('fig-shear-text', c, e + 30, `${v.d} mm`), tag('', 420, 184, `hand at ${v.L} mm`, 'start'), tag(lifts ? 'fig-shear-text' : 'fig-moment-text', 420, 220, `can lift ${n3(r.can)} kN`, 'start'), handle('hand', h, y - 20));
  return svgFigure({ height: e + 46, label: `Hydraulic jack with a load of ${v.W} kN. A hand force of ${v.P} N can lift ${n3(r.can)} kN.`, body: out.join('') });
}

// ---------- Nine piles ----------
const NP = { x: 200, y: 190, k: 62 };
export const capPlace = (px, py) => ({ x: (px - NP.x) / NP.k, y: (py - NP.y) / NP.k });
export function figLivePiles(v, r) {
  const { x, y, k } = NP; const s = v.s * k; const half = s + 26; const out = [rect('fig-member', x - half, y - half, 2 * half, 2 * half)]; const big = Math.max(r.most, 1); const worst = r.most - r.least > 1 ? r.at : -1;
  r.loads.forEach((q, i) => { const px = x + ((i % 3) - 1) * s; const py = y + (Math.floor(i / 3) - 1) * s; const R = 5 + 15 * Math.sqrt(Math.abs(q) / big); out.push(`<circle class="fig-ink-line" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="21"/>`, dot(q < 0 ? 'fig-dot-shear' : i === worst ? 'fig-dot-moment' : 'fig-ink-fill', px, py, R.toFixed(1))); });
  out.push(line('fig-guide', x - half - 14, y, x + half + 14, y), line('fig-guide', x, y - half - 14, x, y + half + 14));
  const col = [0, 1, 2].map((i) => [r.loads[i], r.loads[i + 3], r.loads[i + 6]]); const bx = 440; const g = 300; const m = Math.max(700, big); const H = (q) => (q / m) * 180; out.push(line('fig-ink', bx - 14, g, 624, g)); col.forEach((c, i) => c.forEach((q, j) => { const w = 17; const X = bx + i * 62 + j * (w + 1); const hh = Math.abs(H(q)); out.push(rect(q < 0 ? 'fig-shear' : 3 * j + i === worst ? 'fig-moment' : 'fig-wall', X, q < 0 ? g : g - hh, w, Math.min(hh, 60 + (q < 0 ? 0 : 200)))); }));
  out.push(line('fig-line-moment', bx - 14, g - H(600), 624, g - H(600)), dimText(bx + 82, 24, 'load of each pile', 'middle'), dimText(bx + 82, 48, 'red line: 600 kN', 'middle'), tag('fig-moment-text', bx + 82, 74, `most ${n3(r.most)} kN`), dimText(x, y + half + 34, `${n3(v.s)} m apart`, 'middle'), handle('column', x + v.x * k, y + v.y * k));
  return svgFigure({ height: 380, label: `Nine piles ${n3(v.s)} m apart under a load of ${v.P} kN, ${n3(Math.hypot(v.x, v.y))} m from the middle. The most loaded pile carries ${n3(r.most)} kN, the least loaded ${n3(r.least)} kN.`, body: out.join('') });
}

// ---------- Earthquake on each floor ----------
const FL = { x: 300, g: 340, top: 30, k: 5.6 };
export const floorsFrom = (py, v) => Math.round((FL.g - py) / (v.h * FL.k));
export function figLiveFloors(v, r) {
  const { x, g, k } = FL; const w = v.B * 8; const s = v.h * k; const most = r.F[v.n - 1]; const bad = r.safe < 1; const out = [];
  let body = ''; for (let i = 0; i < v.n; i++) { const y = g - (i + 1) * s; body += rect('fig-member', x - w / 2, y, w, s) + line('fig-line-ink', x - w / 2, y, x + w / 2, y); }
  out.push(ground(60, 600, g), bad ? turned(6, x + w / 2, g, body) : body);
  r.F.forEach((f, i) => { const y = g - (i + 1) * s; const len = 18 + (f / most) * 110; out.push(arrowTo('fig-load', x - w / 2 - 4 - len, y, x - w / 2 - 4, y)); });
  const ty = g - v.n * s; let q = 0; const X = (V) => 470 + (V / r.V) * 120; const stair = [[470, ty]]; for (let i = v.n - 1; i >= 0; i--) { q += r.F[i]; stair.push([X(q), g - (i + 1) * s], [X(q), g - i * s]); } stair.push([470, g]); out.push(area('fig-shear', stair), tag('fig-shear-text', 530, g + 26, `${n3(r.V)} kN`), dimText(530, Math.max(20, ty - 14), 'shear', 'middle'));
  out.push(tag('', 24, Math.max(20, ty - 14), `${n3(most)} kN`, 'start'), dimText(x, g + 26, `${v.B} m`, 'middle'), handle('roof', x, ty));
  return svgFigure({ height: g + 40, label: `Building of ${v.n} floors, ${v.B} m wide. A base shear of ${n3(r.V)} kN pushes the top floor with ${n3(most)} kN.`, body: out.join('') });
}

// ---------- Level between two rods ----------
const LV = { a: 80, b: 560, y: 210, k: 60 };
export const levelPlace = (px, v) => ((px - LV.a) / (LV.b - LV.a)) * v.D;
export function figLiveLevel(v, r) {
  const { a, b, y, k } = LV; const X = (m) => a + (m / v.D) * (b - a); const G = (m) => y + 40 - v.d * k * (m / v.D - 0.5); const x = X(v.x); const sight = y + 40 - 1.5 * k; const tilt = (m) => sight - Math.sign(v.t) * Math.abs(v.t) * m * 1.1; const [ya, yb] = [tilt(v.x), tilt(v.D - v.x)];
  const out = [area('fig-soil', [[a - 40, G(0)], [a, G(0)], [b, G(v.D)], [b + 40, G(v.D)], [b + 40, 330], [a - 40, 330]]), line('fig-line-ink', a - 40, G(0), a, G(0)), line('fig-line-ink', a, G(0), b, G(v.D)), line('fig-line-ink', b, G(v.D), b + 40, G(v.D))];
  for (const [q, m] of [[a, 0], [b, v.D]]) out.push(rect('fig-member', q - 6, G(m) - 190, 12, 190));
  out.push(line('fig-guide', a, sight, b, sight), line('fig-line-moment', x, sight, a, ya), line('fig-line-moment', x, sight, b, yb), line('fig-line-ink', x, sight, x - 16, G(v.x)), line('fig-line-ink', x, sight, x + 16, G(v.x)), rect('fig-ink-fill', x - 15, sight - 8, 30, 16));
  out.push(tag('fig-moment-text', a, 24, `A ${r.a.toFixed(3)} m`), tag('fig-moment-text', b, 24, `B ${r.b.toFixed(3)} m`), dimText((a + x) / 2, 300, `${n3(v.x)} m`, 'middle'), dimText((x + b) / 2, 300, `${n3(v.D - v.x)} m`, 'middle'), line('fig-dim', a, 276, b, 276), ...[a, x, b].map((q) => line('fig-dim', q - 5, 281, q + 5, 271)), handle('level', x, sight));
  return svgFigure({ height: 332, label: `Level ${n3(v.x)} m from rod A and ${n3(v.D - v.x)} m from rod B. The rise found is ${r.rise.toFixed(3)} m, with an error of ${n3(r.err)} mm.`, body: out.join('') });
}
