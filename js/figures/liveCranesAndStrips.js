// Tower crane, step ladder, wall held by strips, narrow stretch of a stream, survey drone, building on a lot, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, line, rect, ground, loadArrow } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const many = (n, f) => [...Array(n + 1)].map((_, i) => f(i / n));

// ---------- Tower crane ----------
const TW = { x: 170, k: 7.6, y: 262, arm: 86, gy: 440, ky: 1.15 };
export const towerReach = (px) => (px - TW.x) / TW.k;
export const towerLoad = (py) => (TW.gy - py) / TW.ky;
export function figLiveTower(v, r) {
  const { x, k, y, arm, gy, ky } = TW; const X = (m) => x + m * k; const Y = (p) => gy - p * ky; const q = Math.min(8 + v.P * 0.22, 30); const back = r.Fb < 1; const tips = r.F < 1; const out = [ground(24, 580, y)];
  out.push(rect(tips || back ? 'fig-moment' : 'fig-wall', X(-2.5), y - 14, 5 * k, 14), rect('fig-member', x - 5, arm, 10, y - 14 - arm), rect('fig-member', X(-15), arm - 8, 67 * k, 8), line('fig-line-ink', x, arm - 34, x, arm), line('fig-line-ink', x, arm - 34, X(-14), arm - 8), line('fig-line-ink', x, arm - 34, X(34), arm - 8), rect('fig-ink-fill', X(-13) - 11, arm, 22, 10 + v.C * 0.09));
  out.push(line('fig-line-ink', X(v.r), arm, X(v.r), 190), rect('fig-shear', X(v.r) - q / 2, 190, q, q), dimText(X(-13), arm + 62, `${v.C} kN`, 'middle'), dimText(24, 28, `${v.P} kN at ${v.r} m`), tag(tips ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `tips at ${n3(r.Pt)} kN`, 'end'), handle('trolley', X(v.r), arm - 4));
  const curve = (f) => many(90, (t) => { const m = 5 + 45 * t; return [X(m), Y(r.at(m) / f)]; }).filter((o) => o[1] >= Y(110) && o[1] <= gy);
  out.push(line('fig-dim', X(0), gy, X(50), gy), line('fig-dim', X(0), gy, X(0), Y(108)), path('fig-line-moment', curve(1)), path('fig-guide', curve(1.5)));
  for (const m of [10, 20, 30, 40, 50]) out.push(line('fig-dim', X(m), gy, X(m), gy + 6), dimText(X(m), gy + 24, `${m}`, 'middle')); for (const p of [50, 100]) out.push(line('fig-dim', X(0) - 6, Y(p), X(0), Y(p)), dimText(X(0) - 10, Y(p) + 5, `${p}`, 'end'));
  out.push(dimText(24, Y(100) - 20, 'load, kN'), dimText(X(50), gy + 46, 'reach, m', 'end'), handle('chart', X(v.r), Y(v.P)));
  return svgFigure({ height: gy + 60, label: `Tower crane with ${v.P} kN at a reach of ${v.r} m and a counterweight of ${v.C} kN. At this reach ${n3(r.Pt)} kN would tip it.`, body: out.join('') });
}

// ---------- Step ladder ----------
const ST = { x: 150, y: 282, k: 78, l: 2.5, gx: 370, gy: 282, kx: 230, ky: 66 };
export const stepsFoot = (px) => (px - ST.x) / ST.k;
export const stepsAlong = (py, v) => (ST.y - py) / (ST.k * Math.sqrt(ST.l ** 2 - v.a ** 2));
export function figLiveSteps(v, r) {
  const { x, y, k, gx, gy, kx, ky } = ST; const top = y - r.h * k; const f = x + v.a * k; const b = x - v.a * k; const at = (foot, s) => [foot + (x - foot) * s, y + (top - y) * s]; const bad = r.T > 1; const [px, py] = at(f, v.s);
  const out = [ground(24, 300, y), line('fig-line-ink', b, y, x, top), line('fig-line-ink', f, y, x, top)]; for (let s = 0.125; s < 0.99; s += 0.125) { const o = at(f, s); out.push(line('fig-ink-line', o[0] - 7, o[1], o[0] + 7, o[1])); }
  out.push(line(bad ? 'fig-line-moment' : 'fig-line-shear', ...at(b, v.k), ...at(f, v.k)), dot('fig-ink-fill', x, top, 5), loadArrow(px, py - 46, px, py - 10), arrowTo('fig-arrow-v', b, y + 16 + r.RB * 34, b, y + 6), arrowTo('fig-arrow-v', f, y + 16 + r.RA * 34, f, y + 6), dimText(24, 28, `person ${v.W.toFixed(2)} kN`));
  const X = (q) => gx + ((q - 0.1) / 0.8) * kx * 0.9; const Y = (t) => gy - t * ky; const T = (q) => (r.RB * v.a) / (r.h * (1 - q));
  out.push(line('fig-dim', gx, gy, gx + 0.9 * kx, gy), line('fig-dim', gx, gy, gx, Y(3.1)), path('fig-line-moment', many(60, (t) => [X(0.1 + 0.8 * t), Y(T(0.1 + 0.8 * t))]).filter((o) => o[1] >= Y(3.1))), line('fig-guide', gx, Y(1), gx + 0.9 * kx, Y(1)));
  for (const q of [0.1, 0.5, 0.9]) out.push(line('fig-dim', X(q), gy, X(q), gy + 6), dimText(X(q), gy + 24, `${q}`, 'middle')); for (const t of [1, 2, 3]) out.push(line('fig-dim', gx - 6, Y(t), gx, Y(t)), dimText(gx - 10, Y(t) + 5, `${t}`, 'end'));
  out.push(dimText(578, gy + 46, 'place of the chain', 'end'), dimText(gx + 8, 78, 'kN'), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `chain pulls ${n3(r.T)} kN`, 'end'), dot('fig-dot-moment', X(v.k), Y(Math.min(r.T, 3.1)), 6), handle('person', px, py), handle('foot', f, y));
  return svgFigure({ height: y + 74, label: `Step ladder ${n3(r.h)} m high with a person of ${v.W.toFixed(2)} kN on it. The chain between the legs pulls with ${n3(r.T)} kN.`, body: out.join('') });
}

