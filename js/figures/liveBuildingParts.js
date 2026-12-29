// Live Figures of the parts of a building: one-way slab, panel on four beams, floor beam, doubly reinforced beam, column, flat plate, stair.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, inkText, line, rect, ground, metres as m } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';
import { f1, poly, area, dot, steps } from './plumbingParts.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const n0 = (v) => Math.round(v).toLocaleString('en-US');
// A person who stands with the feet at (x, y).
export const person = (x, y, h = 34) => `${dot('fig-ink-fill', x, y - h + Math.max(4.4, h * 0.075), Math.max(4.4, h * 0.075))}${line('fig-line-ink', f1(x), f1(y - h * 0.86), f1(x), f1(y - h * 0.36))}${line('fig-ink', f1(x), f1(y - h * 0.36), f1(x - h * 0.13), f1(y))}${line('fig-ink', f1(x), f1(y - h * 0.36), f1(x + h * 0.13), f1(y))}${line('fig-ink', f1(x - h * 0.17), f1(y - h * 0.62), f1(x + h * 0.17), f1(y - h * 0.62))}`;
export const span = (x1, x2, y, text) => line('fig-dim', f1(x1), y, f1(x2), y) + line('fig-dim', f1(x1), y - 5, f1(x1), y + 5) + line('fig-dim', f1(x2), y - 5, f1(x2), y + 5) + dimText(f1((x1 + x2) / 2), y + 24, text, 'middle');
// Moment of an inner span that is held at both ends: −Mn at the ends, +Mp in the middle.
const heldMoment = (x1, x2, y, Mn, Mp, h) => { const k = h / Math.max(Mn, Mp); return area('fig-moment', [[x1, y], ...steps(40, (s) => [x1 + s * (x2 - x1), y + (Mn - (Mn + Mp) * 4 * s * (1 - s)) * k]), [x2, y]]) + line('fig-ink', f1(x1), y, f1(x2), y); };

// ---------- One-way floor slab ----------
const OW = { cx: 320, y: 96, k: 70, t: 0.17 };
export const slabSpan = (px) => (px - OW.cx) / (OW.k / 2);
export function figLiveOneway(v, r) {
  const { cx, y, k, t } = OW; const half = (v.s * k) / 2; const th = v.h * t; const a = cx - half; const b = cx + half; const out = [];
  for (const x of [a, b]) out.push(rect('fig-member', f1(x - 15), y, 30, f1(th + 46)));
  out.push(rect('fig-member', -8, y, 656, f1(th)));
  for (const x of [a, b]) out.push(line('fig-bar', f1(Math.max(4, x - 0.28 * 2 * half)), y + 5, f1(Math.min(636, x + 0.28 * 2 * half)), y + 5));
  out.push(line('fig-bar', f1(a + 22), f1(y + th - 5), f1(b - 22), f1(y + th - 5)), person(cx - half * 0.45, y), person(cx + half * 0.3, y), person(cx + half * 0.55, y, 24), person(Math.max(20, a - 50), y));
  const ym = 246; out.push(heldMoment(a, b, ym, r.Mn, r.Mp, 38), tag('fig-moment-text', a - 8, ym + 34, `−${n3(r.Mn)}`, 'end'), tag('fig-moment-text', b + 8, ym + 34, `−${n3(r.Mn)}`, 'start'), tag('fig-moment-text', cx, ym - 40, `+${n3(r.Mp)} kN·m`));
  out.push(dimText(8, 28, `slab ${v.h} mm`), dimText(632, 28, r.gap === null ? 'bars do not fit' : `top bars every ${n0(r.gap)} mm`, 'end'), span(a, b, 312, `${m(v.s)} m clear`), handle('beam', f1(b), f1(y + 40)));
  return svgFigure({ height: 348, label: `Floor slab ${v.h} mm thick over beams with ${m(v.s)} m between them. Moment ${n3(r.Mn)} kilonewton meters over the beams and ${n3(r.Mp)} at midspan, for each meter of width.`, body: out.join('') });
}

