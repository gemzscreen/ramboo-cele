// Exam figures: triangular load, frame with fixed feet, beam with cover plates, two angles on a gusset, hill and dip, shaft fixed at both ends, continuous beam, two pipes in a bin. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const dot = (x, y, r = 5) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const pin = (x, y) => poly('fig-ink-fill', [[x, y], [x - 11, y + 18], [x + 11, y + 18]]);
const ring = (x, y, r) => `<circle class="fig-member" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/><circle class="fig-ink" fill="none" cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.84)}"/>`;

export function figRampBeam({ L, w }) {
  const [a, b, y] = [90, 490, 150]; const at = [0.25, 0.5, 0.75, 1];
  return svgFigure({ height: 250, label: `Simple beam of ${m(L)} m with a load that grows from zero at A to ${w} kN/m at B.`,
    body: line('fig-ink', a, y - 8, b, 50) + at.map((t) => loadArrow(a + 400 * t, n(y - 8 - 92 * t), a + 400 * t, y - 8)).join('') + rect('fig-member', a, y - 6, 400, 12) + pin(a, y + 6) + `<circle class="fig-ink-fill" cx="${b}" cy="${y + 15}" r="9"/>` + inkText(b - 14, 40, `${w} kN/m`, 'end') + inkText(a - 18, y + 5, 'A', 'end') + inkText(b + 18, y + 5, 'B') + dimensionLine({ y: 212, xs: [a, b], above: [], below: `${m(L)} m` }) });
}

export function figFixedFrame({ w, L, h, n: ratio }) {
  const [a, b, t, f] = [150, 430, 90, 230];
  return svgFigure({ height: 310, label: `Frame with a span of ${m(L)} m and columns of ${m(h)} m with fixed feet. The beam carries ${w} kN/m.`,
    body: [0, 1, 2, 3, 4, 5].map((i) => loadArrow(a + i * 56, 48, a + i * 56, t - 8)).join('') + line('fig-ink', a, 48, b, 48) + rect('fig-member', a - 7, t - 7, 294, 14) + rect('fig-member', a - 7, t + 7, 14, f - t - 7) + rect('fig-member', b - 7, t + 7, 14, f - t - 7) + ground(a - 40, a + 40, f) + ground(b - 40, b + 40, f) + inkText(290, 36, `${w} kN/m`, 'middle') + dimText(290, 124, `beam ${ratio}I`, 'middle') + dimText(a + 18, 176, 'column I') + verticalDimension({ x: 500, ys: [t, f], labels: [`${m(h)} m`] }) + dimensionLine({ y: 272, xs: [a, b], above: [], below: `${m(L)} m` }) });
}

export function figCoverPlates({ d, b, t }) {
  const k = 170 / d; const [cx, y0] = [230, 60]; const y1 = y0 + 170; const T = Math.max(7, t * k); const B = b * k;
  return svgFigure({ height: 290, label: `Steel beam ${d} mm deep with a plate ${b} by ${t} mm on each flange.`,
    body: rect('fig-wall', n(cx - B / 2), n(y0 - T), n(B), n(T)) + rect('fig-wall', n(cx - B / 2), y1, n(B), n(T)) + rect('fig-member', cx - 45, y0, 90, 9) + rect('fig-member', cx - 45, y1 - 9, 90, 9) + rect('fig-member', cx - 4, y0 + 9, 8, 152) + verticalDimension({ x: 340, ys: [y0, y1], labels: [`${d} mm`] }) + dimText(cx, n(y0 - T - 12), `plate ${b} × ${t} mm`, 'middle') + dimText(cx, n(y1 + T + 24), `plate ${b} × ${t} mm`, 'middle') + dimText(cx - 14, 150, 'beam', 'end') });
}

export function figTwinAngleTie({ s, n: bolts, x, t }) {
  const q = Math.min(64, 230 / (bolts - 1)); const x0 = 110;
  return svgFigure({ height: 260, label: `Two angles on a gusset plate with ${bolts} bolts at ${s} mm. The centroid is ${x} mm from the gusset.`,
    body: poly('fig-wall', [[50, 40], [x0 + (bolts - 1) * q + 34, 56], [x0 + (bolts - 1) * q + 34, 170], [50, 186]]) + rect('fig-member', 84, 78, 336, 62) + line('fig-ink', 84, 128, 420, 128) + Array.from({ length: bolts }, (_, i) => dot(x0 + i * q, 103, 6)).join('') + dimensionLine({ y: 206, xs: [x0, x0 + (bolts - 1) * q], above: [], below: `${bolts} bolts, ${s} mm apart` })
      + rect('fig-wall', 496, 50, 8, 110) + rect('fig-member', 488, 70, 8, 66) + rect('fig-member', 452, 128, 36, 8) + rect('fig-member', 504, 70, 8, 66) + rect('fig-member', 512, 128, 36, 8) + line('fig-guide', 524, 60, 524, 160) + dimText(500, 184, `centroid ${x} mm`, 'middle') + dimText(500, 206, `angles ${t} mm thick`, 'middle') + dimText(500, 36, 'section', 'middle') });
}