// ---------- Wall held by strips ----------
const SF = { x: 60, y: 304, k: 30 };
export const stripsLength = (px) => (px - SF.x) / SF.k;
export const stripsHeight = (py) => (SF.y - py) / SF.k;
export function figLiveStrips(v, r) {
  const { x, y, k } = SF; const top = y - v.H * k; const e = x + v.L * k; const out = [rect('fig-soil', x, top, 520, v.H * k), area('fig-shear', [[x, y], [x, top], [x + v.H * r.k * k, top]])];
  for (const o of r.rows) { const yy = top + o.z * k; const bad = o.Fp < 1.5 || o.Fb < 1.5; out.push(line(bad ? 'fig-line-moment' : 'fig-line-ink', x, yy, e, yy), rect(bad ? 'fig-moment' : 'fig-shear', 400, yy - 4, o.T * 4.6, 8)); }
  out.push(line('fig-guide', x, y, x + v.H * r.k * k, top), rect('fig-wall', x - 10, top, 10, v.H * k), ground(24, 580, y), line('fig-dim', 400, top, 400, y), dimText(24, 28, `${v.H.toFixed(1)} m high, strips ${v.L.toFixed(1)} m`), tag(r.Fp < 1.5 ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `least safety ${n3(Math.min(r.Fp, r.Fb))}`, 'end'), dimText(400, y + 32, 'pull in each strip'), handle('end', e, y - 34), handle('top', x - 5, top));
  return svgFigure({ height: y + 46, label: `Wall ${v.H.toFixed(1)} m high held by ${r.n} rows of steel strips ${v.L.toFixed(1)} m long. The least safety against pulling out is ${n3(r.Fp)}.`, body: out.join('') });
}

// ---------- Narrow stretch of a stream ----------
const NA = { y: 108, k: 12, x1: 210, x2: 270, x3: 370, x4: 430, gy: 336, ky: 25 };
export const narrowsWidth = (py) => (2 * (py - NA.y)) / NA.k;
export function figLiveNarrows(v, r) {
  const { y, k, x1, x2, x3, x4, gy, ky } = NA; const w = (v.b * k) / 2; const B = 48; const Y = (d) => gy - d * ky; const flood = r.y1 > 3; const side = (s) => [[24, y + s * B], [x1, y + s * B], [x2, y + s * w], [x3, y + s * w], [x4, y + s * B], [580, y + s * B]];
  const out = [rect('fig-soil', 24, y - B - 14, 556, 2 * B + 28), area('fig-water', [...side(-1), ...side(1).reverse()]), path('fig-line-ink', side(-1)), path('fig-line-ink', side(1))];
  for (const [a, V] of [[60, r.V1], [290, r.V2], [470, r.V1 * r.y1 / 2]]) out.push(arrowTo('fig-arrow-v', a, y, a + 14 + V * 11, y));
  const surf = [[24, Y(r.y1)], [x1, Y(r.y1)], [x2, Y(r.y2)], [x3, Y(r.y2)], ...(r.choked ? [[x3 + 24, Y(r.y2 * 0.62)], [x4 - 8, Y(r.y2 * 0.62)], [x4 + 14, Y(2)]] : [[x4, Y(2)]]), [580, Y(2)]];
  out.push(area('fig-water', [...surf, [580, gy], [24, gy]]), path('fig-line-shear', surf), line('fig-guide', 24, Y(2), 580, Y(2)), line(flood ? 'fig-line-moment' : 'fig-line-ink', 24, Y(3), x1, Y(3)), ground(24, 580, gy));
  out.push(dimText(24, 28, `opening ${v.b.toFixed(1)} m, ${v.Q} m³/s`), tag(r.choked ? 'fig-moment-text' : 'fig-shear-text', 578, 28, r.choked ? `rises ${n3(r.rise)} m` : 'no rise', 'end'), dimText(30, gy - 12, `${n3(r.y1)} m`), dimText((x2 + x3) / 2, gy - 12, `${n3(r.y2)} m`, 'middle'), dimText(574, gy - 12, '2 m', 'end'), dimText(24, gy + 32, 'side view, bank 3 m high'), handle('gap', (x2 + x3) / 2, y + w));
  return svgFigure({ height: gy + 46, label: `Stream of ${v.Q} m³/s, 8 m wide, that passes a bridge opening of ${v.b.toFixed(1)} m. The depth is ${n3(r.y1)} m before the bridge and ${n3(r.y2)} m in the opening.`, body: out.join('') });
}

