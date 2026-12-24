// Beam with a prop and a gap, sign in the wind, gabion wall, two wells, headlights on a sag curve, risk of a budget, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, line, rect, ground } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const many = (n, f) => [...Array(n + 1)].map((_, i) => f(i / n));

// ---------- Beam with a late prop ----------
const SH = { x: 60, k: 60, y: 132, s: 1.3, base: 252, my: 390, km: 0.32 };
export const shoreGap = (py) => (py - SH.y) / SH.s;
export const shoreLoad = (py) => (SH.y - 10 - py) / 1.3;
export function figLiveShore(v, r) {
  const { x, k, y, s, base, my, km } = SH; const e = x + 8 * k; const c = x + 4 * k; const top = y - 10 - v.w * 1.3; const works = r.R > 0; const pt = y + (works ? r.d : v.g) * s; const step = (base - 8 - pt) / 8; const out = [ground(24, 580, base)];
  for (let i = 0; i <= 12; i++) out.push(arrowTo('fig-load', x + i * 40, top, x + i * 40, y - 6)); out.push(line('fig-line-ink', x, top, e, top), line('fig-guide', x, y, e, y), path('fig-line-ink', many(48, (t) => [x + 480 * t, y + r.sag(8 * t) * s])), area('fig-wall', [[x, y + 3], [x - 12, y + 23], [x + 12, y + 23]]), dot('fig-wall', e, y + 13, 10), line('fig-line-ink', x - 18, y + 23, x + 18, y + 23), line('fig-line-ink', e - 18, y + 23, e + 18, y + 23));
  out.push(line('fig-line-ink', c - 16, pt + 2, c + 16, pt + 2), path(works ? 'fig-line-shear' : 'fig-guide', [[c, pt + 2], ...[...Array(7)].map((_, i) => [c + (i % 2 ? 11 : -11), pt + 2 + step * (i + 1)]), [c, base - 4]]), rect('fig-wall', c - 18, base - 6, 36, 6));
  out.push(line('fig-dim', x, my, e, my), area('fig-moment', [[x, my], ...many(60, (t) => [x + 480 * t, my - r.mom(8 * t) * km]), [e, my]]), dimText(24, 28, `${v.w} kN/m, gap ${v.g} mm`), tag(works ? 'fig-shear-text' : 'fig-moment-text', 578, 28, works ? `prop takes ${n3(r.R)} kN` : 'prop not reached', 'end'), dimText(24, my + 44, 'bending moment'), handle('load', e - 40, top), handle('prop', c, y + v.g * s));
  return svgFigure({ height: my + 58, label: `Beam of 8 m with ${v.w} kN/m and a prop at midspan, ${v.g} mm below it before loading. The prop takes ${n3(r.R)} kN and the beam sags ${n3(r.d)} mm.`, body: out.join('') });
}

// ---------- Road sign in the wind ----------
const SI = { x: 300, y: 276, k: 26 };
export const signHeight = (py) => (SI.y - py) / SI.k;
export const signWidth = (px) => (2 * (px - SI.x)) / SI.k;
export function figLiveSign(v, r) {
  const { x, y, k } = SI; const c = y - v.h * k; const h = (v.B * k) / 2; const b = y + 0.8 * k; const bad = r.tips || r.F < 1.5; const q = (p) => Math.min(p * 0.28, 84); const out = [rect('fig-soil', 24, y, 556, 0.8 * k + 100), ground(24, 580, y), rect('fig-member', x - 4, c, 8, y - c), rect('fig-ink-fill', x - 9, c - 26, 18, 52), rect(bad ? 'fig-moment' : 'fig-wall', x - h, y, 2 * h, 0.8 * k), line('fig-line-ink', x - h, b, x + h, b)];
  if (!r.tips) out.push(area('fig-shear', [[x + h, b], [x + h, b + q(r.q)], [x + h - r.c * k, b + q(r.qm)], [x + h - r.c * k, b]]), dimText(x + h + 12, b + 34, `${n3(r.q)} kPa`));
  for (const d of [-16, 0, 16]) out.push(arrowTo('fig-load', x - 24 - 20 - v.H * 2, c + d, x - 14, c + d));
  out.push(dimText(x - 56 - v.H * 2, c + 5, `${v.H} kN`, 'end'), dimText(24, 28, `sign ${v.h.toFixed(1)} m up, block ${v.B.toFixed(1)} m`), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 578, 28, r.tips ? 'it tips over' : `safety ${n3(r.F)}`, 'end'), handle('sign', x, c), handle('edge', x + h, y + 10));
  return svgFigure({ height: b + 104, label: `Road sign ${v.h.toFixed(1)} m above the ground with a wind force of ${v.H} kN on a block ${v.B.toFixed(1)} m wide. The safety against overturning is ${n3(r.F)}.`, body: out.join('') });
}

