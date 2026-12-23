// Beam that bends, frame pushed sideways, pumped well, diving bell, two carts that meet and a sample with defects, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, inkText, line, rect, ground } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const poly = (cls, list) => `<polyline class="${cls}" points="${pts(list)}"/>`;
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;

// ---------- Beam that bends ----------
const BB = { x: 50, w: 540, y: 110, k: 2.6 };
export const loadAlong = (px, v) => ((px - BB.x) / BB.w) * v.L;
export function figLiveBend(v, r) {
  const { x, w, y, k } = BB; const X = (s) => x + (s / v.L) * w; const Y = (d) => y + Math.min(190, d * k); const bad = r.max > r.limit; const yl = Y(r.limit); const lx = X(v.a); const low = Y(r.max);
  const out = [line('fig-guide', x, y, x + w, y), line('fig-guide', x, yl, x + w, yl), dimText(x + w, yl + 20, `limit L/360 = ${n3(r.limit)} mm`, 'end'), poly(bad ? 'fig-line-moment' : 'fig-line-shear', steps(80, (q) => [X(q * v.L), Y(r.y(q * v.L))])),
    area('fig-member', [[x, y + 4], [x - 12, y + 24], [x + 12, y + 24]]), area('fig-member', [[x + w, y + 4], [x + w - 12, y + 24], [x + w + 12, y + 24]]), arrowTo('fig-arrow-m', lx, 44, lx, Y(r.under) - 5), tag('fig-moment-text', clamp(lx, 70, 570), 24, `${v.P} kN`),
    dot(bad ? 'fig-dot-moment' : 'fig-ink-fill', X(r.at), low, 6), tag(bad ? 'fig-moment-text' : 'fig-shear-text', clamp(X(r.at), 90, 550), 336, `${n3(r.max)} mm at ${n3(r.at)} m`), line('fig-guide', X(r.at), low, X(r.at), 318), dimText(x, 366, 'the bending is drawn much larger than it is'), handle('load', lx, 44)];
  return svgFigure({ height: 380, label: `Beam ${v.L} m long with ${v.P} kN at ${n3(v.a)} m. It bends down ${n3(r.max)} mm at most, ${n3(r.at)} m from the left support. The limit is ${n3(r.limit)} mm.`, body: out.join('') });
}

// ---------- Frame pushed sideways ----------
const FR = { x: 150, y: 372, k: 48 };
export const beamLevel = (py) => (FR.y - py) / FR.k;
export const spanAt = (px) => (px - FR.x) / FR.k;
export function figLiveFrame(v, r) {
  const { x, y, k } = FR; const t = y - v.h * k; const xr = x + v.L * k; const big = Math.max(r.foot, r.head); const m = 46 / big; const lean = clamp(r.sway, 3, 46); const out = [ground(x - 40, x + 40, y), ground(xr - 40, xr + 40, y)];
  for (const c of [x, xr]) out.push(area('fig-moment', [[c, y], [c - r.foot * m, y], [c, y - r.bend * k]]), area('fig-moment', [[c, t], [c + r.head * m, t], [c, y - r.bend * k]]));
  out.push(area('fig-moment', [[x, t], [x, t + r.head * m], [(x + xr) / 2, t]]), area('fig-moment', [[xr, t], [xr, t - r.head * m], [(x + xr) / 2, t]]));
  const at = (s) => (r.foot * s * s) / 2 - (r.V * s ** 3) / 6; // the bent column, before its scale
  const col = (c) => steps(20, (q) => [c + (lean * at(q * v.h)) / at(v.h), y - q * v.h * k]);
  out.push(poly('fig-guide fig-open', col(x)), poly('fig-guide fig-open', col(xr)), line('fig-guide', x + lean, t, xr + lean, t), line('fig-line-ink', x, y, x, t), line('fig-line-ink', xr, y, xr, t), line('fig-line-ink', x, t, xr, t), arrowTo('fig-arrow-v', x - 78, t, x - 8, t), tag('fig-shear-text', x - 80, t - 14, `${v.P} kN`), dot('fig-ink-fill', x, y - r.bend * k, 5), dot('fig-ink-fill', xr, y - r.bend * k, 5),
    tag('fig-moment-text', x - 58, y - 16, n3(r.foot), 'end'), tag('fig-moment-text', x + 58, t + 40, n3(r.head), 'start'), dimText((x + xr) / 2, y + 34, 'red: moments in kN·m, on the side that is pulled', 'middle'), handle('level', x + Math.min(130, (v.L * k) / 2), t), handle('span', xr, y - 40));
  return svgFigure({ height: y + 48, label: `Frame ${v.h} m high and ${v.L} m wide pushed by ${v.P} kN. Moment ${n3(r.foot)} kN·m at each foot and ${n3(r.head)} kN·m at each top corner. It leans ${n3(r.sway)} mm.`, body: out.join('') });
}

