// Retaining wall, soil stresses, soil strength, floating hull and specific energy
// of the Live Figures, and the vertical curve.
import { formatSig } from '../engine/format.js';
import { metres as m, svgFigure, dimText, inkText, line, rect, verticalDimension, ground } from './parts.js';
import { specificEnergy } from '../models/specificEnergy.js';
import { soilEffectiveStress } from '../models/soilEffectiveStress.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);

// ---------- Retaining wall ----------
const WALL = { x: 230, floor: 330, k: 34 };
export const wallHeight = (py) => (WALL.floor - py) / WALL.k;
export function figLiveWall(v, r) {
  const { x, floor, k } = WALL; const top = floor - v.H * k; const pk = 1.7; const yP = floor - r.y * k;
  const out = [rect('fig-soil', x + 26, top, 600 - x - 26, floor - top), rect('fig-wall', x, top, 26, floor - top), ground(30, 610, floor), line('fig-ink', x + 26, top, 600, top),
    `<polygon class="fig-shear" points="${x + 26},${top} ${x + 26 + r.pq * pk},${top} ${x + 26 + r.base * pk},${floor} ${x + 26},${floor}"/>`];
  if (v.q > 0) for (let i = 0; i < 9; i++) out.push(arrowTo('fig-arrow-m', x + 50 + i * 38, top - 26, x + 50 + i * 38, top - 3));
  out.push(arrowTo('fig-arrow-m', x - 4, yP, x - 74, yP), tag('fig-moment-text', x - 82, yP + 6, `${n3(r.P)} kN/m`, 'end'), line('fig-guide', x, yP, x + 26 + r.base * pk, yP),
    verticalDimension({ x: 580, ys: [top, floor], labels: [''] }), dimText(570, (top + floor) / 2 + 6, `${m(v.H)} m`, 'end'), tag('fig-shear-text', x + 34 + r.base * pk, floor - 10, `${n3(r.base)} kPa`, 'start'), handle('top', x + 13, top));
  return svgFigure({ height: floor + 16, label: `Retaining wall ${m(v.H)} m high with a surcharge of ${v.q} kPa. Active thrust ${n3(r.P)} kN per metre, ${n3(r.y)} m above the base.`, body: out.join('') });
}

// ---------- Total, pore and effective stress ----------
const ST = { y: 56, k: 32, H1: 4, x: 290, px: 1.45 };
export const depthFrom = (py) => (py - ST.y) / ST.k;
export function figLiveStress(v, r) {
  const { y, k, H1, x, px } = ST; const yw = y + v.dw * k; const y1 = y + H1 * k; const yp = y + r.depth * k; const bottom = y + 9.4 * k;
  const at = (z) => soilEffectiveStress({ ...v, H1, z2: z }); const mid = at(0); const X = (s) => x + s * px;
  const out = [rect('fig-soil', 50, y, 190, y1 - y), rect('fig-soil-grain', 50, y1, 190, bottom - y1), rect('fig-water', 50, yw, 190, bottom - yw), line('fig-ink', 50, y, 240, y), line('fig-ink', 50, y1, 240, y1), line('fig-shear', 50, yw, 240, yw),
    inkText(62, y + H1 * k - 10, 'sand'), inkText(62, bottom - 12, 'clay'), line('fig-dim', x, y, x, bottom), line('fig-dim', x, y, 620, y), line('fig-guide', 190, yp, X(r.total), yp)];
  const path = (cls, pts) => `<polyline class="${cls}" points="${pts.map(([s, py]) => `${X(s).toFixed(1)},${py.toFixed(1)}`).join(' ')}"/>`;
  const sw = v.gamma1 * v.dw;
  out.push(path('fig-line-ink', [[0, y], [sw, yw], [mid.total, y1], [r.total, yp]]), path('fig-line-shear', [[0, y], [0, yw], [mid.u, y1], [r.u, yp]]), path('fig-line-moment', [[0, y], [sw, yw], [mid.effective, y1], [r.effective, yp]]),
    tag('', x + 10, 28, 'total', 'start'), tag('fig-shear-text', x + 90, 28, 'water', 'start'), tag('fig-moment-text', x + 180, 28, 'effective', 'start'), dimText(62, 28, `water at ${m(v.dw)} m`),
    ...[['fig-ink-fill', r.total], ['fig-dot-shear', r.u], ['fig-dot-moment', r.effective]].map(([cls, s]) => `<circle class="${cls}" cx="${X(s)}" cy="${yp}" r="5"/>`), handle('water', 100, yw), handle('point', 190, yp));
  return svgFigure({ height: bottom + 10, label: `Soil profile with 4 m of sand over clay and water ${m(v.dw)} m deep. At a depth of ${m(r.depth)} m the total stress is ${n3(r.total)}, the pore pressure ${n3(r.u)} and the effective stress ${n3(r.effective)} kPa.`, body: out.join('') });
}

