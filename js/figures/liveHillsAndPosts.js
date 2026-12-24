// Car over a hill, two pipes in a bin, shaft held at both ends, post in a river, sector gate and prop over a fence, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, line, rect, ground } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const rad = (d) => (d * Math.PI) / 180;
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;

// ---------- Car over a hill ----------
const HL = { r: 250, x: 170, y: 150 };
const roadAt = (s) => { const { r, x, y } = HL; const c = x + r; if (s <= 30) return [x + r * Math.sin(rad(s)), y + r - r * Math.cos(rad(s))]; const f = rad(60 - s); const edge = y + r - r * Math.cos(Math.PI / 6); return [c - r * Math.sin(f), edge - r * Math.cos(Math.PI / 6) + r * Math.cos(f)]; };
export const hillPlace = (px) => { const { r, x } = HL; const a = (t) => (Math.asin(clamp(t, -0.5, 0.5)) * 180) / Math.PI; return px <= x + (r + 24) / 2 ? a((px - x) / (r + 24)) : 60 - a((x + r - px) / (r - 24)); };
export function figLiveHill(v, r) {
  const road = Array.from({ length: 61 }, (_, i) => roadAt(-30 + 2 * i)); const [x, y] = roadAt(v.s); const lift = r.flies ? 26 : 0; const f = rad(r.f); const n = [Math.sin(f), -Math.cos(f)]; const cls = r.flies ? 'fig-moment' : 'fig-member';
  const car = `<g transform="translate(${(x + n[0] * lift).toFixed(1)} ${(y + n[1] * lift).toFixed(1)}) rotate(${r.f.toFixed(1)})">${rect(cls, -28, -26, 56, 15, 3)}${rect(cls, -15, -40, 30, 14, 3)}${dot('fig-ink-fill', -17, -7, 7)}${dot('fig-ink-fill', 17, -7, 7)}</g>`;
  const out = [area('fig-wall', [...road, [road[60][0], 300], [road[0][0], 300]]), path('fig-line-ink', road), car]; const len = Math.min(r.N * 2.2, 78);
  if (!r.flies) out.push(arrowTo('fig-arrow-v', x - n[0] * (len + 12), y - n[1] * (len + 12), x - n[0] * 2, y - n[1] * 2));
  out.push(tag(r.flies ? 'fig-moment-text' : 'fig-shear-text', clamp(x, 110, 480), 40, r.flies ? 'the road carries nothing' : `the road carries ${n3(r.N)} kN`), dimText(HL.x + HL.r, 60, `weight ${n3(r.W)} kN`, 'middle'), handle('car', x + n[0] * 24, y + n[1] * 24));
  return svgFigure({ height: 312, label: `Car at ${v.V} km/h on ${r.hill ? 'the hill' : 'the dip'}, both with a radius of ${v.R} m. The road carries ${n3(r.N)} kN.`, body: out.join('') });
}

// ---------- Two pipes in a bin ----------
const BN = { x: 170, g: 330, k: 140 };
export const binWidth = (px) => (px - BN.x) / BN.k;
export function figLiveBin(v, r) {
  const { x, g, k } = BN; const R = k / 2; const w = x + v.b * k; const c1 = [x + R, g - R]; const c2 = [w - R, g - R - k * Math.sin(rad(r.q))]; const bad = r.P > 15; const len = clamp(r.P * 4, 12, 110);
  const out = [rect('fig-wall', x - 18, 30, 18, g - 12), rect(bad ? 'fig-moment' : 'fig-wall', w, 30, 18, g - 12), rect('fig-wall', x, g, v.b * k, 18)];
  for (const c of [c1, c2]) out.push(dot('fig-member', c[0], c[1], R), dot('fig-ink-line', c[0], c[1], R * 0.86));
  out.push(line('fig-guide', c1[0], c1[1], c2[0], c2[1]), dot('fig-ink-fill', c1[0], c1[1], 4), dot('fig-ink-fill', c2[0], c2[1], 4), tag('', c1[0], c1[1] + 30, `${v.W2} kN`), tag('', c2[0], c2[1] - 16, `${v.W1} kN`));
  out.push(arrowTo('fig-arrow-m', w + 22, c2[1], w + 22 + len, c2[1]), tag('fig-moment-text', w + 30, c2[1] - 16, `${n3(r.P)} kN`, 'start'), arrowTo('fig-arrow-m', x - 22, c1[1], x - 22 - len, c1[1]), tag('fig-moment-text', x - 28, c1[1] - 16, `${n3(r.P)} kN`, 'end'), dimText(x + (v.b * k) / 2, g + 44, `${v.b.toFixed(2)} m`, 'middle'), handle('wall', w + 9, g - 40));
  return svgFigure({ height: g + 60, label: `Two pipes of 1 m in a bin ${v.b.toFixed(2)} m wide. They push each wall with ${n3(r.P)} kN.`, body: out.join('') });
}

