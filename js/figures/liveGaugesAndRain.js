// Strain gauge that turns, three-hinged frame, block and spring, sinking box, rain tank through the year and stress bulb, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, line, rect, ground } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';
import { stripPoint } from '../models/stripPoint.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const poly = (cls, list) => `<polyline class="${cls}" points="${pts(list)}"/>`;
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const minus = (s) => String(s).replace('-', '−');

// ---------- Strain gauge that turns ----------
const GA = { x: 150, y: 170, r: 104, cx: 430, k: 118 };
export const gaugeTurn = (px, py) => { const q = (Math.atan2(GA.y - py, px - GA.x) * 180) / Math.PI; return q < -90 ? q + 180 : q < 0 ? 0 : q; };
export function figLiveGauge(v, r) {
  const { x, y, r: R, cx, k } = GA; const q = (v.q * Math.PI) / 180; const [c, s] = [Math.cos(q), -Math.sin(q)]; const at = (a, b) => [x + c * a - s * b, y + s * a + c * b]; const o = (r.best * Math.PI) / 180;
  const out = [rect('fig-member', x - 124, y - 124, 248, 248), line('fig-guide', x - 112, y, x + 112, y), line('fig-guide', x, y - 112, x, y + 112), line('fig-line-moment', x - 112 * Math.cos(o), y + 112 * Math.sin(o), x + 112 * Math.cos(o), y - 112 * Math.sin(o)), area('fig-wall', [at(-60, -13), at(60, -13), at(60, 13), at(-60, 13)])];
  out.push(poly('fig-ink fig-open', steps(12, (t) => at(-50 + 100 * t, Math.round(t * 12) % 2 ? 9 : -9))), dimText(x + 116, y + 18, 'x', 'end'), dimText(x + 8, y - 110, 'y'), line('fig-ink', ...at(60, 0), ...at(R - 10, 0)));
  const e = k / Math.max(1, Math.abs(r.m) + r.R); const X = (z) => cx + z * e; const P = [X(r.read), y - r.half * e]; out.push(line('fig-ink', cx - k - 14, y, cx + k + 14, y), line('fig-thin', cx, y - k - 8, cx, y + k + 8), `<circle class="fig-line-ink" style="fill:none" cx="${X(r.m).toFixed(1)}" cy="${y}" r="${(r.R * e).toFixed(1)}"/>`, line('fig-line-shear', X(r.m), y, ...P), line('fig-guide', ...P, P[0], y), dot('fig-dot-moment', X(r.e1), y, 5), dot('fig-dot-shear', ...P, 6), dot('fig-ink-fill', X(r.m), y, 3));
  out.push(tag('fig-shear-text', x, y + 152, `gauge at ${v.q}° reads ${minus(n3(r.read))}`), dimText(cx, y + 152, 'circle of strain, 0 on the upright line', 'middle'), handle('turn', ...at(R, 0)));
  return svgFigure({ height: y + 168, label: `Strain gauge at ${v.q} degrees on a steel surface. It reads ${n3(r.read)} millionths. The largest strain is ${n3(r.e1)} millionths at ${n3(r.best)} degrees.`, body: out.join('') });
}

