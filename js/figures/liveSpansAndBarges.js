// Beam over three spans, crank and piston, entry of a roundabout, cooling rod, pile pushed sideways, crane barge, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { circleEntry } from '../models/circleEntry.js';
import { crankTurn } from '../models/crankTurn.js';
import { coolingRod } from '../models/coolingRod.js';
import { svgFigure, dimText, inkText, line, rect, ground, verticalDimension } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const many = (n, f) => [...Array(n + 1)].map((_, i) => f(i / n));

// ---------- Beam over three spans ----------
const SP = { x: 50, w: 500, y: 142, s: 1.5, d: 12, m: 270 };
export const spanCenter = (px) => { const u = Math.min(0.75, Math.max(0.5, (px - SP.x) / SP.w)); return (12 * u - 6) / (1 - u); };
export const spanLoad = (py) => (SP.y - 2 - SP.d - py) / SP.s;
export function figLiveSpans(v, r) {
  const { x, w, y, s, d, m } = SP; const k = w / (12 + v.L); const xs = [0, 6, 6 + v.L, 12 + v.L].map((a) => x + a * k); const out = [rect('fig-wall', x, y - 2 - d, w, d)]; const on = [v.p !== 2, v.p !== 3, v.p !== 2]; const wo = 10 + (on[0] ? v.W : 0); const wc = 10 + (on[1] ? v.W : 0); const h = v.W * s;
  on.forEach((is, i) => { if (is) out.push(rect('fig-shear', xs[i], y - 2 - d - h, xs[i + 1] - xs[i], h)); });
  out.push(rect('fig-ink-fill', x, y, w, 8), ...xs.map((a) => area('fig-member', [[a, y + 8], [a - 10, y + 26], [a + 10, y + 26]])), ...xs.map((a, i) => inkText((a - 16).toFixed(1), y + 25, 'ABCD'[i], 'end')));
  const M = (a) => (a <= 6 ? r.A * a - (wo * a * a) / 2 : a <= 6 + v.L ? -r.M + (wc * (a - 6) * (v.L - (a - 6))) / 2 : M(12 + v.L - a)); const list = many(120, (t) => [(12 + v.L) * t, M((12 + v.L) * t)]); const big = Math.max(...list.map(([, q]) => Math.abs(q)), r.M); const c = 62 / big; const P = (a, q) => [x + a * k, m + q * c];
  out.push(area('fig-shear', [[x, m], ...list.map(([a, q]) => P(a, Math.max(q, 0))), [x + w, m]]), area('fig-moment', [[x, m], ...list.map(([a, q]) => P(a, Math.min(q, 0))), [x + w, m]]), line('fig-dim', x, m, x + w, m), tag('fig-moment-text', xs[1], m - 72, n3(r.M)), tag(r.mid >= 0 ? 'fig-shear-text' : 'fig-moment-text', (xs[1] + xs[2]) / 2, m + Math.max(r.mid, 0) * c + 24, n3(r.mid)), tag('fig-shear-text', x + 3 * k, m + (r.out > 0 ? r.out * c : 0) + 24, r.out > 0 ? n3(r.out) : 'lifted'));
  out.push(dimText(24, 28, `center span ${v.L.toFixed(1)} m`), dimText(578, 28, `live load ${v.W} kN/m`, 'end'), dimText(x + w, m + 98, 'bending moment, kN·m', 'end'), handle('load', on[1] ? x + w / 2 : x + 3 * k, y - 2 - d - h), handle('span', xs[2], y + 4));
  return svgFigure({ height: m + 112, label: `Beam over spans of 6, ${v.L} and 6 m with a live load of ${v.W} kN/m on ${v.p === 1 ? 'all spans' : v.p === 2 ? 'the center span' : 'the outer spans'}. The moment over the inner supports is ${n3(r.M)} kN·m.`, body: out.join('') });
}