// ---------- Shaft held at both ends ----------
const TW = { x: 80, k: 160, y: 110, g: 250 };
export const twistPlace = (px) => (px - TW.x) / TW.k;
export function figLiveTwist(v, r) {
  const { x, k, y, g } = TW; const e = x + 3 * k; const p = x + v.a * k; const h = v.d * 0.28; const off = clamp(r.q * 5, 1, h * 0.85); const m = Math.max(r.TA, r.TB); const H = (t) => (t / v.T) * 62;
  const out = [rect('fig-wall', x - 22, y - 62, 22, 124), rect('fig-wall', e, y - 62, 22, 124), rect('fig-member', x, y - h, 3 * k, 2 * h), line('fig-guide', x, y, e, y), path('fig-line-ink', [[x, y], [p, y + off], [e, y]])];
  out.push(`<path class="fig-line-ink" fill="none" d="M ${(p + 14).toFixed(1)} ${(y - h - 14).toFixed(1)} A 15 ${(h + 18).toFixed(1)} 0 1 0 ${(p + 14).toFixed(1)} ${(y + h + 14).toFixed(1)}"/>`, area('fig-ink-fill', [[p + 24, y + h + 13], [p + 11, y + h + 5], [p + 13, y + h + 21]]), tag('', clamp(p, 120, 520), 22, `${n3(v.T)} kN·m`));
  out.push(rect('fig-shear', x, g - H(r.TA), p - x, H(r.TA)), rect('fig-moment', p, g, e - p, H(r.TB)), line('fig-ink', x, g, e, g), tag('fig-shear-text', x - 8, g - 8, 'left', 'end'), tag('fig-moment-text', e + 8, g + 20, 'right', 'start'));
  out.push(tag('fig-shear-text', x, g + 24, `${n3(r.TA)} kN·m`, 'start'), tag('fig-moment-text', e, g - 12, `${n3(r.TB)} kN·m`, 'end'), dimText(x + 1.5 * k, g + 92, 'torque in each part of the shaft', 'middle'), handle('torque', p, y));
  return svgFigure({ height: g + 106, label: `Shaft held at both ends with a torque of ${n3(v.T)} kN·m at ${v.a.toFixed(2)} m from the left end. The largest shear stress is ${n3(r.s)} MPa, from ${n3(m)} kN·m.`, body: out.join('') });
}

// ---------- Marker post in a river ----------
const PO = { x: 150, g: 330, k: 40 };
export const postWater = (py) => (PO.g - py) / PO.k;
export function figLivePost(v, r) {
  const { x, g, k } = PO; const t = rad(r.q); const at = (d, s = 0) => [x + d * k * Math.cos(t) + s * Math.sin(t), g - d * k * Math.sin(t) + s * Math.cos(t)]; const top = g - v.h * k; const bar = (a, b) => [at(a, -6), at(b, -6), at(b, 6), at(a, 6)];
  const out = [rect('fig-water', 40, top, 560, g - top), line('fig-ink', 40, top, 600, top), ground(40, 600, g), area('fig-shear', bar(0, r.wet))]; if (r.wet < v.L - 1e-9) out.push(area('fig-member', bar(r.wet, v.L)));
  const hs = g - r.hs * k; if (!r.up) out.push(line('fig-guide', 40, hs, 600, hs), dimText(596, hs - 8, 'upright from this level', 'end'));
  const [ex, ey] = at(v.L); out.push(area('fig-moment', [[ex, ey], [ex + 26, ey - 9], [ex, ey - 18]]), line('fig-ink', ex, ey, ex, ey - 18), dot('fig-ink-fill', x, g, 7));
  out.push(tag('fig-moment-text', 56, g + 34, `anchor pulls with ${n3(r.T)} N`, 'start'), tag('', 584, g - 16, r.sunk ? 'under water' : r.up ? 'upright' : `leans at ${n3(r.q)}°`, 'end'), handle('water', 90, top));
  return svgFigure({ height: g + 50, label: `Post ${n3(v.L)} m long in ${n3(v.h)} m of water. It ${r.up ? 'stands upright' : `leans at ${n3(r.q)} degrees`}.`, body: out.join('') });
}

