// Elevator and counterweight, hook as a curved beam, city train, two basins, ball in a hole, embankment on a clay seam, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, line, rect, ground } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const many = (n, f) => [...Array(n + 1)].map((_, i) => f(i / n));

// ---------- Elevator and counterweight ----------
const LF = { x: 290, y: 104, r: 56, car: 350, top: 170, ck: 0.09 };
export const liftLoad = (py) => (LF.car - py) / 0.1;
export const liftWeight = (py) => (py - LF.top) / LF.ck;
export function figLiveLift(v, r) {
  const { x, y, r: q, car, top, ck } = LF; const a = x - q; const b = x + q; const slip = +r.k.toPrecision(3) > 1.9; const cls = slip ? 'fig-line-moment' : 'fig-line-shear'; const low = top + v.m * ck; const s = v.a === 0 ? 0 : Math.sign(v.a);
  const out = [ground(x - 80, x + 80, 40), line('fig-line-ink', x, 42, x, y), dot('fig-member', x, y, q), dot('fig-ink-fill', x, y, 5), line(cls, a, y, a, 214), line(cls, b, y, b, top), rect('fig-member', a - 100, 214, 136, car - 214), rect('fig-shear', a - 100, car - v.p * 0.1, 136, v.p * 0.1), rect('fig-wall', b - 18, top, 58, low - top)];
  if (s) out.push(arrowTo('fig-arrow-v', a - 124, 290 + s * (14 + 14 * Math.abs(v.a)), a - 124, 290 - s * (14 + 14 * Math.abs(v.a))));
  out.push(dimText(a - 10, 168, `${n3(r.T1)} kN`, 'end'), dimText(b + 16, 160, `${n3(r.T2)} kN`), dimText(a - 32, 372, `${1000 + v.p} kg`, 'middle'), dimText(b + 50, top + 34, `${v.m} kg`), dimText(24, 28, s ? `${Math.abs(v.a).toFixed(1)} m/s² ${s > 0 ? 'upward' : 'downward'}` : 'steady speed'), tag(slip ? 'fig-moment-text' : 'fig-shear-text', 578, 28, slip ? 'the ropes slip' : `ratio ${n3(r.k)}`, 'end'), handle('load', a - 64, car - v.p * 0.1), handle('weight', b + 11, low));
  return svgFigure({ height: 388, label: `Elevator car of ${1000 + v.p} kg and counterweight of ${v.m} kg. The rope forces are ${n3(r.T1)} kN and ${n3(r.T2)} kN.`, body: out.join('') });
}

// ---------- Hook as a curved beam ----------
const HK = { x: 214, y: 210, k: 0.74 };
export const hookInner = (px, py) => Math.hypot(px - HK.x, py - HK.y) / HK.k;
export const hookOuter = (px, v) => (HK.x - px) / HK.k - v.ri;
export function figLiveHook(v, r) {
  const { x, y, k } = HK; const i = v.ri * k; const o = r.ro * k; const bad = +r.si.toPrecision(3) > 165; const arc = (q, up) => many(40, (t) => { const g = Math.PI / 2 + Math.PI * (up ? t : 1 - t); return [x + q * Math.cos(g), y + q * Math.sin(g)]; }); const m = (i + o) / 2; const c = Math.SQRT1_2;
  const [x1, x2, z] = [330, 560, 230]; const s = 110 / Math.max(r.si, r.so); const S = (q) => r.d + (r.M * (r.rn - q)) / (r.A * r.e * q); const X = (q) => x1 + ((r.ro - q) / v.h) * (x2 - x1); const st = (6 * r.M) / (r.A * v.h); const pt = many(40, (t) => { const q = v.ri + v.h * t; return [X(q), z - S(q) * s]; });
  const zero = pt.findIndex(([, py]) => py > z); const cut = zero < 1 ? pt.length : zero;
  const out = [area('fig-member', [...arc(o, true), ...arc(i, false)]), line('fig-guide', x, 46, x, 394), line('fig-line-ink', x - o, y, x - i, y), arrowTo('fig-load', x, y - m, x, y - m - 34), arrowTo('fig-load', x, y + m, x, y + m + 34)];
  out.push(area('fig-moment', [[x2, z], ...pt.slice(0, cut), [pt[cut - 1][0], z]]), ...(cut < pt.length ? [area('fig-shear', [[pt[cut][0], z], ...pt.slice(cut), [x1, z]])] : []), line('fig-dim', x1, z, x2, z), line('fig-guide', X(v.ri), z - (r.d + st) * s, X(r.ro), z - (r.d - st) * s));
  out.push(dimText(x1, 392, 'outside'), dimText(x2, 392, 'inside', 'end'), dimText((x1 + x2) / 2, 366, 'stress in the section', 'middle'), dimText(24, 28, `${v.P} kN, ${v.ri} mm inside, ${v.h} mm deep`), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `${n3(r.si)} MPa inside`, 'end'), handle('inner', x - i * c, y + i * c), handle('outer', x - o, y));
  return svgFigure({ height: 406, label: `Half ring with an inner radius of ${v.ri} mm and a depth of ${v.h} mm, pulled by ${v.P} kN. The stress is ${n3(r.si)} MPa inside and ${n3(r.so)} MPa outside.`, body: out.join('') });
}