// ---------- Panel on four beams, from above ----------
const TW = { x: 64, y: 50, k: 54 };
export const panelCorner = (px, py) => ({ b: (px - TW.x) / TW.k, a: (py - TW.y) / TW.k });
export function figLiveTwoway(v, r) {
  const { x, y, k } = TW; const w = v.b * k; const h = v.a * k; const g = h / 2; const cx = x + w / 2; const cy = y + h / 2; const out = [];
  out.push(rect('fig-wall', x - 14, y - 14, f1(w + 28), f1(h + 28)), rect('fig-member', x, y, f1(w), f1(h)));
  out.push(area('fig-moment', [[x, y], [x + w, y], [x + w - g, cy], [x + g, cy]]), area('fig-moment', [[x, y + h], [x + w, y + h], [x + w - g, cy], [x + g, cy]]), area('fig-shear', [[x, y], [x + g, cy], [x, y + h]]), area('fig-shear', [[x + w, y], [x + w - g, cy], [x + w, y + h]]));
  for (const [px, py] of [[x - 7, y - 7], [x + w + 7, y - 7], [x - 7, y + h + 7], [x + w + 7, y + h + 7]]) out.push(rect('fig-ink-fill', f1(px - 13), f1(py - 13), 26, 26));
  const up = 12 + (h / 2 - 34) * Math.sqrt(r.part); const side = 12 + (w / 2 - 34) * Math.sqrt(1 - r.part);
  out.push(arrowTo('fig-arrow-m', cx, cy - 12, cx, cy - 12 - up * 0.85), arrowTo('fig-arrow-m', cx, cy + 12, cx, cy + 12 + up * 0.85), arrowTo('fig-arrow-v', cx - 24, cy, cx - 24 - side * 0.85, cy), arrowTo('fig-arrow-v', cx + 24, cy, cx + 24 + side * 0.85, cy));
  out.push(tag('fig-moment-text', cx + 12, y + 28, `${n3(100 * r.part)}%`, 'start'), tag('fig-shear-text', Math.max(x + 34, cx - 24 - side * 0.7), cy - 12, `${n3(100 * (1 - r.part))}%`), dimText(cx, 24, `${m(v.b)} m`, 'middle'), dimText(x - 20, f1(cy + 6), `${m(v.a)}`, 'end'), handle('corner', f1(x + w), f1(y + h)));
  return svgFigure({ height: y + 6 * k + 40, label: `Floor panel of ${m(v.a)} by ${m(v.b)} m on four beams, seen from above. ${n3(100 * r.part)} percent of the load goes the short way.`, body: out.join('') });
}

// ---------- Floor beam between columns ----------
const FB = { x: 72, y: 92, k: 55, d: 0.13 };
export const floorBeamSpan = (px) => (px - FB.x) / FB.k;
export const floorBeamDepth = (py) => (py - FB.y) / FB.d;
export function figLiveFloorbeam(v, r) {
  const { x, y, k, d } = FB; const w = v.L * k; const e = x + w; const h = v.h * d; const out = [];
  out.push(rect('fig-wall', -8, y, 656, 125 * d), rect('fig-member', x, y, f1(w), f1(h)), rect('fig-member', x - 34, y - 60, 34, 270), rect('fig-member', f1(e), y - 60, 34, 270));
  out.push(rect('fig-member', -8, y, x - 26, f1(h)), ...(e + 34 < 640 ? [rect('fig-member', f1(e + 34), y, f1(648 - e - 34), f1(h))] : []));
  out.push(line('fig-bar', 0, y + 8, f1(x + 0.28 * w), y + 8), line('fig-bar', f1(e - 0.28 * w), y + 8, 640, y + 8), line('fig-bar', x + 8, f1(y + h - 7), f1(e - 8), f1(y + h - 7)));
  for (const s of [0.18, 0.34, 0.66, 0.84]) out.push(person(x + s * w, y, s === 0.66 ? 24 : 34));
  const ym = 246; out.push(heldMoment(x, e, ym, r.Mn, r.Mp, 34), tag('fig-moment-text', x + w / 2, ym + 26, `+${n3(r.Mp)} kN·m`), tag('fig-moment-text', x + w * 0.13 + 6, ym + 34, `−${n3(r.Mn)}`, 'start'));
  out.push(dimText(x + w / 2, 26, r.n === null ? 'top bars do not fit' : `top ${r.n} bars, bottom ${r.low}, of 20 mm`, 'middle'), span(x, e, 312, `${m(v.L)} m clear, ${v.h} mm deep`), handle('span', f1(e), y + 180), handle('depth', f1(x + w / 2), f1(y + h)));
  return svgFigure({ height: 348, label: `Concrete floor beam ${v.h} mm deep that spans ${m(v.L)} m between columns. Moment ${n3(r.Mn)} kilonewton meters at the columns and ${n3(r.Mp)} at midspan.`, body: out.join('') });
}

