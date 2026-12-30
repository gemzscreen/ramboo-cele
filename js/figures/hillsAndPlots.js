// Exam figures: pipeline over a hill, V-shaped ditch, jet from a hole, triaxial cell with back pressure, failure line in a p-q plot, sample that gets shorter, core that dries, two sands with different water levels. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;

export function figHillPipe({ H, z, D }) {
  const [w, b] = [96, 236]; const v = w + 70; const top = 56;
  return svgFigure({ height: 276, label: `Pipe of ${D} mm from an upper reservoir over a hill to a lower reservoir. The hilltop is ${m(z)} m above the upper water surface, and the lower water surface is ${m(H)} m below the upper one.`,
    body: poly('fig-soil', [[104, b], [130, 150], [220, top + 10], [270, top + 10], [350, 200], [376, b]]) + rect('fig-water', 24, w, 82, b - w) + rect('fig-water', 374, v, 122, b - v) + line('fig-line-ink', 24, w, 106, w) + line('fig-line-ink', 374, v, 496, v) + line('fig-ink', 24, b, 496, b) + curve('fig-line-ink', [[84, 172], [128, 146], [218, top], [272, top], [354, 200], [396, 212]]) + `<circle class="fig-ink-fill" cx="246" cy="${top}" r="5"/>` + inkText(246, top - 14, 'S', 'middle') + line('fig-guide', 106, w, 440, w) + verticalDimension({ x: 330, ys: [top, w], labels: [`${m(z)} m`] }) + line('fig-guide', 272, top, 338, top) + verticalDimension({ x: 440, ys: [w, v], labels: [`${m(H)} m`] }) + dimText(240, b + 28, `pipe ${D} mm`, 'middle') });
}

export function figVeeDitch({ z, Q }) {
  const [x, b] = [260, 190]; const h = 110; const w = Math.min(200, h * z); const k = w / z; const y = b - k * 0.72;
  return svgFigure({ height: 240, label: `Ditch with a V-shaped section. Both sides slope 1 vertical to ${z} horizontal. The flow is ${Q} cubic meters per second.`,
    body: poly('fig-water', [[x - z * k * 0.72, y], [x + z * k * 0.72, y], [x, b]]) + curve('fig-line-ink', [[24, b - k], [x - w, b - k], [x, b], [x + w, b - k], [496, b - k]]) + line('fig-ink', n(x - z * k * 0.72), n(y), n(x + z * k * 0.72), n(y)) + dimText(x, n(y - 12), `Q = ${Q} m³/s`, 'middle') + verticalDimension({ x, ys: [R(y), b], labels: ['y'] }) + dimText(x, b + 34, `both sides 1 vertical to ${z} horizontal`, 'middle') });
}

export function figJetHole({ d, h, x, y }) {
  const [a, t, c] = [150, 40, 130]; const o = a + 16; const X = 270; const Y = 104; const pts = Array.from({ length: 21 }, (_, i) => [o + (X * i) / 20, c + Y * (i / 20) ** 2]);
  return svgFigure({ height: 292, label: `Tank with a round hole of ${d} mm in its side, ${m(h)} m below the water surface. The middle of the jet falls ${m(y)} m over a level distance of ${m(x)} m.`,
    body: rect('fig-water', 30, t, a - 30, 214) + line('fig-line-ink', 30, t, a, t) + line('fig-line-ink', a, 24, a, c - 6) + line('fig-line-ink', a, c + 6, a, 254) + line('fig-line-ink', 30, 24, 30, 254) + line('fig-line-ink', 30, 254, a, 254) + line('fig-curve', a, c, o, c) + line('fig-guide', o, c - 4, o, c + Y + 24) + curve('fig-curve', pts) + verticalDimension({ x: 84, ys: [t, c], labels: [`${m(h)} m`] }) + line('fig-guide', 74, c, o + X + 22, c) + verticalDimension({ x: o + X + 14, ys: [c, c + Y], labels: [`${m(y)} m`] }) + dimensionLine({ y: c + Y + 20, xs: [o, o + X], above: [''], below: '' }) + dimText(o + X / 2, c + Y + 46, `${m(x)} m`, 'middle') + dimText(a + 14, c - 14, `hole ${d} mm`) });
}

export function figBackCell({ s3, u, q }) {
  const [x, y, w, h] = [210, 76, 80, 130];
  return svgFigure({ height: 290, label: `Soil sample in a triaxial cell. The cell pressure is ${s3} kPa, the water in the pores of the sample is kept at ${u} kPa, and the added axial stress at failure is ${q} kPa.`,
    body: rect('fig-soil', x, y, w, h) + rect('fig-member', x - 6, y - 12, w + 12, 12) + rect('fig-member', x - 6, y + h, w + 12, 12) + loadArrow(x + w / 2, 20, x + w / 2, y - 13, `+ ${q} kPa`, x + w / 2 + 14, 38) + [y + 30, y + 98].map((v) => loadArrow(x - 60, v, x - 2, v) + loadArrow(x + w + 60, v, x + w + 2, v)).join('') + dimText(x - 70, y + 60, 'cell', 'end') + dimText(x - 70, y + 82, `${s3} kPa`, 'end') + curve('fig-line-ink', [[x + w / 2, y + h + 12], [x + w / 2, y + h + 34], [x + w + 70, y + h + 34]]) + dimText(x + w + 80, y + h + 39, `water ${u} kPa`) });
}

