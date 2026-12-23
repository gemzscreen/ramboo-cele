// Hydraulic jump, braced cut, least-squares line and queue at a signal, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { metres as m, svgFigure, dimText, line, rect } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const poly = (cls, list) => `<polyline class="${cls}" points="${pts(list)}"/>`;
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

// ---------- Hydraulic jump ----------
const HJ = { y: 300, k: 62, before: 130, after: 500 };
export const depthBefore = (py) => (HJ.y - py) / HJ.k;
export const speedFrom = (py, v) => { const y2 = Math.max(v.y1, (HJ.y - py) / HJ.k); return Math.sqrt((9.81 * y2 * (v.y1 + y2)) / (2 * v.y1)); };
export function figLiveJump(v, r) {
  const { y, k, before, after } = HJ; const a = y - v.y1 * k; const b = y - r.y2 * k; const [s, e] = [235, 405]; const h = a - b;
  const face = steps(40, (t) => [s + (e - s) * t, a - h * Math.sin((t * Math.PI) / 2) ** 0.8 - 5 * Math.min(1, h / 40) * Math.sin(9 * Math.PI * t) * (1 - t)]);
  const len = (speed) => 14 + speed * 7;
  const out = [area('fig-water', [[20, a], [s, a], ...face, [620, b], [620, y], [20, y]]), poly('fig-line-shear', [[20, a], [s, a], ...face, [620, b]]), rect('fig-wall', 20, y, 600, 12),
    arrowTo('fig-arrow-m', 24, a - 26, 24 + len(v.v1), a - 26), arrowTo('fig-arrow-m', 530, b - 26, 530 + len(r.v2), b - 26), dimText(24, a - 42, `${n3(v.v1)} m/s`), dimText(530, b - 42, `${n3(r.v2)} m/s`),
    dimText(before, y + 38, `y₁ = ${m(v.y1)} m`, 'middle'), dimText(after, y + 38, `y₂ = ${n3(r.y2)} m`, 'middle'), handle('before', before, a), handle('after', after, b)];
  return svgFigure({ height: y + 52, label: `Hydraulic jump from ${m(v.y1)} m at ${n3(v.v1)} m/s to ${n3(r.y2)} m. Froude number ${n3(r.F1)}. The jump takes away ${n3(r.loss)} m of energy.`, body: out.join('') });
}

// ---------- Braced cut ----------
const BR = { y: 40, k: 29, left: 200, right: 400 };
export const cutDepth = (py) => (py - BR.y) / BR.k;
export function figLiveCut(v, r) {
  const { y, k, left, right } = BR; const floor = y + v.H * k; const up = y + v.a * k; const low = floor - v.c * k; const pw = r.p * 2.2; const mid = (left + right) / 2;
  const row = (q, load) => [rect('fig-member', left, q - 6, right - left, 12), tag('fig-moment-text', 436, q + 7, `${n3(load)} kN`, 'start')].join('');
  const out = [area('fig-soil', [[20, y], [left, y], [left, floor], [right, floor], [right, y], [620, y], [620, floor + 34], [20, floor + 34]]), line('fig-ink', 20, y, left, y), line('fig-ink', right, y, 620, y), line('fig-ink', left, floor, right, floor),
    area('fig-shear', [[left - pw, y], [left - 8, y], [left - 8, floor], [left - pw, floor]]), ...[0.12, 0.37, 0.62, 0.87].map((t) => arrowTo('fig-arrow-v', left - pw, y + t * (floor - y), left - 9, y + t * (floor - y))), tag('fig-shear-text', 30, y - 14, `${n3(r.p)} kPa on the wall`, 'start'),
    rect('fig-wall', left - 8, y - 8, 8, floor - y + 26), rect('fig-wall', right, y - 8, 8, floor - y + 26), row(up, r.upper), row(low, r.lower),
    handle('upper', mid - 50, up), handle('lower', mid + 50, low), handle('floor', mid, floor)];
  return svgFigure({ height: floor + 40, label: `Braced cut ${m(v.H)} m deep in sand with two rows of struts. Upper strut ${n3(r.upper)} kN, lower strut ${n3(r.lower)} kN.`, body: out.join('') });
}