// ---------- Survey drone ----------
const DR = { x: 180, y: 290, k: 1.72 };
export const droneHeight = (py) => (DR.y - py) / DR.k;
export const droneOverlap = (px, v) => 100 * (1 - (px - DR.x) / DR.k / (1.5 * v.H));
export function figLiveDrone(v, r) {
  const { x, y, k } = DR; const top = y - v.H * k; const h = (r.G * k) / 2; const x2 = x + r.B * k; const body = (a) => line('fig-line-ink', a - 16, top, a + 16, top) + rect('fig-ink-fill', a - 6, top - 4, 12, 9);
  const out = [area('fig-shear', [[x, top], [x - h, y], [x + h, y]]), area('fig-moment', [[x2, top], [x2 - h, y], [x2 + h, y]]), ground(20, 580, y), body(x), body(x2), line('fig-line-shear', x - h, y + 14, x + h, y + 14), line('fig-line-moment', x2 - h, y + 22, x2 + h, y + 22)];
  out.push(dimText(24, 28, `${v.H} m high, ${v.V} m/s`), tag('fig-moment-text', 578, 28, `a photo every ${n3(r.t)} s`, 'end'), dimText((x2 - h + x + h) / 2, y + 46, `both photos: ${v.p}%`, 'middle'), handle('first', x, top), handle('next', x2, top));
  return svgFigure({ height: y + 60, label: `Survey drone at ${v.H} m. Each photo shows ${n3(r.G)} m of ground and overlaps the one before by ${v.p}%, with ${n3(r.t)} s between them.`, body: out.join('') });
}

// ---------- Building on a lot ----------
const PL = { x: 150, y: 184, k: 6, gx: 360, gy: 296, kx: 9.8, ky: 0.38 };
export const plotWidth = (px) => (2 * (px - PL.x)) / PL.k;
export function figLivePlot(v, r) {
  const { x, y, k, gx, gy, kx, ky } = PL; const [w, d, W, D] = [v.w * k, r.d * k, (v.w + 2 * v.a) * k, (r.d + 2 * v.b) * k]; const X = (m) => gx + (m - 8) * kx; const Y = (s) => gy - (s - 200) * ky;
  const out = [rect('fig-soil', x - W / 2, y - D / 2, W, D), rect('fig-wall', x - w / 2, y - d / 2, w, d), dimText(x, y + D / 2 + 22, 'building 240 m²', 'middle'), dimText(24, 28, `${v.w.toFixed(1)} m wide, ${n3(r.d)} m deep`)];
  out.push(line('fig-dim', gx, gy, X(30), gy), line('fig-dim', gx, gy, gx, Y(780)), path('fig-line-moment', many(60, (t) => [X(8 + 22 * t), Y(r.at(8 + 22 * t))]))); for (const m of [10, 20, 30]) out.push(line('fig-dim', X(m), gy, X(m), gy + 6), dimText(X(m), gy + 24, `${m}`, 'middle')); for (const s of [400, 600]) out.push(line('fig-dim', gx - 6, Y(s), gx, Y(s)), dimText(gx - 10, Y(s) + 5, `${s}`, 'end'));
  if (r.best.w >= 8 && r.best.w <= 30) out.push(line('fig-guide', X(r.best.w), gy, X(r.best.w), Y(r.best.S)));
  out.push(dimText(578, gy + 46, 'width of the building, m', 'end'), dimText(gx + 8, 78, 'lot, m²'), tag('fig-moment-text', 578, 28, `lot ${n3(r.S)} m²`, 'end'), dot('fig-dot-moment', X(v.w), Y(r.S), 6), handle('side', x + w / 2, y));
  return svgFigure({ height: gy + 62, label: `Building of 240 m², ${v.w.toFixed(1)} m wide, on a lot of ${n3(r.S)} m². The smallest lot is ${n3(r.best.S)} m² with a width of ${n3(r.best.w)} m.`, body: out.join('') });
}