// ---------- Mohr-Coulomb ----------
const MC = { x: 60, y: 290, w: 520 };
const mcK = (r) => MC.w / (r.s1f * 1.08);
export const majorFrom = (px, r) => (px - MC.x) / mcK(r);
export function figLiveStrength(v, r) {
  const { x, y, w } = MC; const k = mcK(r); const X = (s) => x + s * k; const tan = Math.tan((v.phi * Math.PI) / 180); const R = (r.deviator * k) / 2; const Rf = (r.deviatorF * k) / 2;
  const half = (cls, a, b, rad) => (rad < 0.5 ? '' : `<path class="${cls}" d="M${X(a)},${y} A${rad},${rad} 0 0 1 ${X(b)},${y}${cls === 'fig-shear' ? ' Z' : ''}"/>`);
  const end = Math.min(r.s1f * 1.08, ((y - 30) / k - v.c) / tan);
  const out = [line('fig-dim', x, y, x + w + 24, y), line('fig-dim', x, y, x, 24), dimText(x + w + 30, y + 6, 'σ'), dimText(x - 12, 34, 'τ', 'end'), half('fig-guide-arc', v.s3, r.s1f, Rf), half('fig-shear', v.s3, v.s1, R),
    `<line class="fig-line-moment" x1="${x}" y1="${y - v.c * k}" x2="${X(end)}" y2="${y - (v.c + end * tan) * k}"/>`, tag('fig-moment-text', X(end * 0.5) - 14, y - (v.c + end * 0.5 * tan) * k - 14, 'strength line', 'end'),
    dimText(X(v.s3), y + 28, `σ₃ = ${v.s3}`, 'middle'), dimText(Math.max(X(v.s3) + 150, X(v.s1)), y + 40, `σ₁ = ${v.s1}`, 'middle'), handle('major', X(v.s1), y)];
  return svgFigure({ height: y + 56, label: `Mohr circle from ${v.s3} to ${v.s1} kPa against the strength line with a cohesion of ${v.c} kPa and a friction angle of ${v.phi} degrees. Failure at ${n3(r.s1f)} kPa.`, body: out.join('') });
}

// ---------- Floating hull ----------
const HULL = { cx: 270, y: 318, k: 32, H: 3 };
export const gravityFrom = (py) => (HULL.y - py) / HULL.k;
export function figLiveHull(v, r) {
  const { cx, y, k, H } = HULL; const w = v.B * k; const Y = (h) => y - h * k; const ys = Y(v.d);
  const out = [rect('fig-water', 30, ys, 580, y + 40 - ys), line('fig-shear', 30, ys, 610, ys), rect('fig-member', cx - w / 2, Y(H), w, H * k), rect('fig-water', cx - w / 2, ys, w, y - ys), rect('fig-ink-line', cx - w / 2, Y(H), w, H * k),
    line('fig-guide', cx, y, cx, Math.min(Y(r.KM), Y(v.KG)) - 14), `<circle class="fig-dot-shear" cx="${cx}" cy="${Y(r.KB)}" r="6"/>`, tag('fig-shear-text', cx - 50, Y(r.KB) + 7, 'B', 'end'), line('fig-thin', cx - 44, Y(r.KB), cx - 8, Y(r.KB)),
    `<circle class="fig-dot-moment" cx="${cx}" cy="${Y(r.KM)}" r="6"/>`, tag('fig-moment-text', cx - 16, Y(r.KM) + 6, 'M', 'end'), line(r.GM >= 0 ? 'fig-tension' : 'fig-compression', cx + 182, Y(v.KG), cx + 182, Y(r.KM)), line('fig-guide', cx, Y(r.KM), cx + 182, Y(r.KM)), line('fig-guide', cx, Y(v.KG), cx + 182, Y(v.KG)), tag(r.GM >= 0 ? 'fig-shear-text' : 'fig-moment-text', cx + 194, (Y(v.KG) + Y(r.KM)) / 2 + 6, `GM = ${n3(r.GM)} m`, 'start'),
    inkText(cx + 18, Y(v.KG) + 7, 'G'), dimText(cx, y + 28, `beam ${m(v.B)} m`, 'middle'), handle('gravity', cx, Y(v.KG))];
  return svgFigure({ height: y + 42, label: `Floating hull ${m(v.B)} m wide with a draft of ${m(v.d)} m. Metacentre ${n3(r.KM)} m and centre of gravity ${m(v.KG)} m above the keel.`, body: out.join('') });
}