// ---------- City train ----------
const TN = { x: 64, k: 1.56, y: 262, s: 1.9 };
export const trainTop = (py) => (TN.y - py) / TN.s;
export const trainEnd = (px, v) => { const T = (px - TN.x) / TN.k; const u = v.V / 3.6; const D = T >= u / v.a + u ? (T - u / (2 * v.a) - u / 2) * u : (T * T * v.a) / (2 * (v.a + 1)); return D / 1000; };
export function figLiveTrain(v, r) {
  const { x, k, y, s } = TN; const X = (t) => x + t * k; const Y = (u) => y - 3.6 * u * s; const top = y - v.V * s; const run = [[X(0), y], [X(r.t1), Y(r.u)], [X(r.t2), Y(r.u)], [X(r.run), y]]; const out = [];
  for (const q of [20, 40, 60, 80, 100]) out.push(line('fig-dim', x, y - q * s, 580, y - q * s), dimText(x - 8, y - q * s + 5, `${q}`, 'end'));
  out.push(area('fig-shear', run), path('fig-line-shear', run), line('fig-guide', x, top, X(r.run), top), line('fig-dim', x, y, 580, y), rect('fig-wall', X(r.run), y - 8, 30 * k, 8)); const step = r.T > 200 ? 100 : 50;
  for (let t = 0; X(t) < 570; t += step) out.push(line('fig-dim', X(t), y, X(t), y + 6), dimText(X(t), y + 26, `${t} s`, 'middle'));
  const w = 520 * (r.Vm / 100); out.push(line('fig-line-moment', x, y + 58, x + w, y + 58), dimText(x, y + 84, `mean speed with the stop ${n3(r.Vm)} km/h`), dimText(24, 28, `km/h, ${v.d.toFixed(1)} km`), tag('fig-shear-text', 578, 28, `${n3(r.run)} s`, 'end'), handle('top', X((r.t1 + r.t2) / 2), top), handle('end', X(r.run), y));
  return svgFigure({ height: y + 98, label: `Speed of a train over time between stations ${v.d} km apart. The ride takes ${n3(r.run)} s, and the mean speed with the stop is ${n3(r.Vm)} km/h.`, body: out.join('') });
}

// ---------- Two basins ----------
const BA = { x: 64, k: 42, y: 270, s: 1.05 };
export const basinTime = (px) => (px - BA.x) / BA.k;
export const basinFlow = (px) => (120 * BA.k) / Math.max(1, px - BA.x);
export function figLiveBasins(v, r) {
  const { x, k, y, s } = BA; const X = (t) => x + t * k; const Y = (m) => y - m * s; const q = v.Q / 120; const one = (t) => v.M * Math.exp(-q * t); const two = (t) => q * t * one(t); const out = [];
  for (const m of [50, 100, 150, 200]) out.push(line('fig-dim', x, Y(m), X(12), Y(m)), dimText(x - 8, Y(m) + 5, `${m}`, 'end'));
  out.push(line('fig-dim', x, y, X(12), y), path('fig-line-moment', many(120, (t) => [X(12 * t), Y(one(12 * t))])), path('fig-line-shear', many(120, (t) => [X(12 * t), Y(two(12 * t))])), line('fig-guide', X(v.t), 50, X(v.t), y), dot('fig-moment', X(v.t), Y(r.m1), 5), dot('fig-shear', X(v.t), Y(r.m2), 5));
  for (const t of [0, 2, 4, 6, 8, 10, 12]) out.push(dimText(X(t), y + 24, `${t}`, 'middle'));
  out.push(dimText(X(12), y + 46, 'hours', 'end'), line('fig-line-moment', 40, y + 66, 68, y + 66), tag('fig-moment-text', 78, y + 71, 'first basin', 'start'), line('fig-line-shear', 220, y + 66, 248, y + 66), tag('fig-shear-text', 258, y + 71, 'second basin', 'start'), dimText(24, 28, `salt in kg, ${v.Q} m³/h`), dimText(578, 28, `after ${v.t.toFixed(1)} h`, 'end'), handle('time', X(v.t), 50), handle('peak', X(120 / v.Q), Y(v.M / Math.E)));
  return svgFigure({ height: y + 88, label: `Salt in two basins over twelve hours with a flow of ${v.Q} cubic meters an hour. After ${v.t} hours the first holds ${n3(r.m1)} kg and the second ${n3(r.m2)} kg.`, body: out.join('') });
}

