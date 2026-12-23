// Mohr's circle, gate, phase diagram, horizontal curve and projectile of the
// Live Figures. Each also exports the mapping that turns a drag into a value.
import { formatSig } from '../engine/format.js';
import { metres as m, svgFigure, dimText, inkText, line, rect, ground, loadArrow, verticalDimension } from './parts.js';
import { rotateStress } from '../models/mohrPlane.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const n1 = (v) => (Math.abs(v) < 0.05 ? 0 : v).toFixed(1).replace('-', '−');
const rad = (d) => (d * Math.PI) / 180;
const handle = (name, x, y) => `<g class="fig-load" data-drag="${name}"><circle class="fig-grab" cx="${x}" cy="${y}" r="30"/><circle class="fig-handle" cx="${x}" cy="${y}" r="10"/></g>`;
const tag = (cls, x, y, text, anchor = 'middle') => `<text class="fig-text ${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;

// ---------- Mohr's circle: tau is plotted downward, so both turn the same way ----------
const MOHR = { left: 40, width: 330, cy: 190 };
const mohrScale = ({ s1, s2, avg, R }) => {
  const lo = Math.min(0, s2); const hi = Math.max(0, s1); const k = Math.min(MOHR.width / Math.max(20, hi - lo), 125 / Math.max(5, R));
  const X = (s) => MOHR.left + (MOHR.width - (hi - lo) * k) / 2 + (s - lo) * k;
  return { k, X, cx: X(avg) };
};
const phase = (v) => Math.atan2(v.txy, (v.sx - v.sy) / 2);
export function mohrAngle(px, py, v, r) {
  const { cx } = mohrScale(r);
  const theta = ((Math.atan2(MOHR.cy - py, px - cx) + phase(v)) * 90) / Math.PI;
  return ((theta % 180) + 180) % 180;
}
export function figLiveMohr(v, r) {
  const { k, X, cx } = mohrScale(r); const { cy } = MOHR; const rot = rotateStress(v, v.th); const other = rotateStress(v, v.th + 90);
  const P = [X(rot.sigma), cy + rot.tau * k]; const Q = [X(other.sigma), cy + other.tau * k]; const x = [X(v.sx), cy + v.txy * k];
  const out = [
    line('fig-dim', MOHR.left - 14, cy, MOHR.left + MOHR.width + 16, cy), dimText(MOHR.left + MOHR.width + 22, cy + 5, 'σ'), line('fig-dim', X(0), 44, X(0), 336), dimText(X(0) + 8, 338, 'τ'),
    `<circle class="fig-shear" cx="${cx}" cy="${cy}" r="${r.R * k}"/>`, line('fig-ink', P[0], P[1], Q[0], Q[1]), line('fig-guide', cx, cy, x[0], x[1]),
    `<circle class="fig-ink-fill" cx="${x[0]}" cy="${x[1]}" r="4"/>`, `<circle class="fig-ink-fill" cx="${cx}" cy="${cy}" r="3"/>`,
    tag('fig-moment-text', X(r.s1), 24, `σ₁ = ${n1(r.s1)}`, X(r.s1) > 230 ? 'end' : 'start'), line('fig-guide', X(r.s1), 32, X(r.s1), cy),
    tag('fig-moment-text', X(r.s2), 366, `σ₂ = ${n1(r.s2)}`, X(r.s2) < 180 ? 'start' : 'end'), line('fig-guide', X(r.s2), cy, X(r.s2), 348),
    handle('angle', P[0], P[1]),
  ];
  // The element, turned by the same angle. Arrow lengths follow the stresses.
  const ex = 515; const ey = 190; const h = 42; const big = Math.max(Math.abs(r.s1), Math.abs(r.s2), 1);
  const arrow = (cls, ax, ay, bx, by) => { const L = Math.hypot(bx - ax, by - ay); if (L < 6) return ''; const ux = (bx - ax) / L; const uy = (by - ay) / L; const t = Math.min(9, L); return `<g class="${cls}">${line('', ax, ay, bx - ux * t, by - uy * t)}<polygon points="${bx},${by} ${bx - ux * t - uy * 5},${by - uy * t + ux * 5} ${bx - ux * t + uy * 5},${by - uy * t - ux * 5}"/></g>`; };
  let s = rect('fig-member', -h, -h, 2 * h, 2 * h);
  for (const [turn, sigma] of [[0, rot.sigma], [180, rot.sigma], [-90, other.sigma], [90, other.sigma]]) {
    const len = (44 * Math.abs(sigma)) / big; const near = h + 12; const face = turn === 0 || turn === 180 ? rot.tau : -rot.tau; const half = (30 * Math.abs(face)) / big;
    s += `<g transform="rotate(${turn})">${sigma >= 0 ? arrow('fig-arrow-m', near, 0, near + len, 0) : arrow('fig-arrow-m', near + len, 0, near, 0)}${face >= 0 ? arrow('fig-arrow-v', h + 6, half, h + 6, -half) : arrow('fig-arrow-v', h + 6, -half, h + 6, half)}</g>`;
  }
  out.push(`<g transform="translate(${ex} ${ey}) rotate(${-v.th})">${s}</g>`, dimText(ex, 48, `plane at θ = ${v.th}°`, 'middle'), tag('fig-moment-text', ex, 330, `σ = ${n1(rot.sigma)} MPa`), tag('fig-shear-text', ex, 358, `τ = ${n1(rot.tau)} MPa`));
  return svgFigure({ height: 384, label: `Mohr's circle with centre ${n1(r.avg)} and radius ${n1(r.R)} MPa. On the plane at ${v.th} degrees the normal stress is ${n1(rot.sigma)} and the shear stress ${n1(rot.tau)} MPa.`, body: out.join('') });
}

