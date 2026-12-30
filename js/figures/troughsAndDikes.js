// Exam figures: dam with a parabolic face, V-shaped trough with ties, gauge with two liquids, half-round plate, moist soil block, three states of sand, sand that is dug away, long dike. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;

export function figParabolaFace({ h, b }) {
  const [x, t, H] = [190, 50, 170]; const B = Math.min(230, (b * H) / h); const f = t + H; const pts = Array.from({ length: 25 }, (_, i) => [x + (B * i) / 24, f - H * (i / 24) ** 2]);
  return svgFigure({ height: 290, label: `Dam with a curved water face. The water is ${m(h)} m deep. The face starts level at the foot O and meets the water surface ${m(b)} m to the right of O.`,
    body: poly('fig-water', [...pts, [x, t]]) + poly('fig-member', [...pts, [x + B, t - 16], [x + B + 60, t - 16], [x + B + 60, f + 14], [x, f + 14]]) + line('fig-line-ink', 40, t, n(x + B), t) + rect('fig-water', 40, t, x - 40, H) + rect('fig-wall', 24, f, x - 24, 14) + inkText(x - 6, f - 8, 'O', 'end') + line('fig-guide', x, t - 14, x, f) + verticalDimension({ x: 76, ys: [t, f], labels: [`${m(h)} m`] }) + dimensionLine({ y: f + 32, xs: [x, R(x + B)], above: [''], below: '' }) + dimText(n(x + B / 2), f + 58, `${m(b)} m`, 'middle') });
}

export function figTroughTies({ h, H, a }) {
  const [x, f] = [250, 220]; const k = 160 / H; const t = Math.tan((a * Math.PI) / 180); const w = (H * k) / t; const v = (h * k) / t; const top = f - H * k; const s = f - h * k;
  return svgFigure({ height: 262, label: `V-shaped trough with sides that rise at ${a}° from the horizontal. The water is ${m(h)} m deep and the level ties are ${m(H)} m above the bottom edge.`,
    body: poly('fig-water', [[x, f], [x - v, s], [x + v, s]]) + curve('fig-line-ink', [[x - w, top], [x, f], [x + w, top]]) + line('fig-line-shear', n(x - w), n(top), n(x + w), n(top)) + dimText(x, n(top - 10), 'tie', 'middle') + line('fig-guide', x, f, x + 130, f) + dimText(x + 44, f - 8, `${a}°`) + verticalDimension({ x: 460, ys: [R(top), f], labels: [''] }) + dimText(468, R(top) - 8, `${m(H)} m`, 'middle') + verticalDimension({ x: 40, ys: [R(s), f], labels: [''] }) + dimText(40, R(s) - 10, `${m(h)} m`, 'middle') + `<circle class="fig-hole" cx="${x}" cy="${f}" r="6"/>` + dimText(x, f + 28, 'hinge', 'middle') });
}

export function figTwoLiquidGauge({ h, p: r1, q: r2 }) {
  const [A, B, y] = [120, 340, 60]; const well = (x, s) => rect('fig-water', x - 34, s, 68, 128 - s) + curve('fig-line-ink', [[x - 34, y - 22], [x - 34, 128], [x - 8, 128]]) + curve('fig-line-ink', [[x + 8, 128], [x + 34, 128], [x + 34, y - 22]]);
  return svgFigure({ height: 282, label: `Gauge with two wide wells joined by a narrow U-tube. The heavy liquid at the bottom stands ${h} mm higher in the right tube. Densities ${r1} and ${r2} kilograms per cubic meter.`,
    body: well(A, 72) + well(B, 64) + rect('fig-water', A - 8, 128, 16, 74) + rect('fig-water', B - 8, 128, 16, 26) + rect('fig-soil', A - 8, 202, 16, 30) + rect('fig-soil', B - 8, 154, 16, 78) + rect('fig-soil', A - 8, 232, B - A + 16, 14) + curve('fig-line-ink', [[A - 8, 128], [A - 8, 246], [B + 8, 246], [B + 8, 128]]) + curve('fig-line-ink', [[A + 8, 128], [A + 8, 232], [B - 8, 232], [B - 8, 128]]) + inkText(A, 30, 'gas 1', 'middle') + inkText(B, 30, 'gas 2', 'middle') + line('fig-guide', A + 8, 202, 296, 202) + line('fig-guide', 270, 154, B - 8, 154) + verticalDimension({ x: 280, ys: [154, 202], labels: [`${h} mm`], side: 'left' }) + dimText(B + 46, 110, `${r1} kg/m³`) + dimText(B + 18, 200, `${r2} kg/m³`) });
}

export function figHalfDisc({ a: D, c }) {
  const [x, s] = [230, 44]; const k = Math.min(120 / D, 200 / (D + c)); const t = s + c * k; const Q = D * k; const e = c * k;
  return svgFigure({ height: R(t + Q + 40), label: `Upright half-round plate with its straight edge on top, ${m(c)} m below the water surface. Its radius is ${m(D)} m.`,
    body: rect('fig-water', 40, s, 440, n(e + Q + 14)) + line('fig-line-ink', 40, s, 480, s) + `<path class="fig-member" d="M ${x - Q} ${n(t)} A ${Q} ${Q} 0 0 0 ${x + Q} ${n(t)} Z"/>` + line('fig-line-shear', x - Q, n(t), x + Q, n(t)) + dimText(x, n(t - 10), 'hinge along this edge', 'middle') + `<circle class="fig-ink-fill" cx="${x}" cy="${n(t + Q - 6)}" r="5"/>` + dimText(x + 14, n(t + Q + 10), 'latch') + verticalDimension({ x: 390, ys: [s, R(t), R(t + Q)], labels: [`${m(c)} m`, `${m(D)} m`] }) });
}

