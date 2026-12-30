// Exam figures: beam with top and bottom bars, slab on a column, square tied column, trapezoidal beam, sloping stirrups, I-section with shear and moment, stepped shaft with two gears, beam with a loaded overhang. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const dots = (xs, y, r = 7) => xs.map((x) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`).join('');
const pin = (x, y) => poly('fig-member', [[x, y], [x - 12, y + 18], [x + 12, y + 18]]);
const roller = (x, y) => `<circle class="fig-member" cx="${x}" cy="${y + 9}" r="9"/>`;

export function figTwoSteels({ b, d, dp }) {
  const [x, y] = [200, 30]; const k = 180 / d; const w = Math.max(100, Math.min(170, b * k)); const h = d * k + 26;
  return svgFigure({ height: 288, label: `Rectangular concrete beam ${b} mm wide with bars at the bottom, ${d} mm below the top, and bars at the top, ${dp} mm below the top.`,
    body: rect('fig-member', x, y, n(w), n(h)) + dots([x + 20, x + w / 2, x + w - 20], y + d * k) + dots([x + 20, x + w - 20], y + dp * k, 6) + verticalDimension({ x: R(x + w + 30), ys: [y, R(y + d * k)], labels: [`${d} mm`] }) + verticalDimension({ x: x - 26, ys: [y, R(y + dp * k)], labels: [`${dp} mm`], side: 'left' }) + dimensionLine({ y: R(y + h + 18), xs: [x, R(x + w)], above: [''], below: '' }) + dimText(n(x + w / 2), R(y + h + 44), `${b} mm`, 'middle') });
}

export function figSlabPunch({ L, c, d }) {
  const [x, y] = [250, 80]; const w = Math.max(44, Math.min(70, c / 8));
  return svgFigure({ height: 250, label: `Flat slab without beams on a square column of ${c} mm. The effective depth of the slab is ${d} mm. The panels are ${m(L)} m by ${m(L)} m.`,
    body: rect('fig-member', 40, y, 420, 40) + rect('fig-member', n(x - w / 2), y + 40, n(w), 74) + [70, 130, 190, 250, 310, 370, 430].map((v) => loadArrow(v, 36, v, y - 2)).join('') + line('fig-bar', 44, y + 7, 456, y + 7) + verticalDimension({ x: 480, ys: [y + 7, y + 40], labels: [''] }) + dimText(496, y + 60, `d = ${d} mm`, 'end') + dimensionLine({ y: y + 132, xs: [R(x - w / 2), R(x + w / 2)], above: [''], below: '' }) + dimText(x, y + 158, `column ${c} × ${c} mm`, 'middle') + dimText(130, y + 92, `panels ${m(L)} × ${m(L)} m`, 'middle') + dimText(250, 24, 'uniform load', 'middle') });
}

export function figTiedSquare({ h }) {
  const [x, y, w] = [180, 30, 170]; const p = [x + 26, x + w / 2, x + w - 26]; const q = [y + 26, y + w / 2, y + w - 26];
  return svgFigure({ height: 262, label: `Square column with one round of ties and bars along all four sides. The side chosen at last is ${h} mm.`,
    body: rect('fig-member', x, y, w, w) + rect('fig-tie', x + 14, y + 14, w - 28, w - 28, 8) + dots(p, q[0]) + dots([p[0], p[2]], q[1]) + dots(p, q[2]) + dimensionLine({ y: y + w + 20, xs: [x, x + w], above: [''], below: '' }) + dimText(x + w / 2, y + w + 46, 'side = ?', 'middle') });
}

export function figTrapBeam({ t, b, h, d }) {
  const [x, y] = [240, 34]; const k = Math.min(180 / h, 220 / b); const [p, q, z] = [(t * k) / 2, (b * k) / 2, y + h * k]; const e = y + d * k;
  return svgFigure({ height: R(z + 60), label: `Concrete beam with a trapezoidal section, ${t} mm wide at the top, ${b} mm wide at the bottom and ${h} mm deep. The bars are ${d} mm below the top.`,
    body: poly('fig-member', [[x - p, y], [x + p, y], [x + q, z], [x - q, z]]) + dots([x - q * 0.6, x, x + q * 0.6], e) + dimensionLine({ y: y - 14, xs: [R(x - p), R(x + p)], above: [''], below: '' }) + dimText(n(x + p + 12), y - 8, `${t} mm`) + verticalDimension({ x: R(x + q + 26), ys: [y, R(e)], labels: [`${d} mm`] }) + verticalDimension({ x: R(x - q - 26), ys: [y, R(z)], labels: [`${h} mm`], side: 'left' }) + dimensionLine({ y: R(z + 18), xs: [R(x - q), R(x + q)], above: [''], below: '' }) + dimText(x, R(z + 44), `${b} mm`, 'middle') });
}

