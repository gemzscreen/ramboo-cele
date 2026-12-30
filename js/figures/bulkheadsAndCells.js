// Exam figures: gate held by a cable, end plate of a canal, lean concrete dam, barometer on a mountain, sample in a cell, core weighed twice, wet sample with sand, point load on layered soil. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;

export function figCableGate({ h, y, t }) {
  const [x, f] = [330, 236]; const k = 150 / h; const top = f - h * k; const w = f - y * k; const a = (t * Math.PI) / 180; const L = Math.min(190, 60 / Math.sin(a)); const [ax, ay] = [x - L * Math.cos(a), top - L * Math.sin(a)];
  return svgFigure({ height: 290, label: `Upright gate ${m(h)} m high with a hinge at its foot and water ${m(y)} m deep on its left side. A cable from its top edge rises to the left at ${t}° from the horizontal.`,
    body: rect('fig-water', 24, n(w), x - 24, n(f - w)) + line('fig-line-ink', 24, n(w), x, n(w)) + rect('fig-wall', 24, f, 472, 18) + rect('fig-wall', n(ax - 12), n(ay - 10), 12, n(f - ay + 10)) + line('fig-ink', n(ax), n(ay), x, n(top)) + line('fig-guide', n(x - 110), n(top), x, n(top)) + dimText(n(x - 16), n(top + 18), `${t}°`, 'end') + rect('fig-member', x, n(top), 10, n(f - top)) + `<circle class="fig-hole" cx="${x + 5}" cy="${f}" r="6"/>` + inkText(x + 18, f - 8, 'hinge') + dimText(n((ax + x) / 2 + 12), n((ay + top) / 2 - 8), 'cable') + verticalDimension({ x: 430, ys: [R(top), f], labels: [`${m(h)} m`] }) + verticalDimension({ x: 70, ys: [R(w), f], labels: [`${m(y)} m`] }) });
}

export function figCanalBulkhead({ a, b, h }) {
  const [x, y] = [240, 70]; const k = Math.min(330 / a, 150 / h); const [p, q, d] = [(a * k) / 2, (b * k) / 2, y + h * k];
  return svgFigure({ height: R(d + 66), label: `Trapezoidal plate across the end of a canal, ${m(a)} m wide at the water surface, ${m(b)} m wide at the bottom and ${m(h)} m deep.`,
    body: poly('fig-water', [[x - p, y], [x + p, y], [x + q, d], [x - q, d]]) + curve('fig-ink', [[x - p - 14, y - 12], [x - p, y], [x - q, d], [x + q, d], [x + p, y], [x + p + 14, y - 12]]) + dimensionLine({ y: y - 26, xs: [R(x - p), R(x + p)], above: [`${m(a)} m`], below: '' }) + dimensionLine({ y: R(d + 20), xs: [R(x - q), R(x + q)], above: [''], below: '' }) + dimText(x, R(d + 46), `${m(b)} m`, 'middle') + verticalDimension({ x: R(x + p + 28), ys: [y, R(d)], labels: [`${m(h)} m`] }) + dimText(x, y + 24, 'water surface at this edge', 'middle') });
}

export function figLeanDam({ H }) {
  const [x, y, t] = [200, 220, 50]; const b = 240;
  return svgFigure({ height: 300, label: `Triangular concrete dam ${m(H)} m high with an upright face on the water side. The water stands at the top. The width of the base is not known.`,
    body: rect('fig-water', 24, t, x - 24, y - t) + line('fig-line-ink', 24, t, x, t) + poly('fig-member', [[x, t], [x + b, y], [x, y]]) + rect('fig-wall', 24, y, 472, 16) + verticalDimension({ x: 80, ys: [t, y], labels: [`${m(H)} m`] }) + dimensionLine({ y: 258, xs: [x, x + b], above: [''], below: '' }) + dimText(x + b / 2, 284, 'base = ?', 'middle') + dimText(x - 8, y - 10, 'heel', 'end') + dimText(496, 40, 'not to scale', 'end') + dimText(x + b + 10, y - 10, 'toe') });
}

export function figBarometerHill({ h1, h2 }) {
  const y = 220; const tube = (x, base, h, text, side) => rect('fig-hole', x - 5, base - 74, 10, 74) + rect('fig-ink-fill', x - 4, n(base - h), 8, n(h)) + rect('fig-ink-fill', x - 16, base - 8, 32, 8) + dimText(x + (side === 'end' ? -22 : 22), base - 40, text, side);
  return svgFigure({ height: 262, label: `Mountain with a mercury barometer at its foot that reads ${h1} mm and one at the top that reads ${h2} mm.`,
    body: poly('fig-soil', [[170, y], [250, 150], [300, 106], [370, 106], [430, 160], [496, y]]) + ground(24, 496, y) + tube(110, y, 62, `${h1} mm`, 'end') + tube(335, 106, 62 * (h2 / h1) ** 2, `${h2} mm`, 'start') + line('fig-guide', 200, 106, 300, 106) + verticalDimension({ x: 212, ys: [106, y], labels: ['?'], side: 'left' }) + dimText(110, 250, 'foot', 'middle') + dimText(335, 134, 'top', 'middle') });
}

