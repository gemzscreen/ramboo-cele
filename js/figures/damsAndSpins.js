// Exam figures: propped water panel, arch dam from above, tank with inflow, tank that speeds up, spinning pipe, influence chart, mold of sand, clay under a fill. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const level = (x, y) => poly('fig-ink-fill', [[x, y], [x - 7, y - 11], [x + 7, y - 11]]);
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const arrow = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1); const [ux, uy] = [(x2 - x1) / L, (y2 - y1) / L]; return line('fig-ink', x1, y1, n(x2 - 8 * ux), n(y2 - 8 * uy)) + poly('fig-ink-fill', [[x2, y2], [x2 - 10 * ux - 5 * uy, y2 - 10 * uy + 5 * ux], [x2 - 10 * ux + 5 * uy, y2 - 10 * uy - 5 * ux]]); };

export function figProppedPanel({ h, s, y, x }) {
  const k = Math.min(200 / (1.35 * h), 200 / x); const [c, g] = [260, 260]; const t = g - (1.35 * h) * k;
  return svgFigure({ height: 320, label: `Panel that holds ${m(h)} m of water, hinged at its foot and propped ${m(y)} m above the bed.`,
    body: rect('fig-water', 110, n(g - h * k), 144, n(h * k)) + level(140, g - h * k) + rect('fig-wall', 254, n(t), 12, n(g - t)) + circle('fig-member', c, g, 7) + ground(60, 540, g + 7) + line('fig-line-ink', 266, n(g - y * k), n(266 + x * k), g) + circle('fig-member', 266, g - y * k, 5) + circle('fig-member', 266 + x * k, g, 5) + verticalDimension({ x: 44, ys: [Math.round(g - h * k), g], labels: [`${m(h)} m`] }) + line('fig-guide', 266, n(g - y * k), 520, n(g - y * k)) + verticalDimension({ x: 516, ys: [Math.round(g - y * k), g], labels: [`${m(y)} m`] }) + dimensionLine({ y: g + 28, xs: [266, Math.round(266 + x * k)], above: [''], below: '' }) + dimText(n(266 + (x * k) / 2), g + 52, `${m(x)} m`, 'middle') + dimText(284, 30, `one prop every ${m(s)} m`) });
}

export function figArchDam({ B, q, h }) {
  const w = 260; const c = 280; const f = (q * Math.PI) / 360; const r = w / 2 / Math.sin(f); const e = 180; const cy = e + r * Math.cos(f); const [a, b] = [c - w / 2, c + w / 2]; const arc = `M ${a} ${e} A ${n(r)} ${n(r)} 0 0 1 ${b} ${e}`;
  return svgFigure({ height: 380, label: `Arch dam from above between rock walls ${m(B)} m apart, with a central angle of ${q}°.`,
    body: `<path class="fig-water" d="${arc} L ${b} 20 L ${a} 20 Z"/>` + rect('fig-soil', 60, 20, a - 60, 190) + rect('fig-soil', b, 20, 500 - b, 190) + `<path class="fig-line-ink" fill="none" style="stroke-width:12" d="${arc}"/>` + line('fig-guide', a, e, c, n(cy)) + line('fig-guide', b, e, c, n(cy)) + dimText(c, n(cy - 26), `${q}°`, 'middle') + dimText(c, 52, `water, ${m(h)} m above the ring`, 'middle') + dimText(90, 120, 'rock') + dimText(440, 120, 'rock') + dimText(c, e - 4, 'dry side', 'middle') + line('fig-guide', a, e, a, 326) + line('fig-guide', b, e, b, 326) + dimensionLine({ y: 330, xs: [a, b], above: [''], below: '' }) + dimText(c, 356, `${m(B)} m`, 'middle') });
}

export function figInflowTank({ Q, d, A, h1 }) {
  const [x, y, w, b] = [180, 60, 220, 250];
  return svgFigure({ height: 320, label: `Tank with a plan area of ${A} m², an inflow of ${Q} L/s and a hole of ${d} mm in its floor.`,
    body: rect('fig-water', x, 130, w, b - 130) + level(x + 180, 130) + rect('fig-wall', x - 10, y, 10, b - y + 10) + rect('fig-wall', x + w, y, 10, b - y + 10) + rect('fig-wall', x, b, 100, 10) + rect('fig-wall', x + 120, b, w - 120, 10) + rect('fig-water', x + 103, b, 14, 46) + rect('fig-wall', 70, 34, 150, 12) + rect('fig-water', 208, 46, 12, 84) + inkText(70, 26, `inflow ${Q} L/s`) + dimText(x + 132, b + 36, `hole ${d} mm`) + verticalDimension({ x: 440, ys: [130, b], labels: ['depth'] }) + dimText(x + w / 2 + 10, 196, `${A} m² in plan`, 'middle') });
}

export function figSpillTank({ L, H, d, a }) {
  const k = Math.min(330 / L, 170 / H); const x = 290 - (L * k) / 2; const b = 230; const y = b - d * k;
  return svgFigure({ height: 320, label: `Open tank ${m(L)} m long and ${m(H)} m high with ${m(d)} m of water, on a truck that speeds up at ${a} m/s².`,
    body: rect('fig-water', n(x), n(y), n(L * k), n(d * k)) + line('fig-line-ink', n(x), n(b - H * k), n(x), b) + line('fig-line-ink', n(x + L * k), n(b - H * k), n(x + L * k), b) + line('fig-line-ink', n(x), b, n(x + L * k), b) + rect('fig-wall', n(x - 10), b, n(L * k + 20), 12) + circle('fig-ink-fill', x + 40, b + 24, 12) + circle('fig-ink-fill', x + L * k - 40, b + 24, 12) + arrow(250, 26, 340, 26) + inkText(350, 31, `${a} m/s²`) + verticalDimension({ x: Math.round(x + L * k + 30), ys: [Math.round(b - H * k), b], labels: [`${m(H)} m`] }) + verticalDimension({ x: Math.round(x - 30), ys: [Math.round(y), b], labels: [`${m(d)} m`], side: 'left' }) + dimensionLine({ y: b + 50, xs: [Math.round(x), Math.round(x + L * k)], above: [''], below: '' }) + dimText(290, b + 74, `${m(L)} m`, 'middle') + dimText(290, n(y + (d * k) / 2 + 5), 'water at rest', 'middle') });
}

