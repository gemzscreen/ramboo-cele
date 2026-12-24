// Pole with a guy, pipe that gets hot, load that swings, value of a machine, siphon over a hill, water between ditches, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, line, rect, ground } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const many = (n, f) => [...Array(n + 1)].map((_, i) => f(i / n));

// ---------- Pole held by a guy ----------
const GU = { x: 200, y: 354, k: 32 };
export const guyAnchor = (px) => (px - GU.x) / GU.k;
export const guyTop = (py) => (GU.y - py) / GU.k;
export function figLiveGuy(v, r) {
  const { x, y, k } = GU; const top = y - v.h * k; const a = x + v.a * k; const bad = r.T > 20 || r.F < 1; const up = 14 + r.U * 1.4;
  const out = [ground(24, 580, y), rect('fig-wall', a - 22, y + 2, 44, 30), rect('fig-member', x - 4, top, 8, y - top), dot('fig-wall', x, y, 6), line(bad ? 'fig-line-moment' : 'fig-line-shear', x, top, a, y), arrowTo('fig-load', x - 6, top, x - 18 - v.H * 5, top), arrowTo('fig-arrow-v', a + 34, y - 4, a + 34, y - 4 - up)];
  out.push(dimText(x - 12, top + 26, `${v.H.toFixed(1)} kN`, 'end'), dimText(a + 44, y - up / 2, `${n3(r.U)} kN`), dimText(24, 28, `pole ${v.h.toFixed(1)} m, block ${v.a.toFixed(1)} m away`), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `guy ${n3(r.T)} kN`, 'end'), line('fig-dim', x, y + 50, a, y + 50), dimText((x + a) / 2, y + 74, `${v.a.toFixed(1)} m`, 'middle'), handle('top', x, top), handle('block', a, y));
  return svgFigure({ height: y + 90, label: `Pole of ${v.h.toFixed(1)} m with a pull of ${v.H} kN at the top. The guy goes to a block ${v.a.toFixed(1)} m away and carries ${n3(r.T)} kN.`, body: out.join('') });
}

// ---------- Pipe that gets hot ----------
const HE = { x: 64, k: 34, s: 6, y: 160, ty: 280, tk: 9 };
export const heatGap = (px, v) => (px - HE.x - v.L * HE.k) / HE.s;
export const heatRise = (px) => (px - HE.x) / HE.tk;
export function figLiveHeat(v, r) {
  const { x, k, s, y, ty, tk } = HE; const end = x + v.L * k + Math.min(r.d, v.g) * s; const wall = x + v.L * k + v.g * s; const bow = r.bows ? Math.min(62, 14 + 9 * (r.s0 / r.sb - 1)) : 0; const mid = many(40, (t) => [x + (end - x) * t, y - bow * Math.sin(Math.PI * t)]); const cls = r.bows || r.s > 50 ? 'fig-moment' : 'fig-member';
  const out = [rect('fig-wall', x - 26, y - 56, 26, 112), rect('fig-wall', wall, y - 56, 26, 112), line('fig-guide', x, y, wall, y), area(cls, [...mid.map(([a, b]) => [a, b - 9]), ...mid.reverse().map(([a, b]) => [a, b + 9])])];
  if (r.s0 > 0) out.push(arrowTo('fig-arrow-v', x - 4, y + 34, x + 44, y + 34), arrowTo('fig-arrow-v', wall + 4, y + 34, wall - 44, y + 34), dimText((x + wall) / 2, y + 40, `${n3(r.P)} kN`, 'middle'));
  out.push(dimText(24, 28, `${v.L.toFixed(1)} m of pipe, gap ${v.g.toFixed(1)} mm`), tag(r.bows ? 'fig-moment-text' : 'fig-shear-text', 578, 28, r.bows ? 'it bows' : r.s0 > 0 ? `${n3(r.s)} MPa` : 'free to grow', 'end'));
  out.push(rect('fig-hole', x, ty - 8, 50 * tk, 16), rect('fig-moment', x, ty - 8, v.T * tk, 16), dimText(x, ty + 40, '0°'), dimText(x + 50 * tk, ty + 40, '50°', 'end'), dimText(x + 25 * tk, ty + 40, `${v.T}° warmer`, 'middle'), handle('wall', wall, y - 40), handle('heat', x + v.T * tk, ty));
  return svgFigure({ height: ty + 56, label: `Steel pipe of ${v.L} m between two walls with a gap of ${v.g} mm, ${v.T} degrees warmer. The stress is ${n3(r.s)} MPa${r.bows ? ' and the pipe bows sideways' : ''}.`, body: out.join('') });
}

