// Exam figures: ring under a tank, solar panels in the wind, steel tie with a floor, disk brake, truss with camber, beam with an opening, post with two axes, footing that turns. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const many = (k, f) => [...Array(k + 1)].map((_, i) => f(i / k));
const span = (y, x1, x2, text) => dimensionLine({ y: R(y), xs: [R(x1), R(x2)], above: [''], below: '' }) + dimText(n((x1 + x2) / 2), n(y + 26), text, 'middle');

const arrows = (a, b, k, y1, y2) => many(k, (t) => loadArrow(n(a + (b - a) * t), y1, n(a + (b - a) * t), y2)).join('');

export function figRingWall({ D, H, gl, b, h, w }) {
  const [x1, x2, y] = [130, 430, 176]; const rw = 26; const rh = 54;
  return svgFigure({ height: 306, label: `Section of a steel tank ${D} m in diameter with ${m(H)} m of liquid on compacted fill, inside a concrete ring ${m(b)} m wide and ${m(h)} m high. The shell brings ${w} kN/m.`,
    body: rect('fig-soil', 40, y + 14, 480, 104) + rect('fig-wall', x1, 62, x2 - x1, y - 62) + line('fig-ink', x1, 30, x1, y) + line('fig-ink', x2, 30, x2, y) + line('fig-ink', x1, y, x2, y) + line('fig-ink', x1, 30, 280, 14) + line('fig-ink', 280, 14, x2, 30) + rect('fig-soil', x1 + rw / 2, y, x2 - x1 - rw, rh) + rect('fig-member', x1 - rw / 2, y, rw, rh) + rect('fig-member', x2 - rw / 2, y, rw, rh) + inkText(280, 122, `${gl} kN/m³`, 'middle') + inkText(280, y + 34, 'fill', 'middle')
      + verticalDimension({ x: 96, ys: [62, y], labels: [`${m(H)} m`], side: 'left' }) + verticalDimension({ x: 466, ys: [y, y + rh], labels: [`${m(h)} m`] }) + dimText(476, y - 22, `shell ${w} kN/m`) + dimText(100, y + 34, `${m(b)} m`, 'end') + span(y + rh + 24, x1 + rw / 2, x2 - rw / 2, `${D} m inside`) });
}

export function figSolarWind({ a, t, W, V }) {
  const q = (t * Math.PI) / 180; const [cx, cy] = [290, 104]; const h = 140; const at = (s, u = 0) => [cx + s * Math.cos(q) + u * Math.sin(q), cy - s * Math.sin(q) + u * Math.cos(q)]; const g = 232; const p1 = at(-70, 5); const p2 = at(70, 5);
  return svgFigure({ height: 280, label: `Side view of solar panels ${m(a)} m long along a slope of ${t} degrees, on posts, open on all sides. The weight is ${W} kN and the wind speed ${V} m/s.`,
    body: ground(100, 480, g) + line('fig-ink', n(p1[0]), n(p1[1]), n(p1[0]), g) + line('fig-ink', n(p2[0]), n(p2[1]), n(p2[0]), g) + poly('fig-member', [at(-h, -5), at(h, -5), at(h, 5), at(-h, 5)]) + rect('fig-wall', n(p1[0] - 16), g - 8, 32, 8) + rect('fig-wall', n(p2[0] - 16), g - 8, 32, 8) + [0, 1, 2].map((i) => loadArrow(462, 146 + i * 28, 404, 146 + i * 28)).join('') + dimText(472, 178, `wind ${V} m/s`) + dimText(290, 26, `${m(a)} m along the slope, tilt ${t}°`, 'middle') + inkText(290, 178, `weight ${W} kN`, 'middle') + dimText(290, 268, 'anchors under the posts', 'middle') });
}