// ---------- Vertical gate ----------
const GATE = { x: 330, floor: 300, k: 34 };
export const gateDepth = (py, v) => (GATE.floor - py) / GATE.k - v.h;
export function figLiveGate(v, r) {
  const { x, floor, k } = GATE; const top = floor - v.h * k; const surf = top - v.d * k; const pk = 130 / 80; const ycp = surf + r.ycp * k;
  const out = [
    rect('fig-water', 40, surf, x - 40, floor - surf), line('fig-ink', 40, surf, x, surf), ground(30, 610, floor),
    rect('fig-wall', x, 14, 16, top - 14), rect('fig-member', x + 2, top, 12, floor - top), `<circle class="fig-hole" cx="${x + 8}" cy="${top}" r="6"/>`, inkText(x + 28, top + 6, 'hinge'),
    `<polygon class="fig-shear" points="${x},${top} ${x - r.pTop * pk},${top} ${x - r.pBottom * pk},${floor} ${x},${floor}"/>`,
    loadArrow(x - 150, ycp, x - 1, ycp, `F = ${n3(r.F)} kN`, x - 160, ycp + 6, 'end'),
    `<g class="fig-arrow-m">${line('', x + 96, floor - 8, x + 30, floor - 8)}<polygon points="${x + 17},${floor - 8} ${x + 31},${floor - 14} ${x + 31},${floor - 2}"/></g>`, tag('fig-moment-text', x + 104, floor - 4, `stop ${n3(r.Pstop)} kN`, 'start'),
    verticalDimension({ x: 560, ys: v.d > 0 ? [surf, top, floor] : [top, floor], labels: v.d > 0 ? [v.d >= 0.7 ? `${m(v.d)}` : '', `${m(v.h)}`] : [`${m(v.h)}`] }),
    handle('water', 90, surf),
  ];
  return svgFigure({ height: floor + 16, label: `Vertical gate ${m(v.h)} m high, hinged at its top, with water ${m(v.d)} m above the hinge. Force ${n3(r.F)} kN at ${n3(r.ycp)} m below the surface.`, body: out.join('') });
}

// ---------- Phase diagram: the solids are one unit of volume ----------
const SOIL = { x: 220, w: 200, floor: 316, k: 116 };
export const phaseFromY = (py) => (SOIL.floor - py) / SOIL.k - 1;
export function figLivePhase(v, r) {
  const { x, w, floor, k } = SOIL; const Vw = (v.w / 100) * v.Gs; const ys = floor - k; const yw = ys - Vw * k; const yt = ys - v.e * k;
  const Ws = r.gammaDry; const mid = (a, b) => (a + b) / 2 + 6;
  const out = [rect('fig-member', x, yt, w, floor - yt), rect('fig-water', x, yw, w, ys - yw), rect('fig-soil-grain', x, ys, w, k), line('fig-ink', x, yw, x + w, yw), line('fig-ink', x, ys, x + w, ys), line('fig-ink', x, floor, x + w, floor)];
  const rows = [['air', yt, yw, v.e - Vw, 0], ['water', yw, ys, Vw, (Ws * v.w) / 100], ['solids', ys, floor, 1, Ws]];
  for (const [name, a, b, vol, weight] of rows) {
    if (b - a < 24) continue;
    out.push(inkText(x + 66, mid(a, b), name, 'middle'), dimText(x - 16, mid(a, b), `${vol.toFixed(2)}`, 'end'), dimText(x + w + 16, mid(a, b), `${n3(weight)}`));
  }
  out.push(dimText(x - 16, floor + 28, 'volume', 'end'), dimText(x + w + 16, floor + 28, 'kN per m³ of soil'), handle('water', x + 128, yw), handle('top', x + 172, yt));
  return svgFigure({ height: floor + 40, label: `Phase diagram: void ratio ${v.e.toFixed(2)}, water content ${v.w} percent, degree of saturation ${n3(r.S)} percent.`, body: out.join('') });
}

