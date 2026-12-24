// Forklift, two pumps side by side, sand drains, rock on a sloping crack, bus or car, lower price, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, line, rect, ground, loadArrow } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const pc = (x) => (x > 99.9 ? '> 99.9' : n3(x));
const many = (n, f) => [...Array(n + 1)].map((_, i) => f(i / n));

// ---------- Forklift ----------
const FK = { x: 290, y: 306, k: 78 };
export const forkReach = (px) => (FK.x - px) / FK.k;
export const forkHeight = (py) => (FK.y - py) / FK.k;
export function figLiveForklift(v, r) {
  const { x, y, k } = FK; const lx = x - v.a * k; const ly = y - v.hp * k; const rx = x + 1.6 * k; const w = 20 + v.P * 0.55; const bad = r.Rr <= 0; const mast = Math.min(ly - 20, y - 130);
  const out = [ground(60, 560, y), rect('fig-member', x - 12, y - 78, 1.6 * k + 44, 56), line('fig-line-ink', x + 18, y - 78, x + 26, y - 138), line('fig-line-ink', x + 26, y - 138, x + 96, y - 138), line('fig-line-ink', x + 96, y - 138, x + 104, y - 78), line('fig-line-ink', x - 16, y - 12, x - 16, mast), line('fig-line-ink', x - 16, ly + w / 2 + 3, lx - w / 2, ly + w / 2 + 3), rect(bad ? 'fig-moment' : 'fig-wall', lx - w / 2, ly - w / 2, w, w), dot('fig-ink-fill', x, y - 17, 17), dot('fig-ink-fill', rx, y - 17, 17)];
  out.push(loadArrow(x + 0.9 * k, y - 116, x + 0.9 * k, y - 50), dimText(x + 0.9 * k - 8, y - 146, '40 kN', 'middle'), arrowTo('fig-arrow-v', x, y + 24 + Math.min(r.Rf, 85) * 0.5, x, y + 12), dimText(x - 14, y + 44, `${n3(r.Rf)} kN`, 'end'), bad ? '' : arrowTo('fig-arrow-v', rx, y + 24 + r.Rr * 1.1, rx, y + 12), dimText(rx + 14, y + 44, bad ? 'no force' : `${n3(r.Rr)} kN`));
  out.push(line('fig-guide', lx, ly, lx, y), dimText(24, 28, `load ${v.P} kN, ${v.a.toFixed(2)} m in front`), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 576, 28, bad ? 'tips at rest' : `tips when it brakes at ${n3(r.d)} m/s²`, 'end'), handle('load', lx, ly));
  return svgFigure({ height: y + 76, label: `Forklift with ${v.P} kN on its fork, ${v.a.toFixed(2)} m in front of the front wheels and ${v.hp.toFixed(1)} m high. The rear wheels carry ${n3(r.Rr)} kN.`, body: out.join('') });
}

// ---------- Two pumps side by side ----------
const TP = { x: 70, y: 300, kx: 2.75, ky: 3.6 };
export const pumpLift = (py) => (TP.y - py) / TP.ky;
export function figLiveTwopumps(v, r) {
  const { x, y, kx, ky } = TP; const P = (q, h) => [x + q * kx, y - h * ky]; const k = v.k / 1e4; const end = Math.min(180, Math.sqrt((65 - v.Hs) / k));
  const out = [line('fig-dim', x, y, x + 184 * kx, y), line('fig-dim', x, y, x, y - 72 * ky)];
  for (const q of [50, 100, 150]) out.push(line('fig-dim', x + q * kx, y, x + q * kx, y + 6), dimText(x + q * kx, y + 24, `${q}`, 'middle'));
  for (const h of [20, 40, 60]) out.push(line('fig-dim', x - 6, y - h * ky, x, y - h * ky), dimText(x - 26, y - h * ky + 5, `${h}`, 'end'));
  out.push(path('fig-line-shear', many(60, (t) => P(122 * t, 60 - 0.004 * (122 * t) ** 2))), path('fig-line-moment', many(60, (t) => P(180 * t, 60 - 0.001 * (180 * t) ** 2))), path('fig-line-ink', many(60, (t) => P(end * t, v.Hs + k * (end * t) ** 2))), dot('fig-dot-shear', ...P(r.Q1, r.H1), 6), dot('fig-dot-moment', ...P(r.Q2, r.H2), 6), line('fig-guide', ...P(r.Q1, r.H1), ...P(r.Q1, 0)), line('fig-guide', ...P(r.Q2, r.H2), ...P(r.Q2, 0)));
  out.push(dimText(x + 184 * kx, y + 46, 'liters per second', 'end'), dimText(x + 8, y - 72 * ky + 4, 'head, m'), tag('fig-shear-text', 300, y - 72 * ky + 4, `one pump ${n3(r.Q1)}`, 'middle'), tag('fig-moment-text', 578, y - 72 * ky + 4, `both ${n3(r.Q2)} L/s`, 'end'), handle('lift', x, y - v.Hs * ky));
  return svgFigure({ height: y + 58, label: `Head and flow of one pump, of two equal pumps side by side, and of a main with a lift of ${v.Hs} m. One pump gives ${n3(r.Q1)} L/s and both give ${n3(r.Q2)} L/s.`, body: out.join('') });
}