export function figHillTop({ m: mass, V, R }) {
  const arc = Array.from({ length: 41 }, (_, i) => [40 + i * 12.5, 130 - 50 * Math.sin((2 * Math.PI * i) / 40 + 0.0001)]);
  const car = (x, y) => rect('fig-member', x - 24, y - 24, 48, 14, 3) + rect('fig-member', x - 13, y - 36, 26, 12, 3) + dot(x - 14, y - 7, 6) + dot(x + 14, y - 7, 6);
  return svgFigure({ height: 250, label: `Road over a hill and through a dip, both with a radius of ${R} m. A car of ${mass} kg passes at ${V} km/h.`,
    body: `<polyline class="fig-line-ink" points="${arc.map((p) => p.map(n).join(',')).join(' ')}"/>` + car(165, 80) + car(415, 180) + inkText(165, 30, `${mass} kg, ${V} km/h`, 'middle') + dimText(165, 112, `radius ${R} m`, 'middle') + dimText(415, 212, `radius ${R} m`, 'middle') + dimText(165, 134, 'top', 'middle') + dimText(415, 234, 'dip', 'middle') });
}

export function figFixedShaft({ T, a, b, d }) {
  const k = 380 / (a + b); const x = 100 + a * k;
  return svgFigure({ height: 230, label: `Shaft of ${d} mm held at A and B with a torque of ${T} kN·m at ${m(a)} m from A and ${m(b)} m from B.`,
    body: rect('fig-wall', 76, 60, 24, 100) + rect('fig-wall', 480, 60, 24, 100) + rect('fig-member', 100, 96, 380, 28) + `<path class="fig-line-ink" fill="none" d="M ${n(x + 12)} 74 A 14 38 0 1 0 ${n(x + 12)} 146"/>` + poly('fig-ink-fill', [[x + 20, 146], [x + 9, 139], [x + 9, 153]]) + inkText(n(x), 58, `${T} kN·m`, 'middle') + inkText(66, 116, 'A', 'end') + inkText(514, 116, 'B') + dimText(n((x + 480) / 2 + 10), 88, `${d} mm diameter`, 'middle') + dimensionLine({ y: 190, xs: [100, Math.round(x), 480], above: [], below: '' }) + dimText(n(50 + x / 2), 216, `${m(a)} m`, 'middle') + dimText(n(240 + x / 2), 216, `${m(b)} m`, 'middle') });
}

export function figCoefficientBeam({ D, L, s }) {
  const xs = [60, 170, 280, 390, 500];
  return svgFigure({ height: 230, label: `Beam over four spans with clear spans of ${m(s)} m, dead load ${D} kN/m and live load ${L} kN/m.`,
    body: Array.from({ length: 12 }, (_, i) => loadArrow(60 + i * 40, 48, 60 + i * 40, 84)).join('') + line('fig-ink', 60, 48, 500, 48) + rect('fig-member', 52, 88, 456, 18) + xs.map((x) => rect('fig-wall', x - 8, 106, 16, 60)).join('') + ground(30, 530, 166) + inkText(280, 34, `D = ${D} kN/m, L = ${L} kN/m`, 'middle') + dimensionLine({ y: 192, xs: [68, 162], above: [], below: `clear ${m(s)} m` }) + dimText(335, 214, 'all four spans are equal', 'middle') });
}

export function figPipesInBin({ d, b, W1, W2 }) {
  const k = 200 / b; const r = (d * k) / 2; const [l, f] = [170, 270]; const q = Math.acos((b - d) / d); const c1 = [l + r, f - r]; const c2 = [l + 200 - r, f - r - 2 * r * Math.sin(q)]; const o = 30 - Math.min(30, c2[1] - r - 6);
  return svgFigure({ height: Math.round(f + o + 60), label: `Two pipes of ${m(d)} m in a bin ${m(b)} m wide. The upper one weighs ${W1} kN and the lower one ${W2} kN.`,
    body: rect('fig-wall', l - 18, 24, 18, f + o - 6) + rect('fig-wall', l + 200, 24, 18, f + o - 6) + rect('fig-wall', l, f + o, 200, 18) + ring(c1[0], c1[1] + o, r) + ring(c2[0], c2[1] + o, r) + line('fig-guide', n(c1[0]), n(c1[1] + o), n(c2[0]), n(c2[1] + o)) + inkText(n(c2[0]), n(c2[1] + o - 14), `${W1} kN`, 'middle') + inkText(n(c1[0]), n(c1[1] + o + 24), `${W2} kN`, 'middle') + dimensionLine({ y: Math.round(f + o + 32), xs: [l, l + 200], above: [], below: `${m(b)} m` }) + dimText(420, 150, `pipes ${m(d)} m`) + dimText(420, 172, 'in outer diameter') });
}