// ---------- Load that swings on a crane ----------
const SW = { x: 302, y: 58, k: 15 };
export const swingRope = (px, py) => Math.hypot(px - SW.x, py - SW.y) / SW.k;
export const swingAngle = (px, py) => (Math.atan2(Math.abs(px - SW.x), Math.max(1, py - SW.y)) * 180) / Math.PI;
export function figLiveSwing(v, r) {
  const { x, y, k } = SW; const q = (v.q * Math.PI) / 180; const P = (t) => [x + v.l * k * Math.sin(t), y + v.l * k * Math.cos(t)]; const [bx, by] = P(q); const [cx, cy] = P(-q); const b = 9 + v.m * 2; const far = r.F > 60; const base = 390;
  const out = [rect('fig-member', 24, y - 14, x - 14, 12), dot('fig-ink-fill', x, y, 4), ground(24, 580, base), path('fig-guide', many(30, (t) => P(q * (2 * t - 1)))), line('fig-guide', x, y, cx, cy), line('fig-guide', x, y, x, y + v.l * k), dot('fig-hole', cx, cy, b), line(far ? 'fig-line-moment' : 'fig-line-shear', x, y, bx, by), dot('fig-ink-fill', bx, by, b)];
  out.push(line('fig-dim', cx, base + 18, bx, base + 18), dimText(x, base + 42, `${n3(2 * r.x)} m`, 'middle'), dimText(24, 28, `${v.m.toFixed(1)} t on ${v.l.toFixed(1)} m, ${v.q}°`), tag(far ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `rope ${n3(r.F)} kN`, 'end'), handle('load', bx, by));
  return svgFigure({ height: base + 56, label: `Load of ${v.m} t on a rope of ${v.l} m that swings ${v.q} degrees to each side. The largest force in the rope is ${n3(r.F)} kN.`, body: out.join('') });
}

// ---------- Value of a machine ----------
const BO = { x: 60, k: 41, y: 300, s: 46 };
export const bookYear = (px) => (px - BO.x) / BO.k;
export const bookResale = (py) => (BO.y - py) / BO.s;
export function figLiveBook(v, r) {
  const { x, k, y, s } = BO; const X = (t) => x + t * k; const Y = (m) => y - m * s; const ys = [...Array(13)].map((_, t) => t); const curve = (key) => ys.map((t) => [X(t), Y(r.at(t)[key])]); const out = [];
  for (const m of [1, 2, 3, 4, 5]) out.push(line('fig-dim', x, Y(m), X(12), Y(m)), dimText(x - 10, Y(m) + 5, `${m}`, 'end'));
  out.push(line('fig-dim', x, y, X(12), y), path('fig-guide', curve('mk')), path('fig-line-ink', curve('sy')), path('fig-line-moment', curve('dd')), path('fig-line-shear', curve('sl')), line('fig-guide', X(v.t), 54, X(v.t), y));
  for (const [key, cls] of [['mk', 'fig-hole'], ['sy', 'fig-ink-fill'], ['dd', 'fig-moment'], ['sl', 'fig-shear']]) out.push(dot(cls, X(v.t), Y(r[key]), 5));
  for (const t of [0, 2, 4, 6, 8, 10, 12]) out.push(dimText(X(t), y + 24, `${t}`, 'middle'));
  out.push(dimText(X(12), y + 48, 'age in years', 'end'), dimText(24, 28, 'value, million pesos'), dimText(578, 28, `after ${v.t} ${v.t === 1 ? 'year' : 'years'}`, 'end'));
  const row = (a, b, cls, tx) => { out.push(line(cls, a, b - 5, a + 28, b - 5), tx === 'ink' ? '' : ''); }; const y1 = y + 76; const y2 = y + 102;
  row(40, y1, 'fig-line-shear'); row(40, y2, 'fig-line-moment'); row(300, y1, 'fig-line-ink'); row(300, y2, 'fig-guide');
  out.push(tag('fig-shear-text', 78, y1, 'straight line', 'start'), tag('fig-moment-text', 78, y2, 'double declining', 'start'), dimText(338, y1, 'sum of the digits'), dimText(338, y2, 'market price'), handle('year', X(v.t), 54), handle('resale', X(v.n), Y(v.S)));
  return svgFigure({ height: y2 + 16, label: `Value of a machine over twelve years. After ${v.t} years it is ${n3(r.sl)} million pesos by the straight line, ${n3(r.sy)} by the sum of the digits, ${n3(r.dd)} by the double declining balance and ${n3(r.mk)} on the market.`, body: out.join('') });
}

