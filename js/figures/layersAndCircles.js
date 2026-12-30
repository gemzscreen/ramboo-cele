// Exam figures: loaded ram on water, sand over clay with given voids, four columns, damp soil above the water table, two footings that share the soil below, tailings pond, grains of two minerals, quick tests, sample with a slip plane. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const wt = (x, y) => poly('fig-ink-fill', [[x - 6, y - 10], [x + 6, y - 10], [x, y - 1]]);

export function figVoidLayers({ H, K, C, e, S, w }) {
  const t = 40; const k = 170 / (H + K + C); const [a, b, c] = [R(t + H * k), R(t + (H + K) * k), R(t + (H + K + C) * k)];
  return svgFigure({ height: c + 30, label: `Soil layers from the ground down: ${m(H)} m of sand above the water table, ${m(K)} m of sand below it, then ${m(C)} m of clay. The sand has a void ratio of ${e} and is ${S}% saturated above the water table. The clay has a water content of ${w}%. Point A is in the middle of the clay.`,
    body: rect('fig-soil', 40, t, 330, b - t) + rect('fig-soil-grain', 40, b, 330, c - b) + ground(30, 380, t) + `<line class="fig-guide" x1="40" y1="${a}" x2="370" y2="${a}"/>` + wt(70, a) + line('fig-ink', 40, b, 370, b) + line('fig-ink', 40, c, 370, c) + dimText(200, (t + a) / 2 + 5, `sand, e = ${e}, S = ${S}%`, 'middle') + dimText(200, (a + b) / 2 + 5, `sand, e = ${e}, full of water`, 'middle') + dimText(130, (b + c) / 2 + 5, `clay, w = ${w}%`, 'middle') + `<circle class="fig-ink-fill" cx="280" cy="${n((b + c) / 2)}" r="4"/>` + inkText(290, n((b + c) / 2 + 5), 'A') + verticalDimension({ x: 400, ys: [t, a, b, c], labels: [`${m(H)} m`, `${m(K)} m`, `${m(C)} m`] }) });
}

export function figFourColumns({ a, P, z }) {
  const [x, y, s] = [60, 50, 120]; const c = (p, q) => rect('fig-ink-fill', p - 7, q - 7, 14, 14);
  return svgFigure({ height: 252, label: `Left: plan of four columns at the corners of a square of ${m(a)} m, each with ${P} kN. Right: section with the depth of ${m(z)} m below the footings.`,
    body: rect('fig-hole-open', x, y, s, s) + c(x, y) + c(x + s, y) + c(x, y + s) + c(x + s, y + s) + `<circle class="fig-hole" cx="${x + s / 2}" cy="${y + s / 2}" r="4"/>` + inkText(x + s / 2 + 8, y + s / 2 + 5, 'center') + dimText(x + 14, y + s - 14, 'column A') + dimensionLine({ y: y + s + 26, xs: [x, x + s], above: [], below: `${m(a)} m` }) + dimText(x + s / 2, 30, 'plan', 'middle') + rect('fig-soil', 270, 90, 210, 120) + ground(264, 486, 90) + rect('fig-ink-fill', 300, 82, 20, 8) + rect('fig-ink-fill', 400, 82, 20, 8) + loadArrow(310, 40, 310, 80, `${P} kN`, 322, 56) + loadArrow(410, 40, 410, 80) + line('fig-guide', 280, 180, 470, 180) + verticalDimension({ x: 440, ys: [90, 180], labels: [''] }) + dimText(434, 140, `${m(z)} m`, 'end') + dimText(375, 232, 'section', 'middle') });
}

export function figDampSoil({ z, y }) {
  const t = 40; const k = 170 / (z + y); const a = R(t + z * k); const b = R(t + (z + y) * k);
  return svgFigure({ height: 252, label: `Point A lies ${m(z)} m below the ground and ${m(y)} m above the water table, in damp soil.`,
    body: rect('fig-soil', 60, t, 260, b - t) + rect('fig-water', 60, b, 260, 26) + ground(50, 330, t) + line('fig-ink', 60, b, 320, b) + wt(100, b) + `<circle class="fig-ink-fill" cx="200" cy="${a}" r="4"/>` + inkText(210, a + 5, 'A') + dimText(130, t + 24, 'damp soil', 'middle') + line('fig-guide', 230, a, 360, a) + verticalDimension({ x: 350, ys: [t, a, b], labels: [`${m(z)} m`, `${m(y)} m`] }) + dimText(190, b + 18, 'water table', 'middle') });
}