// ---------- Sand drains ----------
const SD = { x: 98, y: 170, k: 34, gx: 316, gy: 290, kx: 10.6, ky: 2.3 };
export const drainSpacing = (px) => (px - SD.x) / SD.k;
export const drainTime = (px) => (px - SD.gx) / SD.kx;
export function figLiveDrains(v, r) {
  const { x, y, k, gx, gy, kx, ky } = SD; const S = v.s * k; const h = S * 0.866; const out = [rect('fig-soil', 24, 44, 236, 252)];
  for (let j = -5; j <= 5; j++) for (let i = -3; i <= 5; i++) { const px = x + (i + (j % 2 ? 0.5 : 0)) * S; const py = y + j * h; if (px > 32 && px < 252 && py > 52 && py < 288) out.push(dot('fig-wall', px, py, 0.15 * k)); }
  out.push(`<circle class="fig-guide" fill="none" cx="${x}" cy="${y}" r="${(0.525 * S).toFixed(1)}"/>`, line('fig-line-ink', x, y, x + S, y), dimText(24, 28, `from above, ${v.s.toFixed(1)} m apart`));
  const U = (t) => gy - t * ky; const X = (t) => gx + t * kx;
  out.push(line('fig-dim', gx, gy, gx + 24 * kx + 6, gy), line('fig-dim', gx, gy, gx, gy - 104 * ky), line('fig-guide', gx, U(90), gx + 24 * kx, U(90)), path('fig-line-shear', r.curve.map(([t, , uv]) => [X(t), U(uv)])), path('fig-line-moment', r.curve.map(([t, u]) => [X(t), U(u)])), dot('fig-dot-shear', X(v.t), U(r.Uv), 5));
  for (const t of [6, 12, 18, 24]) out.push(line('fig-dim', X(t), gy, X(t), gy + 6), dimText(X(t), gy + 24, `${t}`, 'middle'));
  out.push(dimText(gx + 24 * kx, gy + 46, 'months', 'end'), dimText(gx - 6, U(90) + 5, '90%', 'end'), tag('fig-moment-text', gx, 28, `with ${pc(r.U)}%`, 'start'), tag('fig-shear-text', 578, 28, `without ${n3(r.Uv)}%`, 'end'), handle('drain', x + S, y), handle('time', X(v.t), U(r.U)));
  return svgFigure({ height: gy + 58, label: `Sand drains ${v.s.toFixed(1)} m apart. After ${v.t} months the clay has done ${pc(r.U)}% of its settlement with drains and ${n3(r.Uv)}% without.`, body: out.join('') });
}

// ---------- Rock on a sloping crack ----------
const RK = { x: 110, y: 330, w: 330, h: 245 };
export const rockSlope = (py) => (Math.atan2(RK.y - py, RK.h) * 180) / Math.PI;
export function figLiveRock(v, r) {
  const a = (v.q * Math.PI) / 180; const [c, s] = [Math.cos(a), Math.sin(a)]; const { x, y, w } = RK; const P = (d, e) => [x + d * c - e * s, y - d * s - e * c]; const L = w / c; const m = L * 0.42; const bad = r.F < 1; const top = [x + RK.h, y - RK.h * Math.tan(a)]; const f = 0.055; const slide = bad ? 26 : 0; const at = m - slide;
  const out = [area('fig-soil', [[40, y], [x, y], P(L * 1.12, 0), [P(L * 1.12, 0)[0], y + 22], [40, y + 22]]), area(bad ? 'fig-moment' : 'fig-wall', [P(at - 70, 0), P(at + 70, 0), P(at + 70, 84), P(at - 70, 84)])];
  if (v.u > 0) { out.push(line('fig-line-shear', ...P(at - 70, 0), ...P(at + 70, 0))); for (const d of [-48, 0, 48]) out.push(arrowTo('fig-arrow-v', ...P(at + d, -8 - v.u * 1.8), ...P(at + d, -2))); }
  if (v.T > 0) for (const d of [-38, 38]) out.push(line('fig-line-ink', ...P(at + d, 96), ...P(at + d, -40 - v.T * 0.012)), line('fig-line-ink', ...P(at + d - 9, 88), ...P(at + d + 9, 88)));
  const g = P(at, 42); out.push(loadArrow(g[0], g[1], g[0], g[1] + 74), dot('fig-ink-fill', ...g, 4), arrowTo('fig-arrow-m', ...P(at - 78, 42), ...P(at - 78 - r.S * f, 42)), dimText(24, 28, `slope ${v.q}°, water ${v.u} kPa`), dimText(24, 52, v.T > 0 ? `bolts ${v.T} kN` : 'no bolts'), tag(r.F < 1.5 ? 'fig-moment-text' : 'fig-shear-text', 576, y + 48, `safety ${n3(r.F)}`, 'end'), dimText(48, y - 8, 'road'), handle('slope', top[0], top[1]));
  return svgFigure({ height: y + 62, label: `Block of rock on a crack that slopes at ${v.q}°, with ${v.u} kPa of water pressure and ${v.T} kN of bolts. The factor of safety is ${n3(r.F)}.`, body: out.join('') });
}