// ---------- Pumped well ----------
const WL = { x: 320, y: 368, k: 10, w: 280 };
export const wellLevel = (py) => (WL.y - py) / WL.k;
export function figLiveWell(v, r) {
  const { x, y, k, w } = WL; const Y = (z) => y - z * k; const top = Y(v.H + 3); const far = 150; const side = (s) => steps(60, (q) => { const d = 0.15 + (far - 0.15) * q * q; return [x + s * (9 + (w - 9) * (d / far)), Y(r.h(d))]; }); const L = side(-1).reverse(); const R = side(1); const hx = (d) => x + 9 + (w - 9) * (d / far);
  const out = [rect('fig-soil', x - w, top, 2 * w, y - top), area('fig-water', [...L, [x - 9, y], [x - w, y]]), area('fig-water', [...R, [x + w, y], [x + 9, y]]), ground(x - w, x - 9, top), ground(x + 9, x + w, top), rect('fig-hole', x - 9, top - 22, 18, y - top + 22), rect('fig-water', x - 9, Y(v.hw), 18, v.hw * k), line('fig-line-ink', x - w, y, x + w, y), line('fig-guide', x - w, Y(v.H), x + w, Y(v.H)), poly('fig-line-shear', L), poly('fig-line-shear', R)];
  for (const d of [50, 100, 150]) out.push(line('fig-ink', hx(d), y, hx(d), y + 7), dimText(hx(d) - (d === 150 ? 12 : 0), y + 26, `${d} m`, 'middle'));
  if (r.Q > 0.01) out.push(arrowTo('fig-arrow-v', x - 170, y - 24, x - 110, y - 24), arrowTo('fig-arrow-v', x + 170, y - 24, x + 110, y - 24));
  out.push(tag('fig-shear-text', x, top - 34, `${n3(r.Q)} L/s`), dimText(x - w + 6, Y(v.H) - 6, 'level before pumping'), handle('level', x, Y(v.hw)));
  return svgFigure({ height: y + 40, label: `Well in an aquifer with ${v.H} m of water, pumped down to ${v.hw} m. It gives ${n3(r.Q)} L/s.`, body: out.join('') });
}

// ---------- Diving bell ----------
const BL = { y: 100, k: 9.4, x: 250, w: 130, tall: 84 };
export const rimDepth = (py) => (py - BL.y) / BL.k;
export function figLiveBell(v, r) {
  const { y, k, x, w, tall } = BL; const rim = y + v.d * k; const t = rim - tall; const lv = rim - (r.x / 3) * tall; const bottom = y + 40 * k + 14; const out = [rect('fig-water', 20, y, 600, bottom - y), line('fig-line-shear', 20, y, 620, y)];
  for (const d of [0, 10, 20, 30, 40]) out.push(line('fig-guide', 60, y + d * k, 620, y + d * k), dimText(54, y + d * k + 5, `${d}`, 'end'));
  if (t < y) out.push(rect('fig-hole', x, t, w, Math.max(0, Math.min(y, rim) - t)));
  out.push(rect('fig-hole', x, t, w, lv - t), line('fig-line-ink', x, rim, x, t), line('fig-line-ink', x, t, x + w, t), line('fig-line-ink', x + w, t, x + w, rim), line('fig-line-shear', x, lv, x + w, lv));
  const N = 24; for (let i = 0; i < N; i++) { const s = (i % 6) / 6 + 0.08; const q = Math.floor(i / 6) / 4 + 0.12; out.push(dot('fig-dot-moment', x + s * w, t + q * (lv - t), 2.5)); }
  if (r.over > 0) out.push(...[0, 1, 2].map((i) => dot('fig-hole', x + w + 14 + 6 * i, rim - 14 - 26 * i, 5)));
  out.push(tag('fig-moment-text', x + w + 40, clamp(t + 34, 60, bottom - 40), `${n3(r.p)} kPa`, 'start'), tag('fig-shear-text', x - 16, clamp(rim - 6, 60, bottom - 6), `water ${n3(r.x)} m up`, 'end'), handle('bell', x + w / 2, rim));
  return svgFigure({ height: Math.round(bottom + 8), label: `Bell with its rim ${v.d} m deep in the sea. The water stands ${n3(r.x)} m up inside and the air is at ${n3(r.p)} kPa.`, body: out.join('') });
}