// ---------- Three-hinged frame ----------
const HI = { x: 140, g: 280, kx: 17, ky: 22 };
export const frameCorner = (px, py) => ({ L: (px - HI.x) / HI.kx, h: (HI.g - py) / HI.ky });
export function figLiveHinge(v, r) {
  const { x, g, kx, ky } = HI; const x2 = x + v.L * kx; const t = g - v.h * ky; const X = (s) => x + s * kx; const M = (s) => r.Va * s - (v.w * s * s) / 2 - r.Ma; const list = steps(60, (q) => [q * v.L, M(q * v.L)]); const big = Math.max(...list.map(([, z]) => Math.abs(z)), 1); const e = 44 / big;
  const out = [ground(x - 26, x + 26, g + 7), ground(x2 - 26, x2 + 26, g + 7), area('fig-moment', [[x, g], [x - r.Ma * e, t], [x, t]]), area('fig-moment', [[x2, g], [x2 + r.Mb * e, t], [x2, t]]), area('fig-moment', [[x, t], ...list.map(([s, z]) => [X(s), t + z * e]), [x2, t]])];
  out.push(poly('fig-line-ink fig-open', [[x, g], [x, t], [x2, t], [x2, g]]), ...steps(6, (q) => arrowTo('fig-arrow-m', x + q * (x2 - x), t - 84, x + q * (x2 - x), t - 58)), line('fig-ink', x, t - 84, x2, t - 84), dimText((x + x2) / 2, t - 94, `${v.w} kN/m`, 'middle')); for (const [a, b] of [[x, g], [x2, g], [(x + x2) / 2, t]]) out.push(dot('fig-hole', a, b, 6), `<circle class="fig-ink" style="fill:none" cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="6"/>`);
  if (v.P > 0) out.push(arrowTo('fig-arrow-m', x - 62 - v.P / 5, t - 14, x - 6, t - 14), tag('fig-moment-text', x - 12, t - 26, `${v.P} kN`, 'end'));
  const push = (a, H, dir) => { const len = clamp(Math.abs(H) / 3, 14, 56); const w = dir * Math.sign(H || 1); return Math.abs(H) < 0.05 ? '' : arrowTo('fig-arrow-v', a - w * (len + 10), g + 26, a - w * 10, g + 26); }; out.push(push(x, r.Ha, 1), push(x2, r.Hb, -1), tag('fig-shear-text', x, g + 52, `${n3(Math.abs(r.Ha))} kN`), tag('fig-shear-text', x2, g + 52, `${n3(Math.abs(r.Hb))} kN`));
  out.push(tag('fig-moment-text', x2 + Math.max(0, r.Mb * e) + 8, t + 24, `${n3(r.Mb)} kN·m`, 'start'), tag('fig-moment-text', x - Math.max(0, r.Ma * e) - 8, t + 24, `${n3(Math.abs(r.Ma))} kN·m`, 'end'), dimText((x + x2) / 2, g + 52, `${n3(v.L)} m`, 'middle'), handle('corner', x2, t));
  return svgFigure({ height: g + 66, label: `Three-hinged frame of ${n3(v.L)} m span and ${n3(v.h)} m height under ${v.w} kN/m and a side force of ${v.P} kN. The knees carry ${n3(r.Ma)} and ${n3(r.Mb)} kilonewton meters.`, body: out.join('') });
}

// ---------- Block onto a spring ----------
const SL = { x: 392, y: 300, k: 68, len: 4.4 };
const spot = (v, s, up = 0) => { const q = (v.a * Math.PI) / 180; const d = (SL.len - s) * SL.k; return [SL.x - d * Math.cos(q) + up * Math.sin(q), SL.y - d * Math.sin(q) - up * Math.cos(q)]; };
export const slidePlace = (px, v) => { const q = (v.a * Math.PI) / 180; return SL.len + 0.25 - (SL.x + 14 * Math.sin(q) - px) / (SL.k * Math.cos(q)); };
export function figLiveSlide(v, r) {
  const top = spot(v, -0.55); const P = (s, up) => spot(v, s, up); const tip = Math.max(3, r.s); const n = 9; const out = [area('fig-wall', [top, [SL.x, SL.y], [top[0], SL.y]])];
  out.push(line('fig-line-ink', ...P(4.4, 0), ...P(4.4, 40)), poly('fig-line-shear fig-open', steps(2 * n, (t) => P(tip + (4.4 - tip) * t, Math.round(t * 2 * n) % 2 ? 24 : 6))), line('fig-line-ink', ...P(tip, 2), ...P(tip, 30)), area('fig-member', [P(r.s, 0), P(r.s - 0.5, 0), P(r.s - 0.5, 28), P(r.s, 28)]), dimText(SL.x - 42, SL.y + 22, `${v.a}°`, 'end'));
  const x = 470; const b = SL.y; const all = Math.max(0.001, r.fall); const scale = 215 / (0.981 * 4.4 * Math.sin((v.a * Math.PI) / 180)); let y = b; out.push(line('fig-ink', x - 14, b, x + 60, b)); for (const [cls, z, text, tc] of [['fig-wall', r.heat, 'heat', ''], ['fig-shear', r.spring, 'spring', 'fig-shear-text'], ['fig-moment', r.move, 'motion', 'fig-moment-text']]) { const h = z * scale; if (h > 0.5) { out.push(rect(cls, x, y - h, 44, h)); if (h > 15) out.push(tag(tc, x + 52, y - h / 2 + 5, text, 'start')); } y -= h; }
  out.push(dimText(x + 22, b + 22, `${n3(1000 * all < 1.5 ? 0 : 1000 * all)} J`, 'middle'), tag('fig-moment-text', 60, SL.y + 22, `${n3(r.now)} m/s`, 'start'), handle('block', ...P(r.s - 0.25, 14)));
  return svgFigure({ height: SL.y + 36, label: `Block of 100 kg on an incline of ${v.a} degrees after ${n3(r.s)} m. Its speed is ${n3(r.now)} m/s and the spring pushes with ${n3(r.push)} kN.`, body: out.join('') });
}