export function figTieBeam({ L, P, w }) {
  const [x1, x2, y] = [130, 470, 100];
  return svgFigure({ height: 196, label: `Steel tie of ${m(L)} m between pins, with a tension of ${P} kN and a load of ${w} kN/m across it.`,
    body: rect('fig-member', x1, y, x2 - x1, 26) + line('fig-thin', x1, y + 5, x2, y + 5) + line('fig-thin', x1, y + 21, x2, y + 21) + arrows(x1 + 6, x2 - 6, 8, 46, y - 3) + line('fig-ink', x1, 46, x2, 46) + inkText(300, 32, `${w} kN/m`, 'middle') + circle('fig-hole-open', x1 + 10, y + 13, 5) + circle('fig-hole-open', x2 - 10, y + 13, 5) + loadArrow(x1 - 4, y + 13, x1 - 62, y + 13) + loadArrow(x2 + 4, y + 13, x2 + 62, y + 13) + inkText(x1 - 34, y - 4, `${P} kN`, 'middle') + inkText(x2 + 36, y - 4, `${P} kN`, 'middle') + span(y + 54, x1 + 10, x2 - 10, `${m(L)} m`) });
}

export function figDiskBrake({ R: out, r: inn, d, P }) {
  const k = 88 / Math.max(out, 0.92 * d); const [x, y] = [150, 120]; const [a, b] = [370, 120]; const e = out * k + 12; const pad = b - ((out + inn) * k) / 2;
  return svgFigure({ height: 284, label: `Disk brake seen from the front and from the side. The lining is a ring with radii of ${inn} mm and ${out} mm. Springs press with ${P} kN on each face, and the rope runs on a drum at a radius of ${d} mm.`,
    body: circle('fig-member', x, y, e) + circle('fig-wall', x, y, out * k) + circle('fig-member', x, y, inn * k) + circle('fig-ink-fill', x, y, 5) + line('fig-ink', x, y, n(x + out * k * 0.8), n(y - out * k * 0.6)) + line('fig-ink', x, y, n(x - inn * k * 0.8), n(y + inn * k * 0.6)) + dimText(x, 246, 'lining radii:', 'middle') + dimText(x, 270, `${inn} mm and ${out} mm`, 'middle')
      + rect('fig-member', a - 7, n(b - e), 14, n(2 * e)) + [-1, 1].map((s) => rect('fig-wall', s < 0 ? a - 19 : a + 7, n(b - out * k), 12, n((out - inn) * k)) + rect('fig-wall', s < 0 ? a - 19 : a + 7, n(b + inn * k), 12, n((out - inn) * k))).join('') + rect('fig-member', a + 7, b - 8, 103, 16) + rect('fig-member', a + 110, n(b - d * k), 64, n(2 * d * k)) + inkText(a + 142, b + 6, 'drum', 'middle')
      + loadArrow(a - 70, n(pad), a - 22, R(pad)) + loadArrow(a + 70, n(pad), a + 22, R(pad)) + inkText(a - 46, n(pad - 14), `${P} kN`, 'middle') + inkText(a + 60, n(pad - 14), `${P} kN`, 'middle') + line('fig-ink', a + 162, n(b + d * k), a + 162, 236) + dimText(a + 142, 262, `rope at radius ${d} mm`, 'middle') });
}

export function figCamberTruss({ a, h, P }) {
  const k = Math.min(38, 120 / h, 215 / a); const [x, y] = [300, 186]; const w = a * k; const t = y - h * k;
  return svgFigure({ height: 292, label: `Truss with a tie of twice ${m(a)} m, two top chords that meet ${m(h)} m above it, and a middle rod. A load of ${P} kN hangs from the lower middle joint.`,
    body: line('fig-ink', n(x - w), y, n(x + w), y) + line('fig-ink', n(x - w), y, x, n(t)) + line('fig-ink', n(x + w), y, x, n(t)) + line('fig-ink', x, n(t), x, y) + [[x - w, y], [x + w, y], [x, t], [x, y]].map((p) => circle('fig-hole-open', p[0], p[1], 5)).join('') + poly('fig-wall', [[x - w, y + 5], [x - w - 12, y + 24], [x - w + 12, y + 24]]) + circle('fig-wall', x + w, y + 14, 9) + ground(R(x - w - 26), R(x - w + 26), y + 24) + ground(R(x + w - 26), R(x + w + 26), y + 24)
      + loadArrow(x, y + 8, x, y + 48) + inkText(x + 12, y + 44, `${P} kN`) + verticalDimension({ x: R(x + w + 40), ys: [R(t), y], labels: [`${m(h)} m`] }) + line('fig-guide', x + 6, n(t), n(x + w + 44), n(t)) + dimensionLine({ y: y + 66, xs: [R(x - w), x, R(x + w)], above: ['', ''], below: '' }) + dimText(n(x - w / 2), y + 92, `${m(a)} m`, 'middle') + dimText(n(x + w / 2), y + 92, `${m(a)} m`, 'middle') });
}