// ---------- Crank and piston ----------
const CR = { x: 130, y: 130, k: 1.06, gx: 60, gy: 316, gk: 500 / 360, gs: 50 };
export const crankPin = (px, py) => ({ q: ((Math.atan2(CR.y - py, px - CR.x) * 180) / Math.PI + 360) % 360, r: Math.hypot(px - CR.x, py - CR.y) / CR.k });
export function figLiveCrank(v, r) {
  const { x, y, k, gx, gy, gk, gs } = CR; const a = (v.q * Math.PI) / 180; const p = [x + v.r * k * Math.cos(a), y - v.r * k * Math.sin(a)]; const s = x + (v.r + 200 - r.x) * k; const out = [];
  out.push(path('fig-guide', many(60, (t) => [x + v.r * k * Math.cos(2 * Math.PI * t), y + v.r * k * Math.sin(2 * Math.PI * t)])), line('fig-guide', x, y, 520, y), line('fig-ink', 200, y - 32, 500, y - 32), line('fig-ink', 200, y + 32, 500, y + 32), line('fig-ink', 500, y - 32, 500, y + 32), rect('fig-member', s - 14, y - 30, 44, 60), line('fig-line-shear', x, y, ...p.map((c) => c.toFixed(1))), line('fig-line-ink', ...p.map((c) => c.toFixed(1)), s.toFixed(1), y), dot('fig-ink-fill', x, y, 6), dot('fig-ink-fill', s, y, 5));
  if (Math.abs(r.v) > 0.02 * r.u) { const L = 60 * (r.v / r.top); out.push(arrowTo('fig-arrow-m', s + 8, y + 50, s + 8 - L, y + 50)); }
  const C = many(120, (t) => [gx + 360 * t * gk, gy - (gs * crankTurn({ r: v.r, l: 200, q: 360 * t, N: v.N }).v) / r.top]); const g = [gx + v.q * gk, gy - (gs * r.v) / r.top];
  out.push(line('fig-dim', gx, gy, gx + 500, gy), path('fig-guide', many(80, (t) => [gx + 360 * t * gk, gy - (gs * r.u * Math.sin(2 * Math.PI * t)) / r.top])), path('fig-line-moment', C), line('fig-guide', g[0], gy - 62, g[0], gy + 62), dot('fig-moment', ...g, 6));
  for (const q of [0, 90, 180, 270, 360]) out.push(dimText(gx + q * gk, gy + 84, `${q}°`, 'middle'));
  out.push(dimText(24, 28, `${v.q}°, crank ${v.r} mm`), tag('fig-moment-text', 578, 28, `${n3(Math.abs(r.v))} m/s`, 'end'), dimText(gx, gy - 66, 'speed of the piston'), handle('pin', p[0].toFixed(1), p[1].toFixed(1)));
  return svgFigure({ height: gy + 98, label: `Crank of ${v.r} mm at ${v.q} degrees with a rod of 200 mm and a piston. The piston moves at ${n3(Math.abs(r.v))} m/s.`, body: out.join('') });
}

// ---------- Entry of a roundabout ----------
const CE = { x: 74, y: 296, kx: 0.35, ky: 0.2 };
export const entryPoint = (px, py) => ({ vc: (px - CE.x) / CE.kx, ve: (CE.y - py) / CE.ky });
export function figLiveCircle(v, r) {
  const { x, y, kx, ky } = CE; const X = (a) => x + a * kx; const Y = (b) => y - b * ky; const curve = (f) => many(60, (t) => [X(1400 * t), Y(f * circleEntry({ vc: 1400 * t, ve: 1 }).c)]); const cls = +r.x.toPrecision(3) > 1 ? 'fig-moment' : 'fig-shear'; const out = [];
  for (const b of [0, 400, 800, 1200]) out.push(line('fig-dim', x, Y(b), X(1400), Y(b)), dimText(x - 8, Y(b) + 5, `${b}`, 'end'));
  for (const a of [0, 400, 800, 1200]) out.push(dimText(X(a), y + 24, `${a}`, 'middle'));
  out.push(rect(cls, X(v.vc) - 7, Y(v.ve), 14, y - Y(v.ve)), path('fig-line-shear', curve(1)), path('fig-guide', curve(0.85)), dot('fig-shear', X(v.vc), Y(r.c), 5), dimText(X(1400), y + 48, 'flow in the circle, veh/h', 'end'), dimText(24, 28, 'entering flow, veh/h'), tag(+r.x.toPrecision(3) > 0.85 ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `${n3(100 * r.x)}% of the capacity`, 'end'), handle('point', X(v.vc), Y(v.ve)));
  return svgFigure({ height: y + 62, label: `Capacity of an entry against the flow in the circle. With ${v.vc} vehicles an hour in the circle the capacity is ${n3(r.c)}, and ${v.ve} want to enter.`, body: out.join('') });
}

// ---------- Cooling rod ----------
const FI = { x: 70, k: 480, y: 270, s: 1.3 };
export const finPoint = (px) => (px - FI.x) / FI.k;
export const finEnd = (px) => (px - FI.x) / FI.k;
export function figLiveFin(v, r) {
  const { x, k, y, s } = FI; const X = (a) => x + a * k; const Y = (q) => y - q * s; const at = Math.min(v.x, v.L); const C = many(80, (t) => [X(v.L * t), Y(coolingRod({ q0: 150, m: v.m, L: v.L, x: v.L * t }).q)]); const out = [];
  for (const q of [0, 50, 100, 150]) out.push(line('fig-dim', x, Y(q), X(1), Y(q)), dimText(x - 8, Y(q) + 5, `${q}`, 'end'));
  out.push(area('fig-moment', [[x, y], ...C, [X(v.L), y]]), path('fig-line-moment', C), path('fig-guide', many(60, (t) => [X(t), Y(150 * Math.exp(-v.m * t))])), rect('fig-ink-fill', x - 22, y + 14, 22, 44), rect('fig-wall', x, y + 28, v.L * k, 16));
  for (const [a, q] of many(8, (t) => [v.L * t, coolingRod({ q0: 150, m: v.m, L: v.L, x: v.L * t }).q]).slice(0, -1)) out.push(arrowTo('fig-arrow-m', X(a) + 10, y + 48, X(a) + 10, y + 50 + 0.3 * q));
  out.push(line('fig-guide', X(at), Y(r.q), X(at), y + 28), dimText(24, 28, `degrees above the air, m = ${v.m.toFixed(1)}`), tag('fig-moment-text', 578, 28, `${n3(r.q)}°C`, 'end'), dimText(X(1), y + 112, `rod ${v.L.toFixed(2)} m long`, 'end'), handle('point', X(v.x), v.x > v.L ? y : Y(r.q)), handle('end', X(v.L), y + 36));
  return svgFigure({ height: y + 124, label: `Rod ${v.L} m long, 150 degrees hotter than the air at its left end. At ${at} m it is ${n3(r.q)} degrees hotter than the air, at its free end ${n3(r.qe)}.`, body: out.join('') });
}