// ---------- Ball in a hole ----------
const PL = { x: 270, y: 344, k: 126 };
export const plugHole = (px) => ((px - PL.x) * 2000) / PL.k;
export const plugWater = (py) => (PL.y - py) / PL.k;
export function figLivePlug(v, r) {
  const { x, y, k } = PL; const q = 0.3 * k; const a = (v.d / 2000) * k; const cy = y - r.x * k; const top = y - v.H * k; const up = r.P <= 0; const F = Math.abs(r.F) / 1000; const L = 16 + Math.min(F * 14, 70);
  const out = [rect('fig-water', 90, top, 360, y - top), line('fig-line-ink', 90, top, 450, top), rect('fig-wall', 74, 48, 16, y - 48 + 14), rect('fig-wall', 450, 48, 16, y - 48 + 14), rect('fig-wall', 74, y, x - a - 74, 14), rect('fig-wall', x + a, y, 466 - x - a, 14), dot(up ? 'fig-moment' : 'fig-member', x, cy, q)];
  out.push(r.F >= 0 ? arrowTo('fig-arrow-v', x, cy - q - 4 - L, x, cy - q - 4) : arrowTo('fig-arrow-v', x, cy - q - 4, x, cy - q - 4 - L), dimText(x + q + 12, cy - 6, `${n3(F)} kN`), dimText(24, 28, `hole ${v.d} mm, water ${v.H.toFixed(2)} m`), tag(up ? 'fig-moment-text' : 'fig-shear-text', 578, 28, up ? 'the ball floats up' : `pull ${n3(r.P / 1000)} kN`, 'end'), dimText(x, y + 48, 'air', 'middle'), handle('water', 400, top), handle('hole', x + a, y + 7));
  return svgFigure({ height: y + 62, label: `Ball 600 mm wide in a hole of ${v.d} mm under ${v.H} m of water. ${up ? 'It floats up.' : `A pull of ${n3(r.P / 1000)} kN lifts it.`}`, body: out.join('') });
}

// ---------- Embankment on a clay seam ----------
const SE = { x: 150, y: 214, k: 11.4 };
export const seamToe = (px, v) => (px - SE.x) / (SE.k * v.H);
export const seamCrest = (py) => (SE.y - py) / SE.k;
export function figLiveSeam(v, r) {
  const { x, y, k } = SE; const t = y - v.H * k; const e = x + v.n * v.H * k; const face = v.n * Math.tan((32 * Math.PI) / 180) < 1; const bad = r.FS < 1 || face; const p = r.Pa * 0.3;
  const out = [area('fig-soil', [[24, t], [x, t], [x, y], [24, y]]), area(bad ? 'fig-moment' : 'fig-shear', [[x, t], [e, y], [x, y]]), line('fig-line-ink', 24, t, x, t), line('fig-line-ink', x, t, e, y), rect('fig-ink-fill', 24, y, 556, 6), rect('fig-wall', 24, y + 6, 556, 24), arrowTo('fig-load', x - 8 - Math.min(p, 90), y - (v.H * k) / 3, x - 2, y - (v.H * k) / 3)];
  out.push(line('fig-line-shear', x, y + 52, x + r.R * 0.7 * Math.min(1, 420 / (0.7 * Math.max(r.R, r.Pa))), y + 52), line('fig-line-moment', x, y + 78, x + r.Pa * 0.7 * Math.min(1, 420 / (0.7 * Math.max(r.R, r.Pa))), y + 78), dimText(x - 12, y + 57, 'hold', 'end'), dimText(x - 12, y + 83, 'push', 'end'));
  out.push(dimText(24, 28, `${v.H.toFixed(1)} m high, slope 1 to ${v.n.toFixed(1)}`), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `safety ${n3(r.FS)}`, 'end'), dimText(572, y + 23, 'firm ground', 'end'), handle('crest', x, t), handle('toe', e, y));
  return svgFigure({ height: y + 98, label: `Embankment ${v.H} m high with a slope of 1 to ${v.n} on a clay seam of ${v.c} kPa. The safety against sliding is ${n3(r.FS)}.`, body: out.join('') });
}