export function figSharedSoil({ B, c, P, z, w }) {
  const [x0, t] = [250, 80]; const k = Math.min(150 / w, 290 / (c + B + w)); const L = (o) => x0 + (o * c * k) / 2; const f = (o) => rect('fig-member', n(L(o) - (B * k) / 2), t - 12, n(B * k), 12) + poly('fig-soil', [[L(o) - (B * k) / 2, t], [L(o) + (B * k) / 2, t], [L(o) + ((B + z) * k) / 2, t + z * k], [L(o) - ((B + z) * k) / 2, t + z * k]]);
  const [y1, y2] = [R(t + z * k), R(t + w * k)];
  return svgFigure({ height: y2 + 40, label: `Two equal square footings, ${m(B)} m wide and ${m(c)} m apart from center to center, each with ${P} kN. The load spreads 1 to the side for 2 down. Two depths are marked: ${m(z)} m and ${m(w)} m.`,
    body: f(-1) + f(1) + line('fig-ink', 40, t, 460, t) + loadArrow(L(-1), t - 54, L(-1), t - 13, `${P} kN`, L(-1) - 10, t - 38, 'end') + loadArrow(L(1), t - 54, L(1), t - 13) + line('fig-guide', 60, y1, 462, y1) + line('fig-guide', 60, y2, 462, y2) + verticalDimension({ x: 456, ys: [t, y2], labels: [''] }) + dimText(450, y2 + 18, `${m(w)} m`, 'end') + verticalDimension({ x: 66, ys: [t, y1], labels: [''] }) + dimText(60, n((t + y1) / 2 + 5), `${m(z)}`, 'end') + dimensionLine({ y: 20, xs: [R(L(-1)), R(L(1))], above: [], below: '' }) + dimText(x0, 40, `${m(c)} m`, 'middle') + dimText(x0, y2 + 32, `footing width ${m(B)} m, depths in m`, 'middle') });
}

export function figTailingsPond({ M, C, A }) {
  return svgFigure({ height: 218, label: `Mine that pumps a mix of water and ground rock into a pond of ${A} hectares. The mix holds ${M} tonnes of dry rock a day, which is ${C}% of its mass.`,
    body: rect('fig-member', 30, 62, 80, 50) + dimText(70, 92, 'mill', 'middle') + poly('fig-soil-grain', [[196, 150], [444, 150], [444, 180], [196, 180]]) + poly('fig-water', [[196, 120], [444, 120], [444, 150], [196, 150]]) + poly('fig-wall', [[130, 180], [172, 104], [196, 104], [196, 180]]) + poly('fig-wall', [[444, 180], [444, 104], [464, 104], [492, 180]]) + line('fig-line-ink', 110, 84, 220, 84) + loadArrow(220, 84, 220, 116) + dimText(232, 92, `${M} t of rock a day, ${C}% of the mix`) + dimText(320, 170, 'settled rock', 'middle') + dimText(320, 140, 'water', 'middle') + dimText(320, 204, `pond of ${A} hectares`, 'middle') });
}

export function figTwoMinerals({ x, a, b, d }) {
  const g = (p, q, r, c) => `<circle class="${c}" cx="${p}" cy="${q}" r="${r}"/>`; const pts = [[140, 98], [86, 138], [186, 78], [116, 74], [172, 112], [82, 66], [152, 62], [70, 100], [104, 108], [204, 104], [122, 142], [158, 146], [194, 140]];
  return svgFigure({ height: 204, label: `Dry sand of two minerals. ${x}% of its mass has a specific gravity of ${a}, the rest ${b}. The dry unit weight is ${d} kN per cubic meter.`,
    body: rect('fig-hole-open', 50, 44, 180, 120) + pts.map(([p, q], i) => g(p, q, 14, i < Math.max(1, Math.round(x / 10)) * 1 ? 'fig-ink-fill' : 'fig-member')).join('') + `<circle class="fig-ink-fill" cx="276" cy="66" r="10"/><circle class="fig-member" cx="276" cy="100" r="10"/>` + dimText(296, 71, `${x}% of the mass, G = ${a}`) + dimText(296, 105, `the rest, G = ${b}`) + dimText(266, 142, `dry unit weight ${d} kN/m³`) + dimText(140, 190, 'dry sand', 'middle') });
}