// ---------- Sector gate ----------
const SG = { x: 470, k: 32, top: 200 };
const sill = (v) => SG.top + v.R * SG.k * Math.sin(rad(v.q));
export const sectorLevel = (py, v) => (sill(v) - py) / SG.k;
export function figLiveSector(v, r) {
  const { x, k, top: c } = SG; const R = v.R * k; const g = sill(v); const at = (d, q = R) => [x - q * Math.cos(rad(d)), c + q * Math.sin(rad(d))]; const w = -(Math.asin(clamp(r.e / v.R, -1, 1)) * 180) / Math.PI; const y = g - v.y * k;
  const arc = (a, b) => Array.from({ length: 25 }, (_, i) => at(a + ((b - a) * i) / 24)); const face = arc(w, v.q); const s = [Math.cos(rad(r.t)), Math.sin(rad(r.t))]; const len = clamp(r.F * 0.09, 14, 130); const tip = [x - s[0] * R, c + s[1] * R];
  const out = [area('fig-water', [[30, y], ...face, [30, g]]), line('fig-ink', 30, y, face[0][0], y), ground(30, 610, g), path('fig-line-ink', arc(-30, v.q)), line('fig-ink', x, c, ...at(-22)), line('fig-ink', x, c, ...at(v.q * 0.7)), line('fig-guide', ...tip, x, c)];
  out.push(arrowTo('fig-arrow-m', tip[0] - s[0] * len, tip[1] + s[1] * len, tip[0] - s[0] * 3, tip[1] + s[1] * 3), dot('fig-ink-fill', x, c, 9), dimText(x + 18, c - 12, 'hinge'), tag('fig-moment-text', x + 18, c + 30, `${n3(r.F)} kN`, 'start'), handle('water', 60, y));
  return svgFigure({ height: Math.round(g + 26), label: `Sector gate with a radius of ${n3(v.R)} m and water ${n3(v.y)} m above the sill. The hinge carries ${n3(r.F)} kN.`, body: out.join('') });
}

// ---------- Prop over a fence ----------
const PR = { x: 570, g: 350, k: 46 };
export const propFoot = (px, v) => (PR.x - px) / PR.k - v.b;
export function figLiveProp(v, r) {
  const { x, g, k } = PR; const f = x - v.b * k; const foot = f - v.x * k; const good = r.L < r.least * 1.02; const cls = good ? 'fig-line-shear' : 'fig-line-moment';
  const [gx, gy, gw, gh] = [44, 40, 170, 84]; const lo = Math.max(0.25 * r.best, 0.15); const hi = Math.max(3 * r.best, v.x, 1.5); const len = (d) => (Math.hypot(d, v.a) * (d + v.b)) / d; const most = 1.9 * r.least; const X = (d) => gx + (gw * (d - lo)) / (hi - lo); const Y = (l) => gy + gh - (gh * (Math.min(l, most) - r.least)) / (most - r.least);
  const out = [rect('fig-wall', x, 20, 24, g - 20), ground(40, 600, g), rect('fig-member', f - 5, g - v.a * k, 10, v.a * k), line(cls, foot, g, x, g - r.H * k)];
  out.push(line('fig-ink', gx, gy + gh + 6, gx + gw, gy + gh + 6), path('fig-line-ink', Array.from({ length: 50 }, (_, i) => { const d = lo + ((hi - lo) * i) / 49; return [X(d), Y(len(d))]; })), dot(good ? 'fig-dot-shear' : 'fig-dot-moment', X(clamp(v.x, lo, hi)), Y(r.L), 7), dimText(gx, 26, 'length'), dimText(gx + gw, gy + gh + 26, 'place of the foot', 'end'));
  out.push(tag(good ? 'fig-shear-text' : 'fig-moment-text', 250, 26, `prop ${n3(r.L)} m`, 'start'), dimText(f + 18, g + 26, 'fence', 'end'), dimText(x + 12, g + 26, 'wall', 'middle'), handle('foot', foot, g));
  return svgFigure({ height: g + 40, label: `Prop ${n3(r.L)} m long over a fence ${n3(v.a)} m high to a wall ${n3(v.b)} m behind it. The shortest one is ${n3(r.least)} m.`, body: out.join('') });
}