// ---------- Bus or car ----------
const FA = { gx: 296, gy: 286, kx: 2.95, ky: 2.2 };
export const fareTime = (px) => 10 + (px - FA.gx) / FA.kx;
export function figLiveFare(v, r) {
  const { gx, gy, kx, ky } = FA; const X = (t) => gx + (t - 10) * kx; const Y = (p) => gy - p * ky; const share = (t) => 100 / (1 + Math.exp(-4 + 0.05 * t + 0.02 * v.cb)); const nb = Math.round(r.bus / 4); const out = [];
  for (let i = 0; i < 25; i++) { const px = 46 + (i % 5) * 42; const py = 74 + Math.floor(i / 5) * 46; const cls = i < nb ? 'fig-moment' : 'fig-shear'; out.push(dot(cls, px, py, 7), `<path class="${cls}" d="M ${px - 11} ${py + 28} v -9 a 11 9 0 0 1 22 0 v 9 z"/>`); }
  out.push(dimText(34, 318, `${nb} of 25 take the bus`), dimText(34, 28, `${v.tb} min, ${v.cb} pesos`), line('fig-dim', gx, gy, gx + 90 * kx + 6, gy), line('fig-dim', gx, gy, gx, gy - 104 * ky), line('fig-guide', gx, Y(50), gx + 90 * kx, Y(50)), path('fig-line-moment', many(60, (t) => [X(10 + 90 * t), Y(share(10 + 90 * t))])));
  for (const t of [10, 40, 70, 100]) out.push(line('fig-dim', X(t), gy, X(t), gy + 6), dimText(X(t), gy + 24, `${t}`, 'middle'));
  out.push(dimText(gx + 90 * kx, gy + 46, 'minutes by bus', 'end'), dimText(gx + 8, Y(50) + 20, '50%'), tag('fig-moment-text', 572, 28, `bus ${n3(r.bus)}%`, 'end'), handle('time', X(v.tb), Y(r.bus)));
  return svgFigure({ height: gy + 58, label: `Share of people who take the bus against its travel time, for a fare of ${v.cb} pesos. At ${v.tb} minutes it is ${n3(r.bus)}%.`, body: out.join('') });
}

// ---------- Lower price ----------
const PR = { gx: 316, gy: 286, kx: 8.4, top: 200, gh: 220 };
export const priceDrop = (px) => (px - PR.gx) / PR.kx;
export function figLivePrice(v, r) {
  const { gx, gy, kx, top, gh } = PR; const k = 0.56; const X = (c) => gx + c * kx; const Y = (p) => gy - (Math.min(p, top) / top) * gh; const need = (c) => 100 * (r.m0 / (400 - 4 * c - v.V) - 1); let last = 30; while (last > 0 && need(last) > top) last -= 0.1; const p1 = 400 - 4 * v.c; const out = [];
  for (const [px, p, m, name] of [[50, 400, r.m0, 'before'], [160, p1, r.m1, 'after']]) out.push(rect('fig-wall', px, gy - v.V * k, 70, v.V * k), rect(px > 100 ? 'fig-shear' : 'fig-member', px, gy - p * k, 70, m * k), dimText(px + 35, gy + 24, name, 'middle'), dimText(px + 35, gy - p * k - 8, `${n3(p)}`, 'middle'), dimText(px + 35, gy - 20, 'cost', 'middle'));
  out.push(ground(34, 250, gy), dimText(34, 28, 'pesos for each piece'), line('fig-dim', gx, gy, gx + 30 * kx + 6, gy), line('fig-dim', gx, gy, gx, gy - gh - 8), path('fig-line-moment', many(80, (t) => [X(last * t), Y(need(last * t))])));
  for (const c of [10, 20, 30]) out.push(line('fig-dim', X(c), gy, X(c), gy + 6), dimText(X(c), gy + 24, `${c}`, 'middle'));
  for (const p of [100, 200]) out.push(line('fig-dim', gx - 6, Y(p), gx, Y(p)), dimText(gx - 10, Y(p) + 5, `${p}`, 'end'));
  out.push(dimText(gx + 30 * kx, gy + 46, 'cut of the price, %', 'end'), tag('fig-moment-text', 578, 28, `must sell ${n3(r.x)}% more`, 'end'), handle('cut', X(v.c), Y(r.x)));
  if (r.x > top) out.push(dimText(gx + 30 * kx + 4, Y(80), 'off the chart', 'end'));
  return svgFigure({ height: gy + 58, label: `Price of 400 pesos cut by ${v.c}% with a cost of ${v.V} pesos. The number sold must rise by ${n3(r.x)}% for the same profit.`, body: out.join('') });
}