export function figQuickTests({ s, q, t, r }) {
  return svgFigure({ height: 222, label: `Table of two quick triaxial tests: cell pressure ${s} kPa with an added axial stress of ${q} kPa at failure, and ${t} kPa with ${r} kPa.`,
    body: rect('fig-soil', 90, 74, 56, 92) + rect('fig-member', 84, 64, 68, 10) + rect('fig-member', 84, 166, 68, 10) + loadArrow(118, 20, 118, 62, 'added', 130, 36) + loadArrow(40, 120, 86, 120) + loadArrow(196, 120, 150, 120) + dimText(40, 108, 'cell', 'middle') + dimText(118, 200, 'drain closed', 'middle') + dimText(250, 72, 'test') + dimText(350, 60, 'cell', 'middle') + dimText(350, 78, 'kPa', 'middle') + dimText(440, 60, 'added', 'middle') + dimText(440, 78, 'kPa', 'middle') + line('fig-ink', 244, 88, 482, 88) + inkText(264, 114, '1') + inkText(350, 114, `${s}`, 'middle') + inkText(440, 114, `${q}`, 'middle') + inkText(264, 144, '2') + inkText(350, 144, `${t}`, 'middle') + inkText(440, 144, `${r}`, 'middle') });
}

export function figSlipPlane({ s, q, o }) {
  const [x, y, w, h] = [200, 70, 90, 150]; const a = (o * Math.PI) / 180; const d = (w / 2) * Math.tan(a); const c = y + h / 2;
  return svgFigure({ height: 290, label: `Triaxial sample that failed along a plane at ${o}° to the horizontal. The cell pressure is ${s} kPa, the added axial stress ${q} kPa.`,
    body: rect('fig-soil', x, y, w, h) + rect('fig-hole-open', x, y, w, h) + (d <= h / 2 ? `<line class="fig-line-shear" x1="${x}" y1="${n(c + d)}" x2="${x + w}" y2="${n(c - d)}"/>` : `<line class="fig-line-shear" x1="${n(x + w / 2 - h / 2 / Math.tan(a))}" y1="${y + h}" x2="${n(x + w / 2 + h / 2 / Math.tan(a))}" y2="${y}"/>`) + line('fig-guide', x + w / 2, c, x + w + 76, c) + dimText(x + w + 16, c - 10, `${o}°`) + loadArrow(x + w / 2, 14, x + w / 2, y - 3, `${s} + ${q} kPa`, x + w / 2 + 14, 34) + loadArrow(x - 66, c + 30, x - 3, c + 30) + loadArrow(x + w + 66, c + 30, x + w + 3, c + 30) + dimText(x - 74, c + 35, `${s} kPa`, 'end') + loadArrow(x + w / 2, y + h + 56, x + w / 2, y + h + 3) });
}

export function figRamStore({ D, W, s }) {
  return svgFigure({ height: 282, label: `Upright cylinder full of water with a ram of ${D} mm that carries a load. Load and ram weigh ${W} kN. The ram can sink ${m(s)} m. A pipe leads from the cylinder to the cranes.`,
    body: rect('fig-water', 160, 130, 80, 120) + `<polyline class="fig-line-ink" fill="none" points="160,130 160,250 240,250 240,130"/>` + rect('fig-ink-fill', 160, 130, 12, 10) + rect('fig-ink-fill', 228, 130, 12, 10) + rect('fig-member', 172, 74, 56, 90) + rect('fig-wall', 120, 34, 160, 40) + dimText(200, 59, 'load', 'middle') + loadArrow(304, 34, 304, 84, `${W} kN`, 316, 64) + rect('fig-water', 240, 226, 130, 12) + line('fig-line-ink', 240, 226, 370, 226) + line('fig-line-ink', 240, 238, 370, 238) + dimText(378, 237, 'to the cranes') + verticalDimension({ x: 130, ys: [164, 216], labels: [''] }) + dimText(120, 195, `stroke ${m(s)} m`, 'end') + dimText(252, 116, `ram ${D} mm`) + dimText(252, 140, 'seal') });
}
