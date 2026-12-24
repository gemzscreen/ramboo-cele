// Exam figures: rock block on a plane with bolts, layer of fill from trucks, intake dam in the dry season, two pumps side by side, sand drains, footing on sand over clay, weir with a step, pontoon bridge. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const level = (x, y) => poly('fig-ink-fill', [[x, y], [x - 7, y - 11], [x + 7, y - 11]]);
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const arrow = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1); const [ux, uy] = [(x2 - x1) / L, (y2 - y1) / L]; return line('fig-ink', n(x1), n(y1), n(x2 - 8 * ux), n(y2 - 8 * uy)) + poly('fig-ink-fill', [[x2, y2], [x2 - 10 * ux - 5 * uy, y2 - 10 * uy + 5 * ux], [x2 - 10 * ux + 5 * uy, y2 - 10 * uy - 5 * ux]]); };

export function figRockBlock({ W, q }) {
  const f = (q * Math.PI) / 180; const [c, s] = [Math.cos(f), Math.sin(f)]; const [x0, y0] = [110, 290]; const P = (a, b) => [x0 + a * c - b * s, y0 - a * s - b * c]; const L = Math.min(430 / c, 230 / s); const a1 = L * 0.28; const a2 = L * 0.72; const g = P((a1 + a2) / 2, 38);
  return svgFigure({ height: 330, label: `Block of rock of ${W} kN on a plane that slopes at ${q}°.`,
    body: poly('fig-soil', [[x0 - 60, y0], [x0, y0], P(L, 0), [P(L, 0)[0], 316], [x0 - 60, 316]]) + poly('fig-wall', [P(a1, 0), P(a2, 0), P(a2, 76), P(a1, 76)]) + line('fig-line-shear', ...P(a1, 0).map(n), ...P(a2, 0).map(n)) + circle('fig-ink-fill', ...g, 4) + inkText(...P((a1 + a2) / 2, 90).map(n), `${W} kN`, 'end') + line('fig-guide', x0, y0, 250, y0) + dimText(x0 + 62, y0 - 8, `${q}°`) + dimText(200, 308, 'sound rock', 'middle') + dimText(52, 272, 'road') });
}

export function figFillTrucks({ t, w, V }) {
  return svgFigure({ height: 270, label: `Loads of ${V} cubic metres of soil dumped in a row on a strip ${m(w)} m wide, to be spread and rolled to ${t} mm.`,
    body: ground(40, 560, 220) + rect('fig-soil', 40, 196, 170, 24) + dimText(48, 184, `rolled layer ${t} mm`) + poly('fig-soil', [[250, 220], [285, 178], [320, 220]]) + poly('fig-soil', [[370, 220], [405, 178], [440, 220]]) + dimensionLine({ y: 246, xs: [285, 405], above: [''], below: '' }) + dimText(420, 252, 'spacing?') + rect('fig-member', 455, 150, 70, 44) + rect('fig-wall', 528, 164, 28, 30) + circle('fig-ink-fill', 474, 206, 13) + circle('fig-ink-fill', 540, 206, 13) + dimText(490, 138, `${V} m³ loose`, 'middle') + dimText(40, 40, `strip ${m(w)} m wide, seen from the side`) });
}

export function figIntakeDam({ D, e }) {
  return svgFigure({ height: 270, label: `Small dam on a river. The town takes ${D} m³/s and ${e} m³/s must stay in the river.`,
    body: poly('fig-water', [[40, 90], [300, 90], [300, 210], [40, 190]]) + level(120, 90) + poly('fig-member', [[300, 70], [330, 70], [370, 214], [300, 214]]) + line('fig-ink', 40, 190, 300, 214) + line('fig-ink', 370, 214, 560, 220) + line('fig-line-ink', 296, 150, 230, 150) + arrow(60, 60, 130, 60) + dimText(40, 44, 'river flow') + arrow(360, 150, 440, 150) + inkText(450, 155, `town ${D} m³/s`) + arrow(390, 200, 470, 204) + inkText(400, 250, `river below the dam ${e} m³/s`, 'middle') + dimText(150, 150, 'storage', 'middle') });
}

export function figTwinPumps({ Hs }) {
  const pump = (y) => line('fig-line-ink', 110, y, 300, y) + circle('fig-member', 200, y, 18) + poly('fig-ink-fill', [[192, y - 9], [192, y + 9], [209, y]]);
  return svgFigure({ height: 330, label: `Two equal pumps side by side that lift water ${m(Hs)} m from a sump to a tank through one long main.`,
    body: rect('fig-water', 40, 250, 70, 50) + level(60, 250) + line('fig-ink', 40, 236, 40, 300) + line('fig-ink', 40, 300, 110, 300) + line('fig-ink', 110, 236, 110, 300) + line('fig-line-ink', 90, 180, 90, 280) + line('fig-line-ink', 90, 180, 110, 180) + line('fig-line-ink', 90, 230, 110, 230) + pump(180) + pump(230) + line('fig-line-ink', 300, 180, 300, 230) + line('fig-line-ink', 300, 205, 430, 205) + line('fig-line-ink', 430, 205, 430, 100) + rect('fig-water', 400, 60, 90, 40) + level(470, 60) + line('fig-ink', 400, 46, 400, 100) + line('fig-ink', 400, 100, 490, 100) + line('fig-ink', 490, 46, 490, 100) + line('fig-guide', 110, 250, 540, 250) + verticalDimension({ x: 520, ys: [60, 250], labels: [`${m(Hs)} m`] }) + dimText(200, 148, 'two equal pumps', 'middle') + dimText(320, 232, 'one main') });
}

