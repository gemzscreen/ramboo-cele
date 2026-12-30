// Exam figures: tank of two half-spheres, tank walls held by rods, pipe of wood with hoops, sandbag dike, orifice plate in a pipe, two pipes in a row, cone test for the liquid limit, stressed element below a slope. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;

export function figTwoHalves({ D, h, N }) {
  const [x, c, r] = [200, 176, 72];
  return svgFigure({ height: 288, label: `Round tank of two half-spheres with a diameter of ${m(D)} m, bolted together at mid-height with ${N} bolts and full of water. The water in the open pipe on top stands ${m(h)} m above the top of the tank. The lower half rests on a stand.`,
    body: `<circle class="fig-water" cx="${x}" cy="${c}" r="${r}"/><circle class="fig-hole-open" cx="${x}" cy="${c}" r="${r}"/>` + rect('fig-water', x - 5, 40, 10, c - r - 36) + line('fig-line-ink', x - 6, 28, x - 6, c - r) + line('fig-line-ink', x + 6, 28, x + 6, c - r) + rect('fig-member', x - r - 16, c - 5, 16, 10) + rect('fig-member', x + r, c - 5, 16, 10) + line('fig-guide', x - r, c, x + r, c) + dimText(x + r + 24, c + 5, `${N} bolts`) + poly('fig-wall', [[x - 50, c + 52], [x - 66, 262], [x + 66, 262], [x + 50, c + 52], [x + 30, c + 66], [x, c + r], [x - 30, c + 66]]) + line('fig-guide', x + 8, 40, 410, 40) + line('fig-guide', x + 4, c - r, 410, c - r) + line('fig-guide', x + 60, c + r, 410, c + r) + verticalDimension({ x: 396, ys: [40, c - r, c + r], labels: [`${m(h)} m`, `${m(D)} m`] }) + dimText(x, c - 20, 'water', 'middle') });
}

export function figTankRods({ H, l, u }) {
  const [a, b, t, f] = [120, 330, 40, 220]; const k = (f - t) / H; const [yl, yu] = [R(f - l * k), R(f - u * k)];
  return svgFigure({ height: 252, label: `Section through a long tank full of water, ${m(H)} m deep. Two rows of steel rods tie the walls together, ${m(l)} m and ${m(u)} m above the floor.`,
    body: rect('fig-water', a, t, b - a, f - t) + rect('fig-member', a - 8, t - 12, 8, f - t + 12) + rect('fig-member', b, t - 12, 8, f - t + 12) + rect('fig-wall', a - 30, f, b - a + 60, 12) + line('fig-ink', a, t, b, t) + line('fig-line-ink', a - 14, yl, b + 14, yl) + line('fig-line-ink', a - 14, yu, b + 14, yu) + dimText((a + b) / 2, yu - 8, 'upper rods', 'middle') + dimText((a + b) / 2, yl - 8, 'lower rods', 'middle') + verticalDimension({ x: 76, ys: [t, f], labels: [''] }) + dimText(66, (t + f) / 2 + 5, `${m(H)} m`, 'end') + verticalDimension({ x: 366, ys: [yl, f], labels: [`${m(l)} m`] }) + verticalDimension({ x: 440, ys: [yu, f], labels: [''] }) + dimText(432, yu - 8, `${m(u)} m`, 'middle') });
}

export function figWoodPipe({ D, d }) {
  const [x, y, h] = [40, 60, 100]; let s = ''; for (let i = 1; i < 5; i++) s += line('fig-ink', x, y + (h * i) / 5, x + 250, y + (h * i) / 5);
  return svgFigure({ height: 226, label: `Pipe of wooden boards with an inside diameter of ${D} mm, held together by round steel hoops of ${d} mm.`,
    body: rect('fig-member', x, y, 250, h) + s + [1, 2, 3, 4, 5].map((i) => rect('fig-ink-fill', x + i * 42 - 2, y - 4, 4, h + 8)).join('') + dimensionLine({ y: y + h + 30, xs: [x + 82, x + 124], above: [], below: 'spacing ?' }) + `<circle class="fig-member" cx="400" cy="${y + 50}" r="58"/><circle class="fig-water" cx="400" cy="${y + 50}" r="46"/><circle class="fig-hole-open" cx="400" cy="${y + 50}" r="46"/>` + dimensionLine({ y: y + 50, xs: [354, 446], above: [], below: `${D} mm` }) + dimText(x + 82, 40, `hoops, bar of ${d} mm`, 'middle') + dimText(400, y + 134, 'section', 'middle') });
}

