// Shaft in torsion, two-span beam, compaction curve, plane slide, critical path and normal curve
// of the Live Figures.
import { formatSig } from '../engine/format.js';
import { metres as m, svgFigure, dimText, inkText, line, rect, ground } from './parts.js';
import { planeSlide } from '../models/planeSlide.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const poly = (cls, list) => `<polyline class="${cls}" points="${pts(list)}"/>`;
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const dot = (cls, x, y) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6"/>`;
const steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

// ---------- Shaft in torsion ----------
const TW = { x: 50, w: 300, y: 130, cx: 500, R: 84, times: 10 };
export const twistFrom = (px, py) => Math.max(0, Math.atan2(py - TW.y, px - TW.cx)) / TW.times;
export function figLiveTorsion(v, r) {
  const { x, w, y, cx, R, times } = TW; const h = v.d * 0.5; const shown = r.thetaRad * times; const ex = cx + R * Math.cos(shown); const ey = y + R * Math.sin(shown);
  const helix = steps(24, (s) => [x + s * w, y + h * Math.sin(s * shown)]);
  const out = [rect('fig-wall', x - 24, y - 84, 24, 168), rect('fig-member', x, y - h, w, 2 * h), line('fig-guide', x, y, x + w, y), poly('fig-line-shear', helix),
    `<circle class="fig-member" cx="${cx}" cy="${y}" r="${R}"/>`, line('fig-guide', cx, y, cx + R + 26, y), area('fig-moment', [[cx, y], [ex, ey], [ex + 34 * Math.sin(shown), ey - 34 * Math.cos(shown)]]), line('fig-line-shear', cx, y, ex.toFixed(1), ey.toFixed(1)),
    dimText(x + w / 2, y + 112, `L = ${m(v.L)} m, d = ${v.d} mm`, 'middle'), tag('fig-moment-text', cx, y - R - 16, `${n3(r.tau)} MPa`), dimText(cx, y + 112, `twist drawn ${times} times larger`, 'middle'), handle('turn', ex, ey)];
  return svgFigure({ height: 268, label: `Shaft ${v.d} mm in diameter and ${m(v.L)} m long with a torque of ${n3(v.T)} kilonewton meters. The far end turns ${n3(r.thetaDeg)} degrees, and the stress at the surface is ${n3(r.tau)} MPa.`, body: out.join('') });
}

// ---------- Continuous beam over two spans ----------
const CB = { x: 50, w: 540, y: 96, v: 240, m: 380, h: 52 };
export const supportFrom = (px, L) => ((px - CB.x) / CB.w) * L;
export function figLiveTwoSpan(v, r) {
  const { x, w, y, h } = CB; const X = (s) => x + (s / r.L) * w; const xb = X(v.L1);
  const Vm = Math.max(...[r.RA, r.vLeft, r.vRight, r.RC].map(Math.abs)); const Mm = Math.max(r.MB, r.peak1, r.peak2); const V = (a) => CB.v - (a / Vm) * h; const M = (a) => CB.m - (a / Mm) * h;
  const load = (a, b, q, tallest) => {
    if (!q) return ''; const t = 12 + (26 * q) / tallest; const n = Math.max(2, Math.round((b - a) / 36));
    return rect('fig-moment', a, y - 4 - t, b - a, t) + steps(n, (k) => arrowTo('fig-arrow-m', a + k * (b - a), y - 4 - t, a + k * (b - a), y - 3)).join('');
  };
  const q = Math.max(v.w1, v.w2); const support = (px) => area('fig-member', [[px, y + 10], [px - 11, y + 28], [px + 11, y + 28]]) + ground(px - 18, px + 18, y + 28);
  const out = [load(x, xb, v.w1, q), load(xb, x + w, v.w2, q), rect('fig-member', x, y, w, 10), support(x), support(xb), support(x + w),
    tag('fig-moment-text', (x + xb) / 2, 32, `${v.w1} kN/m`), tag('fig-moment-text', (xb + x + w) / 2, 32, `${v.w2} kN/m`),
    ...[[x, r.RA], [xb, r.RB], [x + w, r.RC]].map(([px, R]) => inkText(px, y + 60, `${n3(R)} kN`, 'middle')),
    area('fig-shear', [[x, CB.v], [x, V(r.RA)], [xb, V(r.vLeft)], [xb, V(r.vRight)], [x + w, V(-r.RC)], [x + w, CB.v]]), line('fig-ink', x, CB.v, x + w, CB.v), dimText(x - 8, CB.v + 6, 'V', 'end'),
    area('fig-moment', [[x, CB.m], ...steps(40, (s) => [X(s * v.L1), M(r.m(s * v.L1))]), ...steps(40, (s) => [X(v.L1 + s * v.L2), M(r.m(v.L1 + s * v.L2))]), [x + w, CB.m]]), line('fig-ink', x, CB.m, x + w, CB.m), dimText(x - 8, CB.m + 6, 'M', 'end'),
    line('fig-guide', xb, y + 70, xb, CB.m + h), tag('fig-moment-text', xb, CB.m + h + 26, `−${n3(r.MB)} kN·m`), dimText(x, CB.m + h + 26, `${m(v.L1)} m`), dimText(x + w, CB.m + h + 26, `${m(v.L2)} m`, 'end'), handle('support', xb, y + 24)];
  return svgFigure({ height: CB.m + h + 40, label: `Beam over spans of ${m(v.L1)} m and ${m(v.L2)} m with ${v.w1} and ${v.w2} kN/m. Reactions ${n3(r.RA)}, ${n3(r.RB)} and ${n3(r.RC)} kN. Moment over the middle support ${n3(-r.MB)} kilonewton meters.`, body: out.join('') });
}