export function figSandDrains({ s, dw }) {
  const k = 46; const S = s * k; const h = S * 0.866; const r = Math.max((dw * k) / 2, 4); let b = ''; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const x = 280 + (i - 1.5) * S + (j % 2 ? S / 2 : 0) - S / 4; const y = 150 + (j - 1) * h; b += circle('fig-soil', x, y, r) + circle('fig-ink-line', x, y, r); }
  const [xc, yc] = [280 - S / 2 + S / 4, 150]; const x1 = 280 - 1.5 * S - S / 4;
  return svgFigure({ height: 330, label: `Sand drains of ${m(dw)} m in a triangular pattern ${m(s)} m apart, seen from above.`,
    body: b + `<circle class="fig-guide" fill="none" cx="${n(xc)}" cy="${n(yc)}" r="${n(0.525 * S)}"/>` + dimensionLine({ y: R(150 + h + 34), xs: [R(x1), R(x1 + S)], above: [''], below: '' }) + dimText(n(x1 + S + 12), R(150 + h + 40), `${m(s)} m`) + dimText(280, 26, `sand drains of ${m(dw)} m, seen from above`, 'middle') });
}

export function figTwoLayers({ Q, B, z }) {
  const k = 44; const x = 280; const y = 110; const b = B * k; const c = y + z * k;
  return svgFigure({ height: 330, label: `Square footing of ${m(B)} m with ${Q} kN on sand, ${m(z)} m above a layer of weaker clay.`,
    body: rect('fig-soil', 60, 70, 440, n(c - 70)) + rect('fig-water', 60, n(c), 440, 70) + ground(60, 500, 70) + rect('fig-member', n(x - b / 2), y - 18, n(b), 18) + rect('fig-member', x - 12, 52, 24, y - 70) + loadArrow(x, 8, x, 50) + inkText(x + 14, 32, `${Q} kN`) + line('fig-guide', n(x - b / 2), y, n(x - b / 2 - (z * k) / 2), n(c)) + line('fig-guide', n(x + b / 2), y, n(x + b / 2 + (z * k) / 2), n(c)) + dimText(76, 94, 'sand') + dimText(76, n(c + 40), 'weaker clay') + verticalDimension({ x: 516, ys: [y, R(c)], labels: [`${m(z)} m`] }) + line('fig-guide', n(x + b / 2), y, 516, y) + dimText(x, y + 26, `${m(B)} m square`, 'middle') });
}

export function figStepWeir({ b1, b2, p }) {
  const k = 330 / b2; const kp = Math.min(k, 90 / p); const x = 280; const g = 250; const y = g - 40; const w1 = (b1 * k) / 2; const w2 = (b2 * k) / 2; const t = y - p * kp;
  return svgFigure({ height: 330, label: `Weir seen from the water: a notch ${m(b1)} m wide and ${m(p)} m high, and above it an opening ${m(b2)} m wide.`,
    body: poly('fig-member', [[60, 60], [x - w2, 60], [x - w2, t], [x - w1, t], [x - w1, y], [x + w1, y], [x + w1, t], [x + w2, t], [x + w2, 60], [500, 60], [500, g], [60, g]]) + dimensionLine({ y: 40, xs: [R(x - w2), R(x + w2)], above: [''], below: '' }) + dimText(x, 28, `${m(b2)} m`, 'middle') + dimensionLine({ y: g + 26, xs: [R(x - w1), R(x + w1)], above: [''], below: '' }) + dimText(x, g + 52, `${m(b1)} m`, 'middle') + verticalDimension({ x: 516, ys: [R(t), y], labels: [`${m(p)} m`] }) + line('fig-guide', n(x + w1), y, 516, y) });
}

export function figPontoons({ b, H, P }) {
  const y = 200; const k = 38; const w = b * k; const h = H * k; const d = h * 0.55; let s = ''; for (const x of [120, 280, 440]) s += rect('fig-member', n(x - w / 2), n(y - h + d), n(w), n(h));
  const top = y - h + d - 12;
  return svgFigure({ height: 300, label: `Bridge on floating pontoons ${m(b)} m wide and ${m(H)} m high, with a truck of ${P} kN above one of them.`,
    body: rect('fig-water', 40, y, 480, 70) + s + rect('fig-wall', 40, n(top), 480, 12) + level(200, y) + rect('fig-soil', 236, n(top - 62), 66, 40) + rect('fig-wall', 304, n(top - 48), 26, 26) + circle('fig-ink-fill', 252, top - 11, 11) + circle('fig-ink-fill', 314, top - 11, 11) + inkText(280, n(top - 74), `truck ${P} kN`, 'middle') + dimText(50, 30, 'not to scale') + dimensionLine({ y: 250, xs: [R(440 - w / 2), R(440 + w / 2)], above: [''], below: '' }) + dimText(440, 290, `${m(b)} m wide, ${m(H)} m high`, 'middle') });
}