export function figSpinPipe({ r, z, d, N }) {
  const c = 280; const R = 190; const y = 210; const t = y - 110;
  return svgFigure({ height: 320, label: `Level pipe with closed ends ${m(r)} m from an upright axis, filled with water to ${m(z)} m above the pipe, turning at ${N} rpm.`,
    body: rect('fig-water', c - R, y - 9, 2 * R, 18) + rect('fig-water', c - 9, t, 18, 110) + line('fig-ink', c - 9, t - 30, c - 9, y - 9) + line('fig-ink', c + 9, t - 30, c + 9, y - 9) + line('fig-ink', c - R, y - 9, c - 9, y - 9) + line('fig-ink', c + 9, y - 9, c + R, y - 9) + line('fig-ink', c - R, y + 9, c + R, y + 9) + rect('fig-ink-fill', c - R - 6, y - 13, 6, 26) + rect('fig-ink-fill', c + R, y - 13, 6, 26) + line('fig-guide', c, 30, c, y + 50) + `<path class="fig-ink" fill="none" d="M ${c - 34} 44 A 34 12 0 0 0 ${c + 34} 44"/>` + poly('fig-ink-fill', [[c + 36, 36], [c + 26, 47], [c + 40, 49]]) + inkText(c + 50, 48, `${N} rpm`) + line('fig-guide', c - 9, t, c + 120, t) + line('fig-guide', c, y, c + 120, y) + verticalDimension({ x: c + 110, ys: [t, y], labels: [`${m(z)} m`] }) + dimensionLine({ y: y + 40, xs: [c, c + R], above: [''], below: '' }) + dimText(c + R / 2, y + 64, `${m(r)} m`, 'middle') + dimText(c - R, y - 24, `pipe ${d} mm inside`) + dimText(c - R, y + 40, 'closed ends') });
}

export function figInfluenceChart({ AB, z, B, q1, q2 }) {
  const [x, y] = [230, 160]; const R = [28, 45, 64, 97]; const d = (70 * B) / z; const l = x - 0.15 * d;
  return svgFigure({ height: 340, label: `Sketch of an influence chart for a depth of ${m(z)} m with a scale line of ${AB} mm and the plans of two buildings.`,
    body: R.map((r) => circle('fig-ink-line', x, y, r)).join('') + [...Array(12)].map((_, i) => { const a = (i * Math.PI) / 6; return line('fig-dim', x, y, n(x + 97 * Math.cos(a)), n(y + 97 * Math.sin(a))); }).join('') + rect('fig-shear', n(l), n(y - d / 2), n(d), n(d)) + rect('fig-moment', n(l - 72), y - 50, 54, 100) + circle('fig-ink-fill', x, y, 5) + inkText(400, 70, `building 1: ${q1} kPa`) + inkText(400, 100, `building 2: ${q2} kPa`) + line('fig-line-ink', 400, 220, 470, 220) + line('fig-ink', 400, 212, 400, 228) + line('fig-ink', 470, 212, 470, 228) + dimText(400, 204, `scale line ${AB} mm`) + dimText(400, 250, `stands for ${m(z)} m`) + dimText(280, 316, 'a sketch: only some of the rings and rays are drawn', 'middle') });
}

export function figSandMolds({ ml, md, V }) {
  const mold = (x, t, a, b) => rect('fig-soil', x, t, 110, 200 - t) + line('fig-line-ink', x, 80, x, 200) + line('fig-line-ink', x + 110, 80, x + 110, 200) + line('fig-line-ink', x, 200, x + 110, 200) + dimText(x + 55, 226, a, 'middle') + inkText(x + 55, 250, b, 'middle');
  return svgFigure({ height: 270, label: `Mold of ${V} cm³ filled with loose sand of ${ml} kg and with dense sand of ${md} kg.`,
    body: mold(110, 80, 'poured gently', `${ml} kg`) + mold(350, 80, 'shaken', `${md} kg`) + dimText(285, 50, `mold ${V} cm³`, 'middle') + arrow(236, 140, 334, 140) + dimText(285, 126, 'same sand', 'middle') });
}

export function figClayGain({ p0, pc, dq }) {
  return svgFigure({ height: 300, label: `Clay sample taken where the effective stress is ${p0} kPa, before a wide fill of ${dq} kPa is placed.`,
    body: poly('fig-member', [[120, 90], [150, 50], [430, 50], [460, 90]]) + line('fig-line-ink', 150, 50, 430, 50) + dimText(290, 76, `later: wide fill, ${dq} kPa`, 'middle') + rect('fig-soil', 60, 90, 460, 170) + ground(60, 120, 90) + ground(460, 520, 90) + rect('fig-wall', 276, 160, 28, 44) + dimText(316, 178, `now ${p0} kPa`) + dimText(316, 200, `in the past ${pc} kPa`) + dimText(80, 240, 'clay') + dimText(266, 188, 'sample', 'end') });
}