export function figBagDike({ b, B, H, y }) {
  const [x, f] = [150, 210]; const k = Math.min(250 / B, 150 / H); const s = ((B - b) / 2) * k; const t = f - H * k; const w = f - y * k; const e = (s * y) / H; let rows = '';
  for (let i = 1; i < 7; i++) { const z = f - (H * k * i) / 7; const o = (s * i) / 7; rows += line('fig-thin', n(x + o), n(z), n(x + B * k - o), n(z)); }
  return svgFigure({ height: 288, label: `Dike of sandbags, ${m(H)} m high, ${m(b)} m wide at the top and ${m(B)} m at the base, with equal side slopes. Water stands ${m(y)} m deep on its left side.`,
    body: poly('fig-water', [[30, w], [x + e, w], [x, f], [30, f]]) + line('fig-line-ink', 30, n(w), n(x + e), n(w)) + poly('fig-member', [[x, f], [x + s, t], [x + s + b * k, t], [x + B * k, f]]) + rows + rect('fig-wall', 20, f, 460, 12) + verticalDimension({ x: 62, ys: [R(w), f], labels: [`${m(y)} m`] }) + verticalDimension({ x: 430, ys: [R(t), f], labels: [''] }) + dimText(436, n(t - 8), `${m(H)} m`, 'middle') + dimensionLine({ y: f + 32, xs: [x, R(x + B * k)], above: [], below: `${m(B)} m` }) + dimensionLine({ y: R(t - 18), xs: [R(x + s), R(x + s + b * k)], above: [], below: '' }) + dimText(n(x + s + (b * k) / 2), n(t - 26), `${m(b)} m`, 'middle') });
}

export function figPlateMeter({ D, d, G }) {
  const [y, h] = [40, 76]; const o = (h * d) / D / 2; const c = y + h / 2;
  return svgFigure({ height: 262, label: `Water pipe of ${D} mm with a plate that has a round hole of ${d} mm. A mercury gauge is connected before and after the plate and shows a difference of ${G} mm.`,
    body: rect('fig-water', 30, y, 440, h) + line('fig-line-ink', 30, y, 470, y) + line('fig-line-ink', 30, y + h, 470, y + h) + rect('fig-ink-fill', 246, y, 8, n(h / 2 - o)) + rect('fig-ink-fill', 246, n(c + o), 8, n(h / 2 - o)) + loadArrow(60, c, 120, c) + curve('fig-line-ink', [[200, y + h], [200, 230], [300, 230], [300, y + h]]) + `<polyline class="fig-line-shear" stroke-width="7" fill="none" points="200,206 200,230 300,230 300,164"/>` + line('fig-guide', 206, 206, 340, 206) + line('fig-guide', 306, 164, 340, 164) + verticalDimension({ x: 330, ys: [164, 206], labels: [`${G} mm`] }) + dimText(190, 224, 'mercury', 'end') + dimText(420, c + 5, `pipe ${D} mm`, 'middle') + dimText(250, y - 10, `hole ${d} mm`, 'middle') });
}