// ---------- Gabion wall ----------
const GA = { x: 340, y: 330, k: 54 };
export const gabionToe = (px) => (GA.x - px) / GA.k;
export const gabionTop = (py) => (GA.y - py) / GA.k;
export function figLiveGabion(v, r) {
  const { x, y, k } = GA; const top = y - v.n * k; const toe = x - v.b * k; const tips = r.x <= 0; const bad = Math.min(r.Fs / 1.5, r.Fo / 2) < 1; const q = (p) => Math.min(p * 0.4, 56); const out = [rect('fig-soil', x, top, 580 - x, y - top), ground(24, 580, y)];
  r.w.forEach((w, i) => { const yy = y - (i + 1) * k; out.push(rect('fig-wall', x - w * k, yy, w * k, k)); for (let a = 0.5; a < w - 0.05; a += 0.5) out.push(line('fig-dim', x - a * k, yy, x - a * k, yy + k)); });
  if (!tips) out.push(area('fig-shear', [[toe, y + 3], [toe, y + 3 + q(r.qt)], [toe + r.c * k, y + 3 + q(r.qh)], [toe + r.c * k, y + 3]]), dimText(toe, y + 26 + q(r.qt), `${n3(r.qt)} kPa`));
  const yp = y - (v.n * k) / 3; out.push(arrowTo('fig-arrow-v', x + 24 + r.Pa * 1.3, yp, x + 4, yp), dimText(x + 32 + r.Pa * 1.3, yp + 5, `${n3(r.Pa)} kN`), dimText(24, 28, `${v.n} m high, ${v.b.toFixed(1)} m wide`), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 578, 28, tips ? 'it tips over' : `sliding ${n3(r.Fs)}`, 'end'), handle('toe', toe, y - k / 2), handle('top', x, top));
  return svgFigure({ height: y + 90, label: `Gabion wall of ${v.n} layers, ${v.b.toFixed(1)} m wide at the bottom. The safety against sliding is ${n3(r.Fs)} and against overturning ${n3(r.Fo)}.`, body: out.join('') });
}

// ---------- Two wells ----------
const PA = { x: 300, k: 1.3, y: 104, s: 15, gy: 74, top: 254, bot: 314 };
const pairC = 86.4 / (2 * Math.PI * 200);
export const pairApart = (px) => (2 * (px - PA.x)) / PA.k;
export const pairFlow = (py, v) => ((py - PA.y) / PA.s / pairC - v.Qb * Math.log(300 / v.x)) / Math.log(3000);
export function figLivePair(v, r) {
  const { x, k, y, s, gy, top, bot } = PA; const a = x - (v.x * k) / 2; const b = x + (v.x * k) / 2; const Y = (d) => Math.min(y + d * s, bot); const far = (d) => (24 - a) / k + (d * 556) / k; const xs = [...many(110, (t) => far(t)), -3, -1, -0.3, 0, 0.3, 1, 3, v.x - 3, v.x - 1, v.x - 0.3, v.x, v.x + 0.3, v.x + 1, v.x + 3].sort((p, q) => p - q); const dry = Math.max(r.sa, r.sb) > 10; const curve = (f) => xs.map((m) => [a + m * k, Y(f(m))]);
  const out = [rect('fig-soil', 24, top, 556, bot - top), line('fig-line-ink', 24, top, 580, top), line('fig-line-ink', 24, bot, 580, bot), ground(24, 580, gy), line('fig-guide', 24, y, 580, y), path('fig-guide', curve((m) => r.one(v.Qa, m))), ...(v.Qb > 0 ? [path('fig-guide', curve((m) => r.one(v.Qb, m - v.x)))] : []), path(dry ? 'fig-line-moment' : 'fig-line-shear', curve(r.at))];
  for (const [p, d] of [[a, r.sa], [b, r.sb]]) out.push(line('fig-ink-line', p - 4, gy - 8, p - 4, bot), line('fig-ink-line', p + 4, gy - 8, p + 4, bot), rect('fig-water', p - 4, Y(d), 8, bot - Y(d)));
  out.push(dimText(24, 28, `A ${v.Qa.toFixed(1)} L/s, B ${v.Qb.toFixed(1)} L/s`), tag(dry ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `A drops ${n3(r.sa)} m`, 'end'), dimText(a - 16, gy - 10, 'A', 'end'), dimText(b + 18, gy - 10, 'B'), dimText(32, top - 10, 'clay'), dimText(32, bot - 14, 'sand, 10 m'), line('fig-dim', a, bot + 16, b, bot + 16), dimText(x, bot + 38, `${v.x} m`, 'middle'), handle('level', a, Y(r.sa)), handle('well', b, gy));
  return svgFigure({ height: bot + 52, label: `Two wells ${v.x} m apart in a sand layer. The water drops ${n3(r.sa)} m in well A and ${n3(r.sb)} m in well B.`, body: out.join('') });
}