// ---------- Beam with bars in the pressed side ----------
const DB = { x: 110, y: 56, k: 0.4 };
export const doublyDepth = (py) => (py - DB.y) / DB.k;
export function figLiveDoubly(v, r) {
  const { x, y, k } = DB; const w = v.b * k; const yd = y + v.d * k; const yb = yd + 26; const yp = y + 26; const yc = y + r.c * k; const beta = v.fc <= 28 ? 0.85 : 0.85 - (0.05 * (v.fc - 28)) / 7; const ya = y + beta * r.c * k; const out = [];
  out.push(rect('fig-member', x, y, w, yb - y), rect('fig-moment', x, y, w, f1(ya - y)), `<rect class="fig-tie" x="${x + 9}" y="${y + 9}" width="${w - 18}" height="${f1(yb - y - 18)}"/>`);
  const row = (As, yy, up) => { const n = Math.max(2, Math.min(18, Math.ceil(As / 491))); const per = Math.max(2, Math.floor((w - 40) / 17) + 1); return Array.from({ length: n }, (_, i) => { const line1 = Math.floor(i / per); const here = Math.min(per, n - line1 * per); return dot(up ? 'fig-dot-moment' : 'fig-dot-shear', here === 1 ? x + w / 2 : x + 20 + ((i % per) * (w - 40)) / (here - 1), yy + (up ? 1 : -1) * line1 * 17, 7); }).join(''); };
  out.push(row(r.As, yd, false), ...(r.Ap > 0 ? [row(r.Ap, yp, true)] : [0, 1].map((i) => `<circle class="fig-ink-line" cx="${x + 20 + i * (w - 40)}" cy="${yp}" r="5"/>`)));
  const fx = 400; out.push(line('fig-ink', fx, y, fx, yb), line('fig-guide', x - 8, f1(yc), fx + 10, f1(yc)), dimText(x + w + 10, f1(yc + 20), 'N.A.'), rect('fig-moment', fx, y, 40, f1(ya - y)));
  const C = (r.As * 420 - r.Ap * (r.fs || 0)) / 1000; const Cs = (r.Ap * (r.fs || 0)) / 1000; const T = 0.42 * r.As; const long = (F) => 24 + 60 * (F / T);
  out.push(arrowTo('fig-arrow-m', fx + 40 + long(C), (y + ya) / 2 + 10, fx + 42, (y + ya) / 2 + 10), tag('fig-moment-text', fx + 48 + long(C), (y + ya) / 2 + 18, `${n3(C)} kN`, 'start'));
  if (Cs > 0) out.push(arrowTo('fig-arrow-m', fx + 40 + long(Cs), y - 14, fx + 2, y - 14), tag('fig-moment-text', fx + 48 + long(Cs), y - 8, `${n3(Cs)} kN`, 'start'));
  out.push(arrowTo('fig-arrow-v', fx, yd, fx + 30 + long(T), yd), tag('fig-shear-text', fx + 38 + long(T), yd + 7, `${n3(T)} kN`, 'start'), dimText(x + w / 2, yb + 28, `${v.b} mm`, 'middle'), dimText(x - 12, f1((y + yd) / 2), `d ${v.d}`, 'end'), handle('depth', f1(x + w / 2), f1(yd)));
  return svgFigure({ height: 56 + 700 * k + 66, label: `Beam section ${v.b} mm wide and ${v.d} mm deep to the steel with ${n0(r.As)} square millimeters of tension steel and ${n0(r.Ap)} of compression steel.`, body: out.join('') });
}