// ---------- Specific energy ----------
const SE = { x: 230, y: 320, k: 60, top: 4.5 };
export const channelDepth = (py) => (SE.y - py) / SE.k;
export function figLiveEnergy(v, r) {
  const { x, y, k, top } = SE; const X = (E) => x + E * k; const Y = (d) => y - d * k; const Emax = 6.2;
  const pts = Array.from({ length: 221 }, (_, i) => 0.1 + i * 0.02).map((d) => [specificEnergy({ q: v.q, y: d }).E, d]).filter(([E]) => E <= Emax);
  const out = [rect('fig-water', 36, Y(v.y), 130, v.y * k), line('fig-shear', 36, Y(v.y), 166, Y(v.y)), ground(30, 172, y), dimText(101, y + 28, `y = ${m(v.y)} m`, 'middle'),
    line('fig-dim', x, y, X(Emax) + 10, y), line('fig-dim', x, y, x, Y(top) - 6), line('fig-guide', x, y, X(top), Y(top)), dimText(X(3.1), y + 28, 'specific energy E, m', 'middle'),
    line('fig-guide', 36, Y(r.yc), X(Emax), Y(r.yc)), tag('fig-moment-text', X(Emax), Y(r.yc) - 8, `critical ${m(r.yc)} m`, 'end'),
    `<polyline class="fig-curve" points="${pts.map(([E, d]) => `${X(E).toFixed(1)},${Y(d).toFixed(1)}`).join(' ')}"/>`, line('fig-guide', X(r.E), y, X(r.E), Y(Math.max(v.y, r.alternate)))];
  if (r.alternate < top) out.push(`<circle class="fig-ink-fill" cx="${X(r.E)}" cy="${Y(r.alternate)}" r="5"/>`);
  out.push(handle('depth', X(r.E), Y(v.y)));
  return svgFigure({ height: y + 42, label: `Specific energy curve for ${v.q} square metres per second. At a depth of ${m(v.y)} m the energy is ${n3(r.E)} m; the critical depth is ${n3(r.yc)} m.`, body: out.join('') });
}

// ---------- Sag vertical curve, heights drawn ten times larger ----------
const VC = { cx: 320, y: 250, k: 1.6, ky: 16 };
export const gradeFrom = (py, L) => ((VC.y - py) / VC.ky / (L / 2)) * 100;
export function figLiveSag(v, r) {
  const { cx, y, k, ky } = VC; const X = (s) => cx + (s - v.L / 2) * k; const Y = (e) => y - (e - 100) * ky;
  const pts = Array.from({ length: 41 }, (_, i) => (i * v.L) / 40).map((s) => `${X(s).toFixed(1)},${Y(r.elevation(s)).toFixed(1)}`);
  const yl = Y(r.y); const x0 = X(0); const x1 = X(v.L); const y0 = Y(r.elevation(0)); const y1 = Y(r.pvt);
  const out = [line('fig-dim', x0, y0, cx, y), line('fig-dim', cx, y, x1, y1), `<polyline class="fig-curve" points="${pts.join(' ')}"/>`, line('fig-guide', X(r.x), yl, X(r.x), 296), `<circle class="fig-dot-moment" cx="${X(r.x)}" cy="${yl}" r="6"/>`,
    `<circle class="fig-ink-fill" cx="${cx}" cy="${y}" r="5"/>`, inkText(cx, y + 28, 'PVI', 'middle'), inkText(x0 - 4, y0 - 22, 'PVC', 'middle'), inkText(x1 + 4, y1 - 22, 'PVT', 'middle'), line('fig-dim', x0, 296, X(r.x), 296), line('fig-dim', x0, 290, x0, 302), line('fig-dim', X(r.x), 290, X(r.x), 302),
    tag('fig-moment-text', Math.max(150, (x0 + X(r.x)) / 2), 326, `low point ${n3(r.x)} m from PVC`), handle('g1', x0, y0), handle('g2', x1, y1)];
  return svgFigure({ height: 340, label: `Sag vertical curve ${v.L} m long from ${v.g1} to ${v.g2} percent. The low point is ${n3(r.x)} m from the PVC.`, body: out.join('') });
}