// ---------- Compaction curve ----------
const CC = { x: 74, y: 312, kx: 20, ky: 30, g0: 13, g1: 22, w1: 28 };
export const waterFrom = (px) => (px - CC.x) / CC.kx;
export function figLiveCompaction(v, r) {
  const { x, y, kx, ky, g0, g1, w1 } = CC; const X = (w) => x + w * kx; const Y = (g) => y - (g - g0) * ky; const lo = Math.max(3, v.wopt - 5.5); const hi = Math.min(w1, v.wopt + 5.5);
  const curve = steps(50, (s) => { const w = lo + s * (hi - lo); return [X(w), Y(Math.min(r.at(w), r.zero(w)))]; }); const zero = steps(60, (s) => s * w1).filter((w) => r.zero(w) <= g1 && r.zero(w) >= g0).map((w) => [X(w), Y(r.zero(w))]);
  const right = v.wopt > 15; const a = Math.max(lo, r.low); const b = Math.min(hi, r.high);
  const out = [rect('fig-water', X(a), Y(r.target), X(b) - X(a), y - Y(r.target)), line('fig-dim', x, y, X(w1), y), line('fig-dim', x, y, x, Y(g1)), ...[0, 10, 20].map((w) => dimText(X(w), y + 26, `${w}%`, 'middle')), ...[14, 16, 18, 20].map((g) => dimText(x - 10, Y(g) + 6, `${g}`, 'end') + line('fig-guide', x, Y(g), X(w1), Y(g))),
    poly('fig-line-shear', zero), poly('fig-line-moment', curve), line('fig-guide', X(v.wopt), Y(r.max), X(v.wopt), y), line('fig-ink', X(a), Y(r.target), X(b), Y(r.target)),
    tag('fig-shear-text', right ? X(4.6) : X(27.5), right ? Y(21.2) : Y(19.4), 'zero air voids', right ? 'middle' : 'end'), dimText(x - 20, Y(g1) - 14, 'dry unit weight, kN/m³'), dimText(X(w1), y + 26, 'water content', 'end'), handle('water', X(v.w), Y(r.dry))];
  return svgFigure({ height: y + 40, label: `Compaction curve with a peak of ${n3(r.max)} kN/m³ at a water content of ${v.wopt} percent. At ${v.w} percent the dry unit weight is ${n3(r.dry)}, which is ${n3(r.reached)} percent of the peak.`, body: out.join('') });
}