// ---------- Column of a building ----------
const BC = { cx: 226, y: 372, f: 27, k: 23 };
export const buildingFloors = (py) => (BC.y - py) / BC.f;
export const buildingBay = (px) => (px - BC.cx) / BC.k;
export function figLiveBldgcolumn(v, r) {
  const { cx, y, f, k } = BC; const bay = v.s * k; const top = y - v.n * f; const out = [ground(0, 452, y)];
  for (let i = 1; i <= v.n; i++) { const yy = y - i * f; out.push(rect('fig-moment', f1(cx - bay / 2), yy, f1(bay), 7), rect('fig-member', f1(cx - bay), yy, f1(bay / 2), 7), rect('fig-member', f1(cx + bay / 2), yy, f1(bay / 2), 7)); if (i < v.n || v.n === 1) out.push(person(cx - bay * 0.28, yy, 17), person(cx + bay * (0.18 + 0.05 * (i % 4)), yy, 17)); }
  for (const x of [cx - bay, cx + bay]) out.push(rect('fig-member', f1(x - 4), top, 8, v.n * f));
  const wide = 5 + v.c * 0.012; out.push(rect(r.used > 1 ? 'fig-moment' : 'fig-shear', f1(cx - wide / 2), top, f1(wide), v.n * f), arrowTo('fig-arrow-m', cx, y + 4, cx, y + 40), tag('fig-moment-text', cx + 14, y + 36, `${n0(r.Pu)} kN`, 'start'), dimText(cx + bay / 2, top - 14, `${v.s.toFixed(1)} m`, 'middle'));
  const c = v.c * 0.15; const sx = 546; const sy = 200; const n = Math.max(1, Math.min(4, Math.round(r.Ast / 4 / 600))); const at = (i) => -c / 2 + 9 + (i * (c - 18)) / n;
  out.push(rect('fig-member', f1(sx - c / 2), f1(sy - c / 2), f1(c), f1(c)), `<rect class="fig-tie" x="${f1(sx - c / 2 + 4)}" y="${f1(sy - c / 2 + 4)}" width="${f1(c - 8)}" height="${f1(c - 8)}"/>`);
  for (let i = 0; i < n; i++) for (const [a, b] of [[at(i), at(0)], [at(n), at(i)], [at(n - i), at(n)], [at(0), at(n - i)]]) out.push(dot('fig-ink-fill', sx + a, sy + b, 4));
  out.push(dimText(sx, sy + 98, `${v.c} mm square`, 'middle'), dimText(sx, sy + 124, `${v.p.toFixed(1)}% steel`, 'middle'), inkText(sx, sy - 92, `${n3(100 * r.used)}% used`, 'middle'), handle('floors', cx, top), handle('bay', f1(cx + bay), y));
  return svgFigure({ height: y + 54, label: `Building with ${v.n} floors above an inner column. The column carries ${n0(r.Pu)} kN and can take ${n0(r.strength)} kN.`, body: out.join('') });
}

