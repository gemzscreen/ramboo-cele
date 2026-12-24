// Exam figures: water between ditches, dam on layered sand, embankment on a clay seam, footing that is pulled up, ball in a hole of a tank floor, row of sand filters, ship propeller, end of a canal. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const many = (k, f) => [...Array(k + 1)].map((_, i) => f(i / k));

export function figDitchRow({ L, N, H, G }) {
  const [a, b, g, y] = [110, 410, 90, 230]; const k = (y - g) / G; const w = y - H * k; const top = Math.min(44, (w - g) * 0.6); const wt = (t) => [a + 14 + (b - a - 28) * t, w - 4 * top * t * (1 - t)];
  return svgFigure({ height: 306, label: `Field between two ditches ${m(L)} m apart, with ${N} mm of rain a day that seeps in, clay ${m(G)} m below the ground and water ${m(H)} m deep in the ditches.`,
    body: rect('fig-soil', 24, g, 472, y - g) + poly('fig-water', [...many(40, wt), [b - 14, y], [a + 14, y]]) + poly('fig-water', [...many(20, (t) => [a - 14 - 72 * t, wt((72 * t) / (b - a - 28))[1]]), [24, y], [a - 14, y]]) + poly('fig-water', [...many(20, (t) => [b + 14 + 72 * t, wt((72 * t) / (b - a - 28))[1]]), [496, y], [b + 14, y]]) + rect('fig-wall', 24, y, 472, 20) + ground(24, 496, g) + [a, b].map((x) => rect('fig-hole', x - 14, g - 4, 28, y - g + 4) + rect('fig-water', x - 14, n(w), 28, n(y - w)) + line('fig-line-ink', x - 14, g, x - 14, y) + line('fig-line-ink', x + 14, g, x + 14, y)).join('') + [0, 1, 2, 3, 4].map((i) => loadArrow(160 + i * 50, 46, 160 + i * 50, 78)).join('') + dimText(260, 34, `rain ${N} mm/day`, 'middle') + dimText(32, y + 15, 'clay') + verticalDimension({ x: 452, ys: [g, y], labels: [`${m(G)} m`] }) + dimText(a - 22, n((w + y) / 2 + 5), `${m(H)} m`, 'end') + dimensionLine({ y: 268, xs: [a, b], above: [''], below: '' }) + dimText(260, 294, `${m(L)} m`, 'middle') });
}

export function figLayeredDam({ B, h, kh, kv }) {
  const y = 130;
  return svgFigure({ height: 270, label: `Concrete dam with a base of ${m(B)} m on sand with a permeability of ${kh} m/day along the layers and ${kv} m/day across them, holding ${m(h)} m of water.`,
    body: rect('fig-soil', 24, y, 472, 90) + [18, 36, 54, 72].map((d) => line('fig-guide', 24, y + d, 496, y + d)).join('') + rect('fig-wall', 24, y + 90, 472, 18) + rect('fig-water', 24, 60, 156, y - 60) + line('fig-line-ink', 24, 60, 180, 60) + poly('fig-member', [[180, 44], [214, 44], [320, y - 14], [320, y + 6], [180, y + 6]]) + ground(320, 496, y) + verticalDimension({ x: 60, ys: [60, y], labels: [`${m(h)} m`] }) + dimensionLine({ y: y + 26, xs: [180, 320], above: [''], below: '' }) + dimText(250, y + 50, `${m(B)} m`, 'middle') + loadArrow(400, y + 45, 456, y + 45) + dimText(392, y + 50, `${kh}`, 'end') + loadArrow(476, y + 20, 476, y + 76) + dimText(466, y + 80, `${kv}`, 'end') + dimText(32, y + 104, 'clay') + dimText(496, y + 130, 'permeability in m/day', 'end') });
}

export function figClaySeam({ H, n: slope, c }) {
  const [x, y] = [210, 200]; const k = Math.min(120 / H, 240 / (slope * H)); const t = y - H * k; const e = x + slope * H * k;
  return svgFigure({ height: 286, label: `Embankment ${m(H)} m high with a side slope of 1 to ${slope}, on a thin level clay seam with a strength of ${c} kPa.`,
    body: poly('fig-soil', [[24, t], [x, t], [e, y], [24, y]]) + line('fig-ink', 24, n(t), x, n(t)) + line('fig-ink', x, n(t), n(e), y) + rect('fig-shear', 24, y, 472, 8) + rect('fig-wall', 24, y + 8, 472, 26) + line('fig-guide', x, n(t), x, y) + verticalDimension({ x: 90, ys: [R(t), y], labels: [`${m(H)} m`] }) + dimText(n((x + e) / 2 + 14), n((t + y) / 2 - 8), `1 to ${slope}`) + dimText(x - 10, n(t - 10), 'edge of the crest', 'end') + dimText(496, y - 10, 'clay seam', 'end') + dimText(32, y + 27, 'firm ground') });
}