// ---------- Cut with a plane slip surface ----------
const SL = { x: 60, y: 270, k: 17, px: 390, pw: 220, ph: 210, top: 4 };
export const planeFrom = (px, py) => (Math.atan2(SL.y - py, px - SL.x) * 180) / Math.PI;
export function figLiveSlope(v, r) {
  const { x, y, k, px, pw, ph, top } = SL; const rad = Math.PI / 180; const H = v.H * k; const xf = x + H / Math.tan(v.beta * rad); const reach = 280; const tan = Math.tan(v.theta * rad);
  // The handle sits on the plane, on the top surface or before the edge of the drawing.
  const run = Math.min(H / tan, reach); const X = (t) => px + ((t - 5) / 80) * pw; const Y = (F) => y - (Math.min(F, top) / top) * ph;
  const curve = steps(80, (s) => 8 + s * (v.beta - 8.5)).map((t) => [t, planeSlide({ ...v, theta: t }).FS]).filter(([, F]) => F <= top).map(([t, F]) => [X(t), Y(F)]);
  const wedge = [[x, y], [xf, y - H], [x + run, y - H], ...(H / tan > reach ? [[x + run, y - run * tan]] : [])];
  const out = [area('fig-soil', [[20, y], [x, y], [xf, y - H], [x + reach, y - H], [x + reach, y + 24], [20, y + 24]]), area('fig-moment', wedge), line('fig-ink', x, y, xf.toFixed(1), y - H), line('fig-ink', 20, y, x, y), line('fig-line-shear', x, y, (x + run).toFixed(1), (y - run * tan).toFixed(1)),
    line('fig-dim', px, y, px + pw, y), line('fig-dim', px, y, px, y - ph), ...[1, 2, 3, 4].map((F) => dimText(px - 8, Y(F) + 6, `${F}`, 'end')), line('fig-line-moment', px, Y(1), px + pw, Y(1)), dimText(px, y - ph - 16, 'factor of safety'), dimText(px + pw, y + 28, 'angle of the plane', 'end'),
    poly('fig-curve', curve), dot('fig-ink-fill', X(r.weak.theta), Y(r.weak.FS)), dot('fig-dot-shear', X(v.theta), Y(r.FS)), dimText(x + 40, y + 48, `H = ${m(v.H)} m, plane ${v.theta}°`), handle('plane', x + run * 0.8, y - run * tan * 0.8)];
  return svgFigure({ height: y + 60, label: `Cut ${m(v.H)} m high at ${v.beta} degrees. On a plane at ${v.theta} degrees the factor of safety is ${n3(r.FS)}. The weakest plane is at ${n3(r.weak.theta)} degrees with ${n3(r.weak.FS)}.`, body: out.join('') });
}

// ---------- Critical path ----------
const CP = { x: 60, y: 44, row: 52, k: 14.6, h: 26 };
export const dayFrom = (px) => (px - CP.x) / CP.k;
export function figLivePath(v, r) {
  const { x, y, row, k, h } = CP; const names = Object.keys(r.act); const X = (d) => x + d * k; const end = y + 5 * row;
  const out = [line('fig-dim', x, end, X(36), end), ...[0, 6, 12, 18, 24, 30, 36].map((d) => line('fig-guide', X(d), y - 8, X(d), end) + dimText(X(d), end + 26, `${d}`, 'middle')), line('fig-line-moment', X(r.T), y - 14, X(r.T), end)];
  names.forEach((n, i) => { const a = r.act[n]; const t = y + i * row; if (a.float > 0) out.push(rect('fig-hole-open', X(a.EF), t + 6, a.float * k, h - 12)); out.push(rect(a.critical ? 'fig-moment' : 'fig-shear', X(a.ES), t, (a.EF - a.ES) * k, h), inkText(x - 22, t + 19, n, 'middle')); });
  for (const n of ['A', 'B', 'C', 'D', 'E']) out.push(handle(n, X(r.act[n].EF), y + names.indexOf(n) * row + h / 2));
  return svgFigure({ height: end + 40, label: `Bar chart of five activities. The project takes ${r.T} days, and the critical activities are ${r.critical.join(', ')}.`, body: out.join('') });
}

// ---------- Normal curve ----------
const NC = { x: 320, y: 250, k: 70, h: 190 };
export const valueFrom = (px, v) => v.mu + ((px - NC.x) / NC.k) * v.s;
export function figLiveNormal(v, r) {
  const { x, y, k, h } = NC; const X = (z) => x + z * k; const Y = (z) => y - Math.exp((-z * z) / 2) * h;
  const out = [area('fig-shear', [[X(r.za), y], ...steps(60, (s) => { const z = r.za + s * (r.zb - r.za); return [X(z), Y(z)]; }), [X(r.zb), y]]), poly('fig-curve', steps(120, (s) => [X(-4.2 + 8.4 * s), Y(-4.2 + 8.4 * s)])), line('fig-dim', X(-4.3), y, X(4.3), y), line('fig-guide', x, y, x, y - h),
    ...[-3, -2, -1, 0, 1, 2, 3].map((z) => line('fig-dim', X(z), y, X(z), y + 8) + dimText(X(z), y + 32, n3(v.mu + z * v.s), 'middle')), tag('fig-shear-text', x, 34, `${r.between > 99.99 ? '>99.99' : n3(r.between)}% between`), handle('low', X(r.za), Y(r.za)), handle('high', X(r.zb), Y(r.zb))];
  return svgFigure({ height: y + 46, label: `Normal curve with mean ${v.mu} and standard deviation ${v.s}. ${n3(r.between)} percent lies between ${v.a} and ${v.b}.`, body: out.join('') });
}