// ---------- Least-squares line ----------
const LS = { x: 50, y: 300, kx: 100, ky: 25 };
export const valueFrom = (py) => (LS.y - py) / LS.ky;
export function figLiveFit(v, r) {
  const X = (a) => LS.x + a * LS.kx; const Y = (b) => LS.y - b * LS.ky;
  const out = [line('fig-dim', X(0), Y(0), X(5.6), Y(0)), line('fig-dim', X(0), Y(0), X(0), Y(10.4)), ...[1, 2, 3, 4, 5].map((a) => line('fig-guide', X(a), Y(0), X(a), Y(10)) + dimText(X(a), Y(-2) + 24, `${a}`, 'middle')), dimText(X(0) - 12, Y(10) + 6, '10', 'end'), dimText(X(0) - 12, Y(5) + 6, '5', 'end'),
    ...r.ys.map((q, i) => { const e = r.at(i + 1); const side = Math.abs(q - e) * LS.ky; return side < 0.5 ? '' : rect('fig-moment', X(i + 1), Math.min(Y(q), Y(e)), side, side) + line('fig-line-moment', X(i + 1), Y(q), X(i + 1), Y(e)); }),
    poly('fig-line-shear', [[X(0.6), Y(r.at(0.6))], [X(5.4), Y(r.at(5.4))]]), ...r.ys.map((q, i) => handle(`p${i + 1}`, X(i + 1), Y(q)))];
  return svgFigure({ height: Y(-2) + 36, label: `Five points and the line that fits them best, y = ${n3(r.a)} + ${n3(r.b)}x. The squares are the squared errors.`, body: out.join('') });
}

// ---------- Queue at a signal ----------
const SQ = { x: 50, y: 300, w: 560, h: 250, most: 1000 };
export const greenFrom = (px, v) => v.C - ((px - SQ.x) / SQ.w) * 3 * v.C;
export const arrivalsFrom = (py) => ((SQ.y - py) / SQ.h) * SQ.most;
export function figLiveQueue(v, r) {
  const { x, y, w, h, most } = SQ; const T = 3 * v.C; const X = (t) => x + (t / T) * w; const Y = (n) => y - (n / ((most / 3600) * T)) * h; const came = (t) => r.lam * t;
  const gone = r.turns.map(([t, n]) => [X(t), Y(came(t) - n)]); const lights = [0, 1, 2].flatMap((k) => [rect('fig-moment', X(k * v.C), y + 8, (r.red / T) * w, 12), rect('fig-shear', X(k * v.C + r.red), y + 8, (v.g / T) * w, 12)]);
  const out = [area('fig-moment', [...gone, [X(T), Y(came(T))]]), line('fig-dim', x, y, x + w, y), line('fig-dim', x, y, x, y - h - 10), ...lights, poly('fig-line-ink', [[X(0), Y(0)], [X(T), Y(came(T))]]), poly('fig-line-shear', gone), line('fig-guide', X(r.red), y, X(r.red), Y(came(r.red))),
    dimText(x + 12, 34, 'vehicles that came (black) and left (blue)'), dimText(X(r.red / 2), y + 44, 'red', 'middle'), dimText(X(v.C + r.red + v.g / 2), y + 44, 'green', 'middle'), dimText(x + w, y + 44, `${T} s`, 'end'), handle('green', X(r.red), y), handle('rate', X(T), Y(came(T)))];
  return svgFigure({ height: y + 56, label: `Three cycles of a signal with ${v.g} s of green in ${v.C} s and ${v.q} vehicles an hour. Longest queue ${n3(r.most)} vehicles, mean delay ${n3(r.delay)} s.`, body: out.join('') });
}