// ---------- Horizontal curve ----------
const CURVE = { x: 110, y: 74 };
const curveR = (R) => 105 + 0.2 * R;
export const curveAngle = (px, py, v) => (Math.atan2(px - CURVE.x, CURVE.y + curveR(v.R) - py) * 180) / Math.PI;
export function figLiveCurve(v, r) {
  const { x, y } = CURVE; const R = curveR(v.R); const a = rad(v.I); const T = R * Math.tan(a / 2); const cy = y + R; const pt = [x + R * Math.sin(a), cy - R * Math.cos(a)]; const pi = [x + T, y];
  const midArc = [x + R * Math.sin(a / 2), cy - R * Math.cos(a / 2)]; const out2 = [pt[0] + 70 * Math.cos(a), pt[1] + 70 * Math.sin(a)];
  const out = [
    line('fig-guide', x, cy, x, y), line('fig-guide', x, cy, pt[0], pt[1]), line('fig-guide', x, cy, pi[0], pi[1]), line('fig-dim', x, y, pt[0], pt[1]),
    line('fig-dim', x - 70, y, pi[0] + 70, y), line('fig-dim', pi[0], pi[1], out2[0], out2[1]), `<path class="fig-curve" d="M${x - 60},${y} L${x},${y} A${R},${R} 0 0 1 ${pt[0]},${pt[1]} L${out2[0]},${out2[1]}"/>`,
    line('fig-moment', pi[0], pi[1], midArc[0], midArc[1]),
    inkText(x, y - 14, 'PC', 'middle'), inkText(pi[0], y - 14, 'PI', 'middle'), inkText(pt[0] + 22, pt[1] - 8, 'PT'), dimText(pi[0] + 78, y + 26, `I = ${v.I}°`), dimText(x - 10, cy - R / 2, `R = ${v.R} m`, 'end'),
    `<circle class="fig-ink-fill" cx="${x}" cy="${y}" r="5"/>`, `<circle class="fig-ink-fill" cx="${pi[0]}" cy="${pi[1]}" r="5"/>`, handle('pt', pt[0], pt[1]),
  ];
  return svgFigure({ height: 380, label: `Horizontal curve of radius ${v.R} m and intersection angle ${v.I} degrees. Tangent ${n3(r.T)} m, length ${n3(r.Lc)} m.`, body: out.join('') });
}

// ---------- Projectile ----------
const SHOT = { x: 60, floor: 320, k: 4.7, v: 4 };
export const shotFrom = (px, py, v) => {
  const dx = px - SHOT.x; const dy = SHOT.floor - v.h * SHOT.k - py;
  return { v0: Math.hypot(dx, dy) / SHOT.v, th: (Math.atan2(dy, Math.max(0, dx)) * 180) / Math.PI };
};
export function figLiveShot(v, r) {
  const { x, floor, k } = SHOT; const y0 = floor - v.h * k; const a = rad(v.th); const tip = [x + v.v0 * SHOT.v * Math.cos(a), y0 - v.v0 * SHOT.v * Math.sin(a)];
  const pts = Array.from({ length: 61 }, (_, i) => { const t = (r.tFlight * i) / 60; return `${(x + r.x(t) * k).toFixed(1)},${(floor - r.y(t) * k).toFixed(1)}`; });
  const land = x + r.range * k; const xTop = x + (r.vx * r.vy * k) / 9.81; const yTop = floor - r.maxHeight * k;
  const out = [
    ground(20, 620, floor), v.h > 0 ? rect('fig-wall', x - 24, y0, 30, floor - y0) : '', `<polyline class="fig-path" points="${pts.join(' ')}"/>`,
    line('fig-guide', xTop, yTop, xTop, floor), dimText(xTop + 8, Math.max(yTop - 10, 18), `${n3(r.maxHeight)} m high`), `<circle class="fig-ink-fill" cx="${land}" cy="${floor}" r="6"/>`,
    line('fig-dim', x, floor + 26, land, floor + 26), line('fig-dim', x - 5, floor + 32, x + 5, floor + 20), line('fig-dim', land - 5, floor + 32, land + 5, floor + 20), dimText(Math.max(110, (x + land) / 2), floor + 50, `range ${n3(r.range)} m`, 'middle'),
    `<g class="fig-load"><line x1="${x}" y1="${y0}" x2="${tip[0]}" y2="${tip[1]}"/></g>`, handle('launch', tip[0], tip[1]),
  ];
  return svgFigure({ height: floor + 62, label: `Path of a projectile launched at ${v.v0} m/s and ${v.th} degrees from ${m(v.h)} m above the ground. Range ${n3(r.range)} m.`, body: out.join('') });
}