export function figPulledFooting({ B, Hs, t }) {
  const [x, g] = [250, 70]; const k = Math.min(150 / (Hs + t), 170 / B); const a = g + Hs * k; const b = a + t * k; const w = (B * k) / 2;
  return svgFigure({ height: 290, label: `Square footing ${m(B)} m wide and ${m(t)} m thick with ${m(Hs)} m of soil above it, pulled up by the leg of a tower.`,
    body: rect('fig-soil', 24, g, 472, n(b - g + 14)) + ground(24, 496, g) + line('fig-guide', n(x - w), g, n(x - w), n(a)) + line('fig-guide', n(x + w), g, n(x + w), n(a)) + rect('fig-member', n(x - w), n(a), n(2 * w), n(b - a)) + rect('fig-member', x - 7, g - 14, 14, n(a - g + 14)) + loadArrow(x, g - 18, x, 14) + inkText(x + 12, 28, 'pull') + verticalDimension({ x: 420, ys: [g, R(a), R(b)], labels: [`${m(Hs)} m`, `${m(t)} m`] }) + dimensionLine({ y: 254, xs: [R(x - w), R(x + w)], above: [''], below: '' }) + dimText(x, 280, `${m(B)} m, square`, 'middle') });
}

export function figBallPlug({ D, d, H }) {
  const [cx, y] = [230, 220]; const r = 58; const a = (r * d) / D; const cy = y - Math.sqrt(r * r - a * a); const top = 50;
  return svgFigure({ height: 306, label: `Ball with a diameter of ${D} mm that closes a round hole of ${d} mm in the floor of a tank, under ${m(H)} m of water.`,
    body: rect('fig-water', 70, top, 320, y - top) + line('fig-line-ink', 70, top, 390, top) + rect('fig-wall', 54, 30, 16, y - 30 + 14) + rect('fig-wall', 390, 30, 16, y - 30 + 14) + rect('fig-wall', 54, y, n(cx - a - 54), 14) + rect('fig-wall', n(cx + a), y, n(406 - cx - a), 14) + circle('fig-member', cx, cy, r) + loadArrow(cx, n(cy - r - 4), cx, 16) + inkText(cx + 12, 36, 'pull') + dimText(cx, n(cy + 5), `${D} mm`, 'middle') + dimensionLine({ y: 264, xs: [R(cx - a), R(cx + a)], above: [''], below: '' }) + dimText(cx, 290, `${d} mm`, 'middle') + verticalDimension({ x: 316, ys: [top, y], labels: [`${m(H)} m`] }) + dimText(306, y + 40, 'air') });
}

export function figFilterRow({ Q, n: count }) {
  const w = Math.min(70, 400 / count - 10); const x0 = 260 - (count * (w + 10) - 10) / 2;
  return svgFigure({ height: 230, label: `Row of ${count} equal sand filters that clean ${Q} million liters of water a day.`,
    body: rect('fig-water', 40, 60, 440, 16) + rect('fig-water', 40, 168, 440, 16) + [...Array(count)].map((_, i) => { const x = x0 + i * (w + 10); return line('fig-dim', n(x + w / 2), 76, n(x + w / 2), 92) + rect('fig-water', n(x), 92, n(w), 22) + rect('fig-soil', n(x), 114, n(w), 38) + curve('fig-line-ink', [[x, 92], [x, 152], [x + w, 152], [x + w, 92]]) + line('fig-dim', n(x + w / 2), 152, n(x + w / 2), 168); }).join('') + loadArrow(28, 40, 74, 40) + dimText(84, 45, `${Q} million liters a day`) + dimText(260, 212, `${count} filters, one of them washed at a time`, 'middle') });
}

export function figPropeller({ V1, V2, D }) {
  const y = 130;
  return svgFigure({ height: 270, label: `Propeller with a diameter of ${m(D)} m. The water comes at ${m(V1)} m/s and leaves at ${m(V2)} m/s, both measured from the ship.`,
    body: poly('fig-water', [[40, y - 72], [160, y - 66], [250, y - 56], [340, y - 46], [480, y - 42], [480, y + 42], [340, y + 46], [250, y + 56], [160, y + 66], [40, y + 72]]) + `<ellipse class="fig-member" cx="250" cy="${y - 28}" rx="7" ry="28"/><ellipse class="fig-member" cx="250" cy="${y + 28}" rx="7" ry="28"/>` + circle('fig-ink-fill', 250, y, 8) + loadArrow(60, y, 118, y) + inkText(60, y - 14, `${m(V1)} m/s`) + loadArrow(376, y, 464, y) + inkText(376, y - 14, `${m(V2)} m/s`) + verticalDimension({ x: 280, ys: [y - 56, y + 56], labels: [''] }) + dimText(250, y + 88, `${m(D)} m in diameter`, 'middle') + dimText(40, 30, 'water ahead of the ship') + dimText(480, 30, 'wake', 'end') });
}

export function figCanalEnd({ b, y: depth }) {
  const [x, f] = [330, 160]; const s = [[24, f - 74], [180, f - 72], [250, f - 66], [x, f - 50], [360, f - 26], [385, f + 14], [402, f + 66]]; const u = [[380, f + 66], [368, f + 40], [350, f + 14], [x, f]];
  return svgFigure({ height: 266, label: `Canal ${m(b)} m wide that ends in a free fall. The water at the edge is ${depth} mm deep.`,
    body: poly('fig-water', [...s, ...u, [24, f]]) + curve('fig-line-ink', s) + rect('fig-wall', 24, f, x - 24, 70) + loadArrow(70, f - 34, 130, f - 34) + verticalDimension({ x: x + 90, ys: [f - 50, f], labels: [`${depth} mm`] }) + line('fig-guide', x, f - 50, x + 90, f - 50) + line('fig-guide', x, f, x + 90, f) + dimText(40, f - 92, `canal ${m(b)} m wide, nearly level`) + dimText(410, f + 62, 'free fall') });
}