export function figMoistBlock({ g, w }) {
  const [x, y, s] = [150, 40, 150];
  return svgFigure({ height: 232, label: `Block of moist soil, one cubic meter, that weighs ${g} kN. Its water content is ${w}%. The voids hold water and air.`,
    body: rect('fig-soil', x, y, s, s) + [0, 1, 2, 3].flatMap((i) => [0, 1, 2, 3].map((j) => `<circle class="fig-stone" cx="${x + 24 + j * 34}" cy="${y + 24 + i * 34}" r="13"/>`)).join('') + rect('fig-hole-open', x, y, s, s) + dimText(x + s + 20, y + 50, '1 m³ in place') + dimText(x + s + 20, y + 78, `${g} kN`) + dimText(x + s + 20, y + 106, `w = ${w}%`) + ground(60, 440, y + s) });
}

export function figSandStates({ a, b, g, w }) {
  const f = 170; const one = (x, h, t1, t2) => rect('fig-soil', x - 45, f - h, 90, h) + rect('fig-hole-open', x - 45, f - h, 90, h) + dimText(x, f + 28, t1, 'middle') + dimText(x, f + 50, t2, 'middle');
  return svgFigure({ height: 236, label: `Three states of one sand: loosest, dry unit weight ${a}; in the fill, moist unit weight ${g} with ${w}% of water; densest, dry unit weight ${b} kilonewtons per cubic meter.`,
    body: one(90, 130, 'loosest, dry', `${a} kN/m³`) + one(250, 112, 'in the fill', `${g} kN/m³, w = ${w}%`) + one(410, 98, 'densest, dry', `${b} kN/m³`) + line('fig-ink', 24, f, 476, f) });
}

export function figDugSand({ w, z, e }) {
  const [t, H] = [40, 190]; const k = H / z; const u = t + w * k; const d = t + e * k;
  return svgFigure({ height: 268, label: `Sand with the water table ${m(w)} m below the ground. Point P is ${m(z)} m below the ground. The top ${m(e)} m of sand will be dug away.`,
    body: rect('fig-soil', 40, t, 310, H + 18) + rect('fig-water', 40, n(u), 310, n(t + H + 18 - u)) + line('fig-line-ink', 40, n(u), 350, n(u)) + rect('fig-hole-open', 40, t, 310, n(d - t)) + ground(40, 350, t) + dimText(195, n((t + d) / 2 + 9), 'dug away later', 'middle') + dimText(56, n(u + 20), 'water table') + `<circle class="fig-ink-fill" cx="195" cy="${t + H}" r="5"/>` + inkText(207, t + H + 6, 'P') + verticalDimension({ x: 366, ys: [t, R(d)], labels: [`${m(e)} m`] }) + verticalDimension({ x: 430, ys: [t, R(t + H)], labels: [`${m(z)} m`] }) + verticalDimension({ x: 20, ys: [t, R(u)], labels: [''] }) + dimText(4, t - 12, `${m(w)} m`) });
}

export function figLongDike({ c, s, h, z }) {
  const [x, y] = [240, 150]; const W = c + 2 * s * h; const k = 360 / W; const [p, q, t] = [(c * k) / 2, (W * k) / 2, Math.max(36, h * k)];
  return svgFigure({ height: 302, label: `Long dike ${m(h)} m high with a crest ${m(c)} m wide and sides of 1 vertical to ${s} horizontal. Point P is in the clay, ${m(z)} m below the ground under the middle of the crest.`,
    body: poly('fig-soil', [[x - q, y], [x - p, y - t], [x + p, y - t], [x + q, y]]) + poly('fig-hole-open', [[x - q, y], [x - p, y - t], [x + p, y - t], [x + q, y]]) + rect('fig-water', 24, y, 432, 110) + line('fig-line-ink', 24, y, 456, y) + dimText(36, y + 98, 'clay') + dimText(448, y + 98, 'depth not to scale', 'end') + `<circle class="fig-ink-fill" cx="${x}" cy="${y + 84}" r="5"/>` + inkText(x + 12, y + 90, 'P') + line('fig-guide', x, n(y - t), x, y + 84) + verticalDimension({ x: x - 40, ys: [y, y + 84], labels: [`${m(z)} m`], side: 'left' }) + dimensionLine({ y: R(y - t - 14), xs: [R(x - p), R(x + p)], above: [`${m(c)} m`], below: '' }) + verticalDimension({ x: 440, ys: [R(y - t), y], labels: [''] }) + dimText(440, R(y - t - 10), `${m(h)} m`, 'middle') + dimText(x, y + 138, `sides 1 vertical to ${s} horizontal`, 'middle') });
}