// ---------- Pile pushed sideways ----------
const PU = { x: 250, y: 214, k: 34 };
export const pushTop = (py) => (PU.y - py) / PU.k;
export const pushToe = (py) => (py - PU.y) / PU.k;
export function figLivePushed(v, r) {
  const { x, y, k } = PU; const top = y - v.e * k; const toe = y + v.L * k; const fail = +r.FS.toPrecision(3) < 1; const f = r.f * k; const p = Math.min(90, 26 * r.f); const out = [rect('fig-soil', 24, y, 556, 160), line('fig-line-ink', 24, y, 580, y), rect(fail ? 'fig-moment' : 'fig-member', x - 10, top, 20, toe - top)];
  out.push(arrowTo('fig-load', x - 14 - 24 - v.P, top, x - 14, top), area('fig-shear', [[x + 10, y], [x + 10 + p, y + f], [x + 10, y + f]]));
  if (!fail) { const mx = 440; const M = (z) => (z <= r.f ? v.P * (v.e + z) - (v.P * z ** 3) / (3 * r.f ** 2) : NaN); const c = 90 / r.M; out.push(area('fig-moment', [[mx, top], [mx + v.P * v.e * c, y], ...many(30, (t) => [mx + M(r.f * t) * c, y + f * t]), [mx, y + f]]), line('fig-dim', mx, top, mx, y + f), tag('fig-moment-text', mx + 4, y + f + 26, `${n3(r.M)} kN·m`)); }
  out.push(verticalDimension({ x: x - 120, ys: [Math.round(top), y, Math.round(toe)], labels: [`${v.e.toFixed(1)} m`, `${v.L.toFixed(1)} m`], side: 'left' }), dimText(24, 28, `push ${v.P} kN`), tag(+r.FS.toPrecision(3) < 3 ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `safety ${n3(r.FS)}`, 'end'), handle('top', x, top), handle('toe', x, toe));
  return svgFigure({ height: 386, label: `Pile ${v.L} m deep in sand, pushed with ${v.P} kN at ${v.e} m above the ground. The safety is ${n3(r.FS)}.`, body: out.join('') });
}

// ---------- Crane barge ----------
const BG = { x: 230, y: 318, k: 17 };
export const bargeLoad = (px) => (px - BG.x) / BG.k;
export const bargeSide = (px) => (2 * (BG.x - px)) / BG.k;
export function figLiveBarge(v, r) {
  const { x, y, k } = BG; const W = v.B * k; const deck = y - 3.5 * k; const tx = x + v.x * k; const ty = y - 15 * k; const t = Math.min(Math.tan((r.q * Math.PI) / 180), 0.5); const a = Math.atan(t); const wl = (px) => y - r.T * k - (px - x) * t; const bad = r.low < 0; const rope = 110; const lx = tx + rope * Math.sin(a); const ly = ty + rope * Math.cos(a);
  const out = [area('fig-water', [[24, wl(24)], [580, wl(580)], [580, 376], [24, 376]]), rect(bad ? 'fig-moment' : 'fig-member', x - W / 2, deck, W, 3.5 * k), line('fig-line-shear', 24, wl(24), 580, wl(580)), line('fig-guide', x, 40, x, y), rect('fig-ink-fill', x - 12, deck - 22, 24, 22), line('fig-line-ink', x, deck - 22, tx, ty), line('fig-line-ink', tx, ty, lx, ly), rect('fig-member', lx - 14, ly, 28, 24)];
  out.push(dot('fig-moment', x, y - r.G * k, 5), dimText(x + 10, y - r.G * k + 5, 'G'), ...(r.G + r.GM < 15 ? [dot('fig-shear', x, y - (r.G + r.GM) * k, 5), dimText(x - 10, y - (r.G + r.GM) * k + 5, 'M', 'end')] : []), dimText(24, 28, `${v.w} kN at ${v.x.toFixed(1)} m, barge ${v.B.toFixed(1)} m wide`), tag(bad || +r.q.toPrecision(3) > 5 ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `heel ${n3(r.q)}°`, 'end'), handle('load', tx, ty), handle('side', x - W / 2, y - 1.75 * k));
  return svgFigure({ height: 382, label: `Crane barge ${v.B} m wide with ${v.w} kN hanging ${v.x} m from its center line. It heels ${n3(r.q)} degrees.`, body: out.join('') });
}