// ---------- Flat plate on a column ----------
const FP = { cx: 320, y: 92, k: 0.3, hx: 60 };
export const plateDepth = (py) => (py - FP.y) / FP.k;
export const plateColumn = (px) => ((px - FP.cx) * 2) / FP.k;
export function figLiveFlatplate(v, r) {
  const { cx, y, k, hx } = FP; const h = v.h * k; const c = (v.c * k) / 2; const d = r.d * k; const drop = r.used > 1 ? 14 : 0; const out = []; const base = 292;
  out.push(rect('fig-member', f1(cx - c), f1(y + h), f1(2 * c), f1(base - y - h)));
  // The slab, and the cone that stays on the column when the slab punches through.
  out.push(rect('fig-member', -8, y + drop, 656, f1(h)), area('fig-moment', [[cx - c, y + h], [cx + c, y + h], [cx + c + h, y], [cx - c - h, y]]), line('fig-line-moment', f1(cx - c), f1(y + h), f1(cx - c - h), y), line('fig-line-moment', f1(cx + c), f1(y + h), f1(cx + c + h), y));
  out.push(line('fig-bar', 0, y + drop + 9, f1(cx - c - h), y + drop + 9), line('fig-bar', f1(cx + c + h), y + drop + 9, 640, y + drop + 9));
  for (const [px, t] of [[150, 40], [210, 40], [470, 40], [520, 28], [580, 40]]) out.push(person(px, y + drop, t));
  out.push(line('fig-guide', f1(cx - c - d / 2), y - 30, f1(cx - c - d / 2), f1(y + h + 14)), line('fig-guide', f1(cx + c + d / 2), y - 30, f1(cx + c + d / 2), f1(y + h + 14)), dimText(cx, y - 38, `4 sides of ${n0(r.bo / 4)} mm`, 'middle'));
  out.push(arrowTo('fig-arrow-v', cx, base - 8, cx, y + h + 8), tag('fig-shear-text', cx + c + 14, base - 24, `${n0(r.Vu)} kN`, 'start'), dimText(hx + 20, f1(y + h + 36), `${v.h} mm`), dimText(cx - c - 12, base - 24, `column ${v.c} mm`, 'end'), handle('slab', hx, f1(y + h)), handle('column', f1(cx + c), f1(y + 0.5 * h + 100)));
  return svgFigure({ height: base + 10, label: `Flat slab ${v.h} mm thick on a column of ${v.c} mm. The slab pushes down with ${n0(r.Vu)} kN around the column and can hold ${n0(r.strength)} kN.`, body: out.join('') });
}

// ---------- Stair ----------
const ST = { x: 92, y: 330, k: 84 };
export const stairTop = (px, py, v) => ({ T: ((px - ST.x) / ST.k / v.n) * 1000, R: ((ST.y - py) / ST.k / (v.n + 1)) * 1000 });
export function figLiveStair(v, r) {
  const { x, y, k } = ST; const R = (v.R * k) / 1000; const T = (v.T * k) / 1000; const X = x + v.n * T; const Y = y - (v.n + 1) * R; const drop = ((v.t * k) / 1000) * (Math.hypot(R, T) / T); const th = (v.t * k) / 1000; const out = [];
  const top = [[x, y]]; for (let i = 1; i <= v.n; i++) top.push([x + (i - 1) * T, y - i * R], [x + i * T, y - i * R]); top.push([X, Y]);
  out.push(area('fig-member', [[-8, y], ...top, [648, Y], [648, Y + th], [X + ((R + drop - th) * T) / R, Y + th], [X, Y + R + drop], [x, y + drop], [x - 12, y + th], [-8, y + th]]));
  out.push(rect('fig-wall', x - 12, f1(y), 20, f1(drop + 20)), rect('fig-wall', f1(X - 8), f1(Y + th), 20, f1(R + drop + 14)));
  out.push(line('fig-bar', x - 4, f1(y + drop - 5), f1(X), f1(Y + R + drop - 5)));
  for (const i of [2, Math.ceil(v.n / 2), v.n - 1]) out.push(person(x + (i - 0.5) * T, y - i * R, i === 2 ? 76 : 104));
  out.push(span(x, X, y + 48, `${n3(r.L)} m`), dimText(12, 30, `climb ${n3(r.climb)} m`), dimText(12, 58, `slope ${n3(r.slope)}°`), dimText(12, 86, r.gap === null ? 'bars do not fit' : `bars every ${n0(r.gap)} mm`), handle('top', f1(X), f1(Y)));
  return svgFigure({ height: y + 88, label: `Stair with ${v.n} treads of ${v.T} mm and risers of ${v.R} mm on a slab ${v.t} mm thick. It climbs ${n3(r.climb)} m over ${n3(r.L)} m.`, body: out.join('') });
}