// ---------- Siphon over a hill ----------
const SP = { y: 200, k: 17, x: 275, out: 440, base: 372 };
export const siphonTop = (py) => (SP.y - py) / SP.k;
export const siphonOut = (py) => (py - SP.y) / SP.k;
export function figLiveSiphon(v, r) {
  const { y, k, x, out: ox, base } = SP; const S = y - v.z * k; const O = y + v.h * k; const dead = r.p > 8; const cls = dead ? 'fig-line-moment' : 'fig-line-shear';
  const out = [area('fig-soil', [[24, 286], [164, 286], [164, S + 8], [424, S + 8], [424, base], [24, base]]), ground(424, 580, base), rect('fig-water', 40, y, 112, 80), line('fig-line-ink', 40, y - 6, 40, 280), line('fig-line-ink', 40, 280, 152, 280), line('fig-line-ink', 152, 280, 152, y - 6), line('fig-guide', 152, y, 580, y), path(cls, [[112, 262], [112, S], [ox, S], [ox, O]])];
  if (!dead) out.push(arrowTo('fig-arrow-v', ox, O + 2, ox, O + 26));
  out.push(line('fig-dim', x, S + 10, x, y), dimText(x + 10, S + 30 < y ? (S + y) / 2 + 12 : y + 24, `${v.z.toFixed(1)} m up`), line('fig-dim', ox + 30, y, ox + 30, O), dimText(ox + 40, (y + O) / 2 + 6, `${v.h.toFixed(1)} m`), dimText(24, 28, `suction ${n3(r.p)} m`), tag(dead ? 'fig-moment-text' : 'fig-shear-text', 578, 28, dead ? 'the siphon breaks' : `${n3(r.Q)} L/s`, 'end'), handle('summit', x, S), handle('outlet', ox, O));
  return svgFigure({ height: base + 14, label: `Siphon with its summit ${v.z} m above the water in the tank and its outlet ${v.h} m below. The pressure at the summit is ${n3(r.p)} m of water below the air pressure${dead ? ', so the siphon breaks' : ` and the flow is ${n3(r.Q)} L/s`}.`, body: out.join('') });
}

// ---------- Water between ditches ----------
const DI = { x: 302, k: 4.6, y: 300, s: 50 };
export const ditchApart = (px) => (2 * (px - DI.x)) / DI.k;
export const ditchRain = (py) => (py - 74) / 3;
export function figLiveDitch(v, r) {
  const { x, k, y, s } = DI; const g = y - 3 * s; const wet = r.h >= 3; const half = (v.L * k) / 2; const Y = (h) => y - Math.min(h, 3) * s; const w = 7; const water = many(278, (t) => { const px = 24 + 556 * t; const m = (((px - x + half) / k) % v.L + v.L) % v.L; return [px, Y(r.at(m))]; });
  const out = [rect('fig-soil', 24, g, 556, 3 * s), area('fig-water', [...water, [580, y], [24, y]]), rect('fig-wall', 24, y, 556, 22), ground(24, 580, g)];
  for (let i = -30; i <= 30; i++) { const c = x + half + i * v.L * k; if (c < 24 + w || c > 580 - w) continue; out.push(rect('fig-hole', c - w, g - 4, 2 * w, 3 * s + 4), rect('fig-water', c - w, y - s, 2 * w, s), line('fig-line-ink', c - w, g, c - w, y), line('fig-line-ink', c + w, g, c + w, y)); }
  for (let i = 0; i < 12; i++) out.push(arrowTo('fig-load', 48 + i * 46, 62, 48 + i * 46, 74 + v.N * 3));
  out.push(line('fig-dim', x - half, y + 36, x + half, y + 36), dimText(x, y + 60, `${v.L} m`, 'middle'), dimText(24, 28, `${v.N.toFixed(1)} mm/day of rain`), tag(r.h > 2 ? 'fig-moment-text' : 'fig-shear-text', 578, 28, wet ? 'the field floods' : `${n3(3 - r.h)} m of dry soil`, 'end'), dimText(32, y + 17, 'clay'), handle('rain', 48 + 5 * 46, 74 + v.N * 3), handle('ditch', x + half, g + 4));
  return svgFigure({ height: y + 74, label: `Water table between ditches ${v.L} m apart with ${v.N} mm of rain a day. ${wet ? 'The water reaches the ground.' : `The highest water is ${n3(3 - r.h)} m below the ground.`}`, body: out.join('') });
}