export function figPipesInRow({ L, D, l, d, h }) {
  const [y, x1, x2, x3] = [150, 100, 250, 400]; const p = 10; const q = Math.max(5, (p * d) / D);
  return svgFigure({ height: 234, label: `Two pipes one after the other between two tanks: ${L} m of ${D} mm, then ${l} m of ${d} mm. The water levels differ by ${m(h)} m.`,
    body: rect('fig-water', 30, 50, 70, 124) + rect('fig-water', 400, 110, 70, 64) + curve('fig-line-ink', [[30, 34], [30, 174], [100, 174], [100, 34]]) + curve('fig-line-ink', [[400, 90], [400, 174], [470, 174], [470, 90]]) + line('fig-ink', 30, 50, 100, 50) + line('fig-ink', 400, 110, 470, 110) + rect('fig-member', x1, y - p, x2 - x1, 2 * p) + rect('fig-member', x2, n(y - q), x3 - x2, n(2 * q)) + line('fig-guide', 100, 50, 364, 50) + line('fig-guide', 346, 110, 400, 110) + verticalDimension({ x: 354, ys: [50, 110], labels: [`${m(h)} m`], side: 'left' }) + dimText(175, y - 18, `${D} mm`, 'middle') + dimText(320, y - 18, `${d} mm`, 'middle') + dimText(175, y + 30, `${L} m`, 'middle') + dimText(320, y + 30, `${l} m`, 'middle') + dimText(250, 216, 'friction factor the same in both', 'middle') });
}

export function figConeTest({ p, w, q, z }) {
  const x = 120;
  return svgFigure({ height: 226, label: `Cone that sinks into a cup of clay. In the first trial it sinks ${m(p)} mm at a water content of ${m(w)}%, in the second trial ${m(q)} mm at ${m(z)}%.`,
    body: rect('fig-member', x - 4, 24, 8, 60) + poly('fig-member', [[x - 22, 84], [x + 22, 84], [x, 142]]) + poly('fig-soil', [[x - 60, 112], [x - 11, 112], [x, 142], [x + 11, 112], [x + 60, 112], [x + 60, 180], [x - 60, 180]]) + curve('fig-line-ink', [[x - 60, 104], [x - 60, 180], [x + 60, 180], [x + 60, 104]]) + verticalDimension({ x: x + 78, ys: [112, 142], labels: [''] }) + dimText(x + 88, 132, 'depth') + dimText(x, 204, 'clay in a cup', 'middle') + dimText(310, 62, 'depth, mm') + dimText(410, 62, 'water, %') + line('fig-ink', 300, 72, 480, 72) + inkText(330, 100, m(p), 'middle') + inkText(440, 100, m(w), 'middle') + inkText(330, 130, m(q), 'middle') + inkText(440, 130, m(z), 'middle') + inkText(330, 160, '20.00', 'middle') + inkText(440, 160, '?', 'middle') });
}

export function figSoilElement({ s, x, t }) {
  const [a, b, w] = [230, 84, 80]; const v = (x1, y1, x2, y2) => loadArrow(x1, y1, x2, y2).replace(/class="fig-load"/, 'class="fig-arrow-v"');
  return svgFigure({ height: 260, label: `Small upright element of sand. The effective stress is ${s} kPa on its level faces and ${x} kPa on its upright faces. A shear stress of ${t} kPa acts on all four faces.`,
    body: rect('fig-soil', a, b, w, w) + rect('fig-hole-open', a, b, w, w) + loadArrow(a + 40, b - 56, a + 40, b - 14) + loadArrow(a + 40, b + w + 56, a + 40, b + w + 14) + loadArrow(a - 70, b + 40, a - 14, b + 40) + loadArrow(a + w + 70, b + 40, a + w + 14, b + 40) + v(a + 10, b - 7, a + w - 6, b - 7) + v(a + w - 10, b + w + 7, a + 6, b + w + 7) + v(a + w + 7, b + 10 + w - 20, a + w + 7, b + 6) + v(a - 7, b + 10, a - 7, b + w - 6) + dimText(a + 54, 40, `${s} kPa`) + dimText(a - 78, b + 45, `${x} kPa`, 'end') + dimText(a + w + 20, b - 6, `shear ${t} kPa`) });
}