export function figCellSample({ s3 }) {
  const [x, y] = [220, 78]; const [w, h] = [80, 140];
  return svgFigure({ height: 290, label: `Upright soil sample under a cell pressure of ${s3} kPa on its sides and an axial stress at its ends.`,
    body: rect('fig-soil', x, y, w, h) + rect('fig-member', x - 6, y - 12, w + 12, 12) + rect('fig-member', x - 6, y + h, w + 12, 12) + loadArrow(x + w / 2, 16, x + w / 2, y - 13, 'axial stress', x + w / 2 + 14, 34) + loadArrow(x + w / 2, y + h + 62, x + w / 2, y + h + 13) + [y + 26, y + 70, y + 114].map((v) => loadArrow(x - 64, v, x - 2, v) + loadArrow(x + w + 64, v, x + w + 2, v)).join('') + dimText(x + w + 74, y + 75, `${s3} kPa`) + dimText(x - 74, y + 75, 'cell pressure', 'end') });
}

export function figCoreScales({ M1, M2 }) {
  const y = 150; const one = (x, text, a, b, water) => rect('fig-hole', x - 34, y - 86, 68, 86) + (water ? rect('fig-water', x - 34, y - 86, 68, 86) : '') + [0, 1, 2, 3].flatMap((i) => [0, 1, 2].map((j) => `<circle class="fig-stone" cx="${x - 22 + j * 22}" cy="${y - 75 + i * 21}" r="9"/>`)).join('') + rect('fig-member', x - 60, y, 120, 10) + rect('fig-wall', x - 44, y + 10, 88, 40) + dimText(x, y + 36, text, 'middle') + dimText(x, y + 74, a, 'middle') + dimText(x, y + 96, b, 'middle');
  return svgFigure({ height: 264, label: `The same soil sample weighed twice: ${M1} g with all its voids full of water and ${M2} g after drying in the oven.`,
    body: one(140, `${M1} g`, 'all voids full', 'of water', true) + one(380, `${M2} g`, 'after drying', 'in the oven', false) + loadArrow(224, 100, 296, 100) + dimText(260, 84, 'oven', 'middle') });
}

export function figLimitScale({ PL, LL }) {
  const [a, b, y] = [40, 480, 110]; const x = (w) => a + ((b - a) * w) / 100;
  return svgFigure({ height: 190, label: `Scale of the water content of the fine part of a soil, with the plastic limit at ${PL}% and the liquid limit at ${LL}%.`,
    body: rect('fig-soil', a, y - 34, n(x(PL) - a), 34) + rect('fig-member', n(x(PL)), y - 34, n(x(LL) - x(PL)), 34) + rect('fig-water', n(x(LL)), y - 34, n(b - x(LL)), 34) + line('fig-ink', a, y, b, y) + [0, 20, 40, 60, 80, 100].map((w) => line('fig-dim', n(x(w)), y, n(x(w)), y + 7) + dimText(n(x(w)), y + 26, `${w}`, 'middle')).join('') + line('fig-line-ink', n(x(PL)), y - 50, n(x(PL)), y) + line('fig-line-ink', n(x(LL)), y - 50, n(x(LL)), y) + inkText(n(x(PL) + 4), y - 58, `PL ${PL}%`, 'end') + inkText(n(x(LL) - 4), y - 58, `LL ${LL}%`) + dimText(260, y + 58, 'water content of the fine part, %', 'middle') });
}

export function figLayeredPoint({ Q, z, r }) {
  const [x, g] = [170, 90]; const k = Math.min(140 / z, 220 / r); const [d, e] = [g + z * k, x + r * k];
  return svgFigure({ height: R(d + 74), label: `Load of ${Q} kN on the ground above clay with many thin seams of sand. Point A is ${m(z)} m below the load. Point B is at the same depth, ${m(r)} m to the side.`,
    body: rect('fig-soil', 24, g, 472, n(d - g + 26)) + [0.16, 0.32, 0.48, 0.64, 0.8, 0.96].map((t) => line('fig-guide', 24, n(g + (d - g + 26) * t), 496, n(g + (d - g + 26) * t))).join('') + ground(24, 496, g) + loadArrow(x, 26, x, g - 2, `${Q} kN`, x + 14, 44) + line('fig-line-ink', x, g, x, n(d)) + `<circle class="fig-ink-fill" cx="${x}" cy="${n(d)}" r="5"/><circle class="fig-ink-fill" cx="${n(e)}" cy="${n(d)}" r="5"/>` + inkText(x + 10, n(d - 9), 'A') + inkText(n(e + 10), n(d - 9), 'B') + verticalDimension({ x: 80, ys: [g, R(d)], labels: [`${m(z)} m`], side: 'left' }) + dimensionLine({ y: R(d + 38), xs: [x, R(e)], above: [''], below: '' }) + dimText(R((x + e) / 2), R(d + 64), `${m(r)} m`, 'middle') });
}