export function figSlopedStirrups({ d, s, a }) {
  const [x, y, w, h] = [70, 50, 360, 120]; const t = (a * Math.PI) / 180; const g = (h - 24) / Math.tan(t); const p = 62; const bars = [0, 1, 2, 3, 4].map((i) => [x + 18 + i * p, y + h - 12]).filter(([u]) => u + g < x + w - 8);
  return svgFigure({ height: 246, label: `Side of a concrete beam with stirrups that slope at ${a}° from the axis, ${s} mm apart along the beam. The effective depth is ${d} mm.`,
    body: rect('fig-member', x, y, w, h) + line('fig-bar', x + 6, y + h - 12, x + w - 6, y + h - 12) + bars.map(([u, v]) => line('fig-line-shear', n(u), v, n(u + g), y + 12)).join('') + `<path class="fig-guide-arc" d="M ${n(bars[0][0] + 34)} ${bars[0][1]} A 34 34 0 0 0 ${n(bars[0][0] + 34 * Math.cos(t))} ${n(bars[0][1] - 34 * Math.sin(t))}"/>` + dimensionLine({ y: y + h + 22, xs: [x + 18, x + 18 + p], above: [''], below: '' }) + dimText(x + 18 + p / 2, y + h + 48, `${s} mm`, 'middle') + dimText(x + 150, y + h + 48, `stirrups at ${a}° to the axis`) + verticalDimension({ x: x + w + 18, ys: [y, y + h - 12], labels: [''] }) + pin(x + w - 16, y + h) + dimText(x + w + 60, y - 12, `d = ${d} mm`, 'end') });
}

export function figWebJunction({ b, t: tf, h, w: tw }) {
  const [x, y, H] = [250, 30, 180]; const W = Math.max(110, Math.min(190, (b * H) / h)); const f = Math.max(14, (tf * H) / h); const v = Math.max(9, (tw * H) / h);
  return svgFigure({ height: 274, label: `Symmetrical I-section ${h} mm deep with flanges ${b} mm by ${tf} mm and a web ${tw} mm thick. Point J is in the web just below the top flange.`,
    body: rect('fig-member', n(x - W / 2), y, n(W), n(f)) + rect('fig-member', n(x - W / 2), n(y + H - f), n(W), n(f)) + rect('fig-member', n(x - v / 2), n(y + f), n(v), n(H - 2 * f)) + dots([x], y + f + 3, 5) + inkText(x + 18, n(y + f + 20), 'J') + verticalDimension({ x: R(x + W / 2 + 24), ys: [y, y + H], labels: [`${h} mm`] }) + dimensionLine({ y: y + H + 18, xs: [R(x - W / 2), R(x + W / 2)], above: [''], below: '' }) + dimText(x, y + H + 44, `${b} mm`, 'middle') + dimText(n(x - W / 2 - 12), y + 14, `flange ${tf} mm`, 'end') + dimText(n(x - v / 2 - 10), y + H / 2 + 5, `web ${tw} mm`, 'end') });
}

export function figGearShaft({ T1, T2, D1, D2, L1, L2 }) {
  const [x, c] = [80, 110]; const k = 340 / (L1 + L2); const [p, q] = [x + L1 * k, x + 340]; const u = 26; const v = Math.max(9, (u * D2) / D1);
  return svgFigure({ height: 238, label: `Shaft driven by a motor at its left end. The first part is ${D1} mm in diameter and ${m(L1)} m long and ends at gear 1, which takes ${T1} newton meters. The second part is ${D2} mm in diameter and ${m(L2)} m long and ends at gear 2, which takes ${T2} newton meters.`,
    body: rect('fig-wall', x - 56, c - 34, 56, 68) + inkText(x - 28, c + 6, 'motor', 'middle') + rect('fig-member', x, n(c - u / 2), n(p - x), u) + rect('fig-member', n(p), n(c - v / 2), n(q - p), n(v)) + rect('fig-wall', n(p - 8), c - 46, 16, 92) + rect('fig-wall', q - 8, c - 34, 16, 68) + dimText(n(p), c - 68, `gear 1: ${T1} N·m`, 'middle') + dimText(496, c - 40, `gear 2: ${T2} N·m`, 'end') + dimText(n((x + p) / 2), c - 22, `${D1} mm`, 'middle') + dimText(n((p + q) / 2), c - 16, `${D2} mm`, 'middle') + dimensionLine({ y: c + 68, xs: [x, R(p), q], above: ['', ''], below: '' }) + dimText(n((x + p) / 2), c + 94, `${m(L1)} m`, 'middle') + dimText(n((p + q) / 2), c + 94, `${m(L2)} m`, 'middle') });
}

export function figOverhangTip({ L, a, P }) {
  const [x, y] = [56, 100]; const k = 380 / (L + a); const [b, e] = [x + L * k, x + 380];
  return svgFigure({ height: 204, label: `Steel beam on supports A and B, ${m(L)} m apart, that sticks out ${m(a)} m past B. A load of ${P} kN stands at its free end C.`,
    body: rect('fig-member', x, y - 12, 380, 12) + pin(x, y) + roller(R(b), y) + loadArrow(e - 2, 30, e - 2, y - 13, `${P} kN`, e - 14, 44, 'end') + inkText(x - 18, y + 16, 'A', 'end') + inkText(n(b + 16), y + 18, 'B') + inkText(e + 8, y, 'C') + dimensionLine({ y: 152, xs: [x, R(b), e], above: ['', ''], below: '' }) + dimText(n((x + b) / 2), 178, `${m(L)} m`, 'middle') + dimText(n((b + e) / 2), 178, `${m(a)} m`, 'middle') });
}