export function figFailureLine({ a, t }) {
  const [x, y] = [70, 216]; const s = Math.tan((t * Math.PI) / 180); const X = 300; const A = y - 26;
  const dots = [90, 170, 250].map((v) => `<circle class="fig-ink-fill" cx="${x + v}" cy="${n(A - v * s)}" r="5"/>`).join('');
  return svgFigure({ height: 268, label: `Plot of half the difference of the principal stresses against half their sum. The failure points lie on a line that meets the upright axis at ${a} kPa and rises at ${t}°.`,
    body: line('fig-ink', x, y, x + X + 30, y) + line('fig-ink', x, y, x, 30) + line('fig-line-shear', x, A, x + X, n(A - X * s)) + dots + line('fig-guide', x, A, x + 150, A) + dimText(x + 158, A + 6, `${t}°`) + dimText(x - 8, A + 6, `${a}`, 'end') + dimText(x + X + 30, y + 26, 'p, kPa', 'end') + dimText(x + 12, 40, 'q, kPa') });
}

export function figShorterSample({ D, H, e, W }) {
  const [x, b] = [190, 232]; const h = 150;
  return svgFigure({ height: 288, label: `Cylinder of sand ${D} mm in diameter and ${H} mm high. An added axial load of ${W} N has made it ${e} mm shorter and a little wider.`,
    body: rect('fig-hole', x - 38, b - h, 76, h) + rect('fig-soil', x - 37, b - h + 1, 74, h - 2) + rect('fig-soil', 330, b - h + 16, 86, h - 16) + rect('fig-hole-open', 330, b - h + 16, 86, h - 16) + rect('fig-member', 324, b - h + 6, 98, 10) + loadArrow(373, 24, 373, b - h + 5, `${W} N`, 386, 42) + line('fig-guide', x + 38, b - h, 326, b - h) + verticalDimension({ x: 126, ys: [b - h, b], labels: [`${H} mm`], side: 'left' }) + dimensionLine({ y: b + 18, xs: [x - 38, x + 38], above: [''], below: '' }) + dimText(x, b + 44, `${D} mm`, 'middle') + dimText(373, b + 30, `${e} mm shorter`, 'middle') + ground(24, 496, b) });
}

export function figDryingCore({ w0, w1, p }) {
  const b = 190; const one = (c, w, h) => rect('fig-soil', c - w / 2, b - h, w, h) + rect('fig-hole-open', c - w / 2, b - h, w, h);
  return svgFigure({ height: 252, label: `Clay core with a water content of ${w0}% before and ${w1}% after some drying. Its volume has become ${p}% smaller.`,
    body: one(140, 96, 140) + one(380, 84, 122) + line('fig-ink', 60, b, 460, b) + loadArrow(214, 110, 306, 110) + dimText(260, 94, `volume −${p}%`, 'middle') + dimText(140, b + 28, `w = ${w0}%`, 'middle') + dimText(380, b + 28, `w = ${w1}%`, 'middle') + dimText(140, b + 52, 'full voids', 'middle') });
}

export function figTwoWaters({ d, a, c, u }) {
  const g = 36; const k = 190 / (d + a + c); const [w, t, b] = [g + d * k, g + (d + a) * k, g + 190]; const l = w + u * k; const e = b + 34;
  return svgFigure({ height: R(e + 20), label: `Sand with its water table ${m(d)} m below the ground, then clay ${m(c)} m thick from a depth of ${m(d + a)} m, then a lower sand. The water in a standpipe in the lower sand stands ${m(u)} m below the water table of the upper sand.`,
    body: rect('fig-soil', 24, g, 336, n(t - g)) + rect('fig-water', 24, n(w), 336, n(t - w)) + rect('fig-wall', 24, n(t), 336, n(b - t)) + rect('fig-soil', 24, b, 336, 34) + ground(24, 360, g) + line('fig-line-ink', 24, n(w), 360, n(w)) + rect('fig-hole', 288, g - 18, 14, n(b + 20 - g + 18)) + rect('fig-water', 290, n(l), 10, n(b + 18 - l)) + inkText(36, n(w - 7), 'sand') + inkText(36, n((t + b) / 2 + 5), 'clay') + inkText(36, b + 23, 'lower sand') + verticalDimension({ x: 388, ys: [g, R(w), R(t), b], labels: [`${m(d)} m`, `${m(a)} m`, `${m(c)} m`] }) + verticalDimension({ x: 262, ys: [R(w), R(l)], labels: [`${m(u)} m`], side: 'left' }) });
}