// ---------- Sinking box ----------
const CA = { x: 250, bed: 322, k: 40, gx: 540, gk: 48 };
export const ballastLevel = (py) => (CA.bed - py) / CA.gk;
export function figLiveCaisson(v, r) {
  const { x, bed, k, gx, gk } = CA; const w = (v.B * k) / 2; const lv = bed - v.D * k; const b = lv + r.d * k; const t = b - 5 * k; const i = v.t * k; const f = b - 0.5 * k;
  const out = [rect('fig-water', 20, lv, 460, bed - lv), line('fig-line-shear', 20, lv, 480, lv), rect('fig-wall', 20, bed, 460, 26), rect('fig-member', x - w, t, 2 * w, 5 * k), rect('fig-hole', x - w + i, t - 1, 2 * (w - i), 4.5 * k + 1), rect('fig-water', x - w + i, f - v.y * k, 2 * (w - i), v.y * k)];
  if (v.y > 0) out.push(line('fig-line-shear', x - w + i, f - v.y * k, x + w - i, f - v.y * k)); out.push(line('fig-line-ink', 20, bed, 480, bed));
  const up = r.press > 0 ? 'stands on the bed' : r.GM < 0 ? 'would tip over' : 'floats'; out.push(tag(r.press === 0 && r.GM < 0 ? 'fig-shear-text' : 'fig-moment-text', x, bed + 48, `${up}, ${n3(r.d)} m deep in the water`), line('fig-line-ink', gx, bed, gx, bed - 4.4 * gk), ...[0, 1, 2, 3, 4].map((z) => line('fig-dim', gx, bed - z * gk, gx + 10, bed - z * gk) + dimText(gx + 16, bed - z * gk + 5, z)), dimText(gx, bed + 48, 'm inside', 'middle'), handle('fill', gx, bed - v.y * gk));
  return svgFigure({ height: bed + 62, label: `Open concrete box ${v.B} m wide in ${n3(v.D)} m of sea water with ${n3(v.y)} m of water inside. It sits ${n3(r.d)} m deep and ${up}.`, body: out.join('') });
}