// ---------- Headlights in a dip ----------
const LI = { x: 40, k: 0.95, y: 150, s: 5.4, end: 560, b1: 262, b2: 300 };
export const lightsLength = (px) => (px - LI.x) / LI.k;
export const lightsSpeed = (px) => { const d = (px - LI.x) / LI.k; return 44.064 * (Math.sqrt((2.5 / 3.6) ** 2 + d / 22.032) - 2.5 / 3.6); };
export function figLiveLights(v, r) {
  const { x, k, y, s, end, b1, b2 } = LI; const X = (m) => x + m * k; const Y = (h) => y - h * s; const road = []; for (let m = -12; m <= end; m += 4) { const h = m < 0 ? (-v.g1 * m) / 100 : r.y(m); if (h > 18) break; road.push([X(m), Y(h)]); } const last = road[road.length - 1]; const ok = r.S >= r.D; const lamp = [X(4), Y(0.6) - 5];
  const lit = [lamp, ...many(40, (t) => [X(4 + (r.S - 4) * t), Y(r.y(4 + (r.S - 4) * t))])];
  const out = [area('fig-soil', [...road, [last[0], 232], [road[0][0], 232]]), area('fig-water', lit), path('fig-line-ink', road), line('fig-line-moment', ...lamp, X(r.S), Y(r.y(r.S))), rect('fig-ink-fill', X(-10), Y(0) - 15, 15, 7), rect('fig-ink-fill', X(-14), Y(0) - 9, 22, 7)];
  out.push(line('fig-line-moment', X(0), b1, X(r.S), b1), line('fig-line-shear', X(0), b2, X(r.D), b2), dimText(X(r.S) + 10, b1 + 5, `${n3(r.S)} m lit`), dimText(X(r.D) + 18, b2 + 5, `${n3(r.D)} m to stop`), dimText(24, 28, `${v.L} m curve, ${v.V} km/h`), tag(ok ? 'fig-shear-text' : 'fig-moment-text', 578, 28, ok ? 'light is enough' : 'light is too short', 'end'), handle('end', X(v.L), Y(r.y(v.L))), handle('stop', X(r.D), b2));
  return svgFigure({ height: b2 + 28, label: `Car at night at the start of a dip with a curve of ${v.L} m. The headlights reach ${n3(r.S)} m and the car needs ${n3(r.D)} m to stop.`, body: out.join('') });
}

// ---------- Risk of a budget ----------
const RI = { x: 40, k: 16.4, y: 296, s: 680 };
export const riskCost = (px) => 8 + (px - RI.x) / RI.k;
export function figLiveRisk(v, r) {
  const { x, k, y, s } = RI; const X = (m) => x + (m - 8) * k; const Y = (h) => y - h * s; const cut = Math.min(Math.max(v.x, v.a), v.b); const T = [v.c, Y(r.h(v.c))]; const left = [[X(v.a), y], ...(cut > v.c ? [[X(v.c), T[1]]] : []), [X(cut), Y(r.h(cut))], [X(cut), y]]; const right = [[X(cut), y], [X(cut), Y(r.h(cut))], ...(cut < v.c ? [[X(v.c), T[1]]] : []), [X(v.b), y]];
  const out = [area('fig-shear', left), area('fig-moment', right), path('fig-line-ink', [[X(v.a), y], [X(v.c), T[1]], [X(v.b), y]]), line('fig-dim', X(8), y, X(40), y), line('fig-line-ink', X(v.x), 64, X(v.x), y), dot('fig-ink-fill', X(r.m), y, 5)];
  for (const m of [10, 20, 30, 40]) out.push(line('fig-dim', X(m), y, X(m), y + 6), dimText(X(m), y + 36, `${m}`, 'middle'));
  out.push(dimText(X(40), y + 60, 'cost, million pesos', 'end'), dimText(24, 28, `budget ₱${v.x.toFixed(1)} million`), tag(r.p > 20 ? 'fig-moment-text' : 'fig-shear-text', 578, 28, r.p === 0 ? 'always enough' : `${n3(r.p)}% go over it`, 'end'), handle('budget', X(v.x), 64), handle('likely', X(v.c), T[1]), handle('high', X(v.b), y));
  return svgFigure({ height: y + 74, label: `Triangle of the possible cost from ${v.a} to ${v.b} million pesos, most likely ${v.c}. The chance of going over a budget of ${v.x} million is ${n3(r.p)}%.`, body: out.join('') });
}