export function figWebOpening({ M, V, z, L }) {
  const [y, h] = [60, 124]; const c = 26; const [a, b] = [225, 375];
  return svgFigure({ height: 260, label: `Part of a concrete beam with an opening ${m(L)} m long. The chords above and below it have their centers ${m(z)} m apart. At the middle of the opening the moment is ${M} kN·m and the shear ${V} kN.`,
    body: rect('fig-member', 70, y, 460, h) + rect('fig-hole', a, y + c, b - a, h - 2 * c) + line('fig-guide', 80, y + c / 2, 560, y + c / 2) + line('fig-guide', 80, y + h - c / 2, 560, y + h - c / 2) + inkText(300, y + h / 2 + 6, `${M} kN·m, ${V} kN`, 'middle') + verticalDimension({ x: 556, ys: [y + c / 2, y + h - c / 2], labels: [`${m(z)} m`] }) + dimText(300, y - 14, 'top chord', 'middle') + span(y + h + 26, a, b, `${m(L)} m`) });
}

export function figTwoAxes({ L }) {
  const [t, g] = [44, 216]; const post = (x) => rect('fig-member', x - 7, t, 14, g - t);
  return svgFigure({ height: 288, label: `Steel post ${m(L)} m high, seen in two directions. Across the shed it is fixed at the base and free at the top. Along the shed the top is held and the base is a pin.`,
    body: post(150) + rect('fig-wall', 120, g, 60, 14) + ground(100, 200, g + 14) + curve('fig-guide', many(20, (s) => [150 + 46 * (1 - Math.cos((Math.PI * s) / 2)), g - (g - t) * s])) + loadArrow(150, 4, 150, t - 3) + dimText(206, t + 30, 'free') + dimText(150, 270, 'across the shed', 'middle')
      + post(430) + poly('fig-wall', [[430, g], [416, g + 14], [444, g + 14]]) + ground(380, 480, g + 14) + curve('fig-guide', many(20, (s) => [430 + 34 * Math.sin(Math.PI * s), g - (g - t) * s])) + rect('fig-wall', 350, t, 73, 12) + rect('fig-wall', 437, t, 73, 12) + loadArrow(430, 4, 430, t - 3) + dimText(516, t + 11, 'held') + dimText(430, 270, 'along the shed', 'middle') + verticalDimension({ x: 290, ys: [t, g], labels: [`${m(L)} m`] }) + line('fig-guide', 162, t, 294, t) + line('fig-guide', 182, g, 294, g) });
}

export function figFootingTilt({ L, W, P, M, H }) {
  const w = 34 * L; const [x, y] = [300, 214];
  return svgFigure({ height: 306, label: `Column on a footing ${m(L)} m long and ${m(W)} m wide. At the bottom there are a load of ${P} kN and a moment of ${M} kN·m. The column top is ${m(H)} m above the bottom.`,
    body: rect('fig-soil', 70, y - 26, 460, 70) + rect('fig-member', x - 9, 64, 18, y - 90) + rect('fig-member', n(x - w), y - 26, n(2 * w), 26) + ground(70, R(x - w), y - 26) + ground(R(x + w), 530, y - 26) + many(8, (t) => { const a = x - w + 8 + (2 * w - 16) * t; return curve('fig-ink-line', many(6, (s) => [a + (s === 0 || s === 1 ? 0 : (Math.round(s * 6) % 2 ? 5 : -5)), y + 30 * s])); }).join('') + line('fig-ink', n(x - w), y + 30, n(x + w), y + 30)
      + loadArrow(x, 22, x, 61) + inkText(x + 24, 124, `${P} kN and ${M} kN·m`) + dimText(x + 24, 148, 'at the bottom of the footing') + verticalDimension({ x: 118, ys: [64, y], labels: [`${m(H)} m`], side: 'left' }) + line('fig-guide', 114, 64, x - 9, 64) + line('fig-guide', 114, y, n(x - w), y) + span(y + 50, x - w, x + w, `${m(L)} m`) });
}