// ---------- Rain tank through the year ----------
const RA = { x: 150, g: 290, w: 0.14, cx: 330, k: 0.5, m: 20 };
export const roofSize = (px) => (px - RA.x - 14) / RA.w;
export const tankSize = (py) => (RA.g - py) / RA.k;
export function figLiveRain(v, r, rain) {
  const { x, g, w, cx, k, m } = RA; const h = 14 + v.A * w; const e = 200; const Y = (z) => g - z * k; const right = cx + 12 * m; const out = [ground(10, 296, g), rect('fig-member', x - h + 8, e, 2 * h - 16, g - e), area('fig-wall', [[x - h, e], [x, e - 50], [x + h, e]])];
  const crowd = Math.round(v.n / 10); for (let i = 0; i < crowd; i++) { const c = 10; const X = x - 45 + (i % c) * 10; const y = g - 8 - Math.floor(i / c) * 26; out.push(dot('fig-ink-fill', X, y - 9, 3), line('fig-ink', X, y - 6, X, y + 4)); }
  out.push(area('fig-water', [[cx, g], ...r.level.map((z, i) => [cx + i * m, Y(z)]), [right, g]]), poly('fig-line-shear fig-open', r.level.map((z, i) => [cx + i * m, Y(z)])), poly('fig-line-ink fig-open', [[cx, Y(v.V)], [cx, g], [right, g], [right, Y(v.V)]]), line('fig-guide', cx, Y(v.V), right, Y(v.V)));
  rain.forEach((mm, i) => out.push(rect('fig-moment', cx + i * m + 3, 30, m - 6, mm / 9), dimText(cx + (i + 0.5) * m, g + 20, 'JFMAMJJASOND'[i], 'middle')));
  out.push(dimText(cx, 22, 'rain in each month'), tag('fig-shear-text', cx, g + 44, `tank of ${n3(v.V)} m³`, 'start'), tag('fig-moment-text', cx, g + 66, r.dry ? `${r.dry} days short` : 'enough all year', 'start'), dimText(x, g + 44, `roof ${n3(v.A)} m², ${v.n} people`, 'middle'), handle('roof', x + h, e), handle('top', right, Y(v.V)));
  return svgFigure({ height: g + 78, label: `Roof of ${v.A} square meters, tank of ${v.V} cubic meters and ${v.n} people who use ${v.q} liters a day. The tank falls short on ${r.dry} days of the year.`, body: out.join('') });
}

// ---------- Stress below a strip ----------
const BU = { x: 300, y: 70, k: 20, d: 13 };
export const bulbPoint = (px, py) => ({ x: (px - BU.x) / BU.k, z: (py - BU.y) / BU.k });
const contour = (v, part) => steps(48, (t) => { // the stress falls steadily along every ray from the middle of the strip
  if (t === 0 || t === 1) return [t ? -v.B / 2 : v.B / 2, 0]; const a = Math.PI * t; let lo = 0; let hi = 14 * v.B; for (let i = 0; i < 24; i++) { const c = (lo + hi) / 2; if (stripPoint({ q: 1, B: v.B, x: c * Math.cos(a), z: c * Math.sin(a) }).s > part) lo = c; else hi = c; } return [lo * Math.cos(a), lo * Math.sin(a)]; });
export function figLiveBulb(v, r) {
  const { x, y, k, d } = BU; const X = (z) => x + z * k; const Y = (z) => y + z * k; const h = (v.B * k) / 2; const out = [rect('fig-wall', 30, y, 540, d * k), line('fig-line-ink', 30, y, 570, y)];
  for (const [i, part] of [0.2, 0.4, 0.6, 0.8].entries()) { const c = contour(v, part); const deep = Math.max(...c.map(([, z]) => z)); out.push(`<g opacity="${0.3 + 0.2 * i}">${area('fig-moment', c.map(([a, z]) => [X(a), Y(z)]))}</g>`); if (part === 0.2 || (part === 0.4 && v.B >= 1.5)) out.push(dimText(x, Y(deep) - 4, `${part * 100}%`, 'middle')); }
  const p = clamp(v.q / 6, 14, 48); out.push(...steps(Math.max(2, Math.round(v.B * 1.5)), (t) => arrowTo('fig-arrow-m', x - h + 2 * h * t, y - 4 - p, x - h + 2 * h * t, y - 2)), line('fig-ink', x - h, y - 4 - p, x + h, y - 4 - p), tag('', x + h + 14, y - 14, `${v.q} kPa on ${n3(v.B)} m`, 'start'));
  const [a, b] = [X(v.x), Y(v.z)]; out.push(line('fig-thin', a, b, x - h, y), line('fig-thin', a, b, x + h, y), handle('point', a, b), tag('fig-moment-text', 40, y + d * k + 24, `at the point: ${n3(r.s)} kPa, ${n3(r.share)}% of the pressure`, 'start'));
  return svgFigure({ height: y + d * k + 38, label: `Soil below a strip ${n3(v.B)} m wide that presses with ${v.q} kPa. At a point ${n3(v.z)} m deep and ${n3(Math.abs(v.x))} m from the center line the added stress is ${n3(r.s)} kPa.`, body: out.join('') });
}