// ---------- Two carts ----------
const CT = { k: 17, x1: 190, x2: 450, y1: 120, y2: 276 };
export const speedOf = (px, from) => (px - from) / CT.k;
export const CART = CT;
const minus = (u) => `${String(u).replace('-', '−')} m/s`;
export function figLiveCarts(v, r) {
  const { k, x1, x2, y1, y2 } = CT; const out = [];
  const cart = (cx, y, m) => { const s = 30 + 5 * m; return rect('fig-member', cx - s / 2, y - 14 - s * 0.6, s, s * 0.6, 4) + dot('fig-wall', cx - s / 4, y - 7, 7) + dot('fig-wall', cx + s / 4, y - 7, 7) + inkText(cx, y - 14 - s * 0.3 + 6, `${m}`, 'middle'); };
  const speed = (cx, y, u, cls) => (Math.abs(u) > 0.02 ? arrowTo(cls, cx, y, cx + u * k, y) : '');
  for (const [y, a, b, name] of [[y1, v.v1, v.v2, 'before'], [y2, r.u1, r.u2, r.meet ? 'after' : 'no contact']]) out.push(ground(30, 610, y), inkText(30, y - 92, name), cart(x1, y, v.m1), cart(x2, y, v.m2));
  out.push(speed(x1, y1 + 26, v.v1, 'fig-arrow-v'), speed(x2, y1 + 26, v.v2, 'fig-arrow-v'), speed(x1, y2 + 26, r.u1, 'fig-arrow-m'), speed(x2, y2 + 26, r.u2, 'fig-arrow-m'), tag('fig-moment-text', x1, y2 + 54, minus(n3(r.u1))), tag('fig-moment-text', x2, y2 + 54, minus(n3(r.u2))), tag('fig-shear-text', x1, y1 + 54, `${v.v1} m/s`), tag('fig-shear-text', x2, y1 + 54, minus(v.v2)));
  const full = 420 / Math.max(r.before, 0.001); const by = y2 + 82; const keep = r.after * full;
  out.push(rect('fig-shear', 130, by, keep, 20), rect('fig-moment', 130 + keep, by, Math.max(0, 420 - keep), 20), inkText(120, by + 16, 'energy', 'end'), dimText(130, by + 42, `kept ${n3(r.after)} J`), dimText(550, by + 42, `lost ${n3(r.lost)} J`, 'end'), handle('first', x1 + v.v1 * k, y1 + 26), handle('second', x2 + v.v2 * k, y1 + 26));
  return svgFigure({ height: by + 56, label: `Carts of ${v.m1} and ${v.m2} kg at ${v.v1} and ${v.v2} m/s. ${r.meet ? `After they touch: ${n3(r.u1)} and ${n3(r.u2)} m/s.` : 'They never touch.'}`, body: out.join('') });
}

// ---------- Defects in a sample ----------
const SM = { x: 50, y: 280, w: 550, h: 230 };
export const countAt = (px, v) => Math.round((px - SM.x) / (SM.w / (v.n + 1)) - 0.5);
export function figLiveSample(v, r) {
  const { x, y, w, h } = SM; const b = w / (v.n + 1); const most = Math.max(...Array.from({ length: v.n + 1 }, (_, i) => r.pmf(i))); const mean = x + (r.mean + 0.5) * b; const every = v.n > 20 ? 5 : v.n > 10 ? 2 : 1; const out = [line('fig-ink', x, y, x + w, y)];
  for (let i = 0; i <= v.n; i++) { const t = (r.pmf(i) / most) * h; out.push(rect(i <= v.k ? 'fig-shear' : 'fig-moment', (x + i * b + 1).toFixed(1), (y - t).toFixed(1), Math.max(1, b - 2).toFixed(1), t.toFixed(1))); if (i % every === 0) out.push(dimText((x + (i + 0.5) * b).toFixed(1), y + 50, `${i}`, 'middle')); }
  const cut = x + (v.k + 1) * b; const right = mean > 400;
  out.push(line('fig-guide', mean, 30, mean, y), tag('', clamp(mean, 70, 570), 22, `mean ${n3(r.mean)}`), line('fig-ink', cut, 44, cut, y), tag('fig-shear-text', right ? 60 : 590, 60, `accept: ${n3(100 * r.atMost)}%`, right ? 'start' : 'end'), tag('fig-moment-text', right ? 60 : 590, 84, `reject: ${n3(100 * (1 - r.atMost))}%`, right ? 'start' : 'end'), dimText(x + w / 2, y + 76, 'defects in the sample', 'middle'), handle('limit', x + (v.k + 0.5) * b, y + 14));
  return svgFigure({ height: y + 90, label: `Chance of each number of defects in a sample of ${v.n} when ${v.p}% of the lot is defective. The lot passes with ${v.k} or fewer: ${n3(100 * r.atMost)}%.`, body: out.join('') });
}
