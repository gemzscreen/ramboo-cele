// Exam figures: precast beam on two slings, floor on columns of two heights, long load on a beam, fixed beam with a load, two-hinged arch, shear tab, beam with an end moment, box column. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const pin = (x, y) => poly('fig-member', [[x, y], [x - 12, y + 18], [x + 12, y + 18]]);
const roller = (x, y) => `<circle class="fig-member" cx="${n(x)}" cy="${y + 9}" r="9"/>`;
const arrows = (a, b, k, y1, y2) => Array.from({ length: k }, (_, i) => { const x = R(a + ((b - a) * i) / (k - 1)); return loadArrow(x, y1, x, y2); }).join('');

export function figLiftPoints({ L, a, w }) {
  const [x, y, W] = [50, 130, 400]; const p = (a / L) * W;
  return svgFigure({ height: 226, label: `Precast beam ${m(L)} m long that weighs ${w} kN per meter, lifted by two upright slings, each ${m(a)} m from an end.`,
    body: rect('fig-member', x, y, W, 22) + loadArrow(n(x + p), y - 2, n(x + p), 40) + loadArrow(n(x + W - p), y - 2, n(x + W - p), 40) + dimText(x + W / 2, 60, 'upright slings', 'middle') + dimText(x + W / 2, y - 14, `${w} kN/m`, 'middle') + dimensionLine({ y: y + 48, xs: [x, R(x + p), R(x + W - p), x + W], above: ['', '', ''], below: '' }) + dimText(n(x + p / 2), y + 76, `${m(a)} m`, 'middle') + dimText(n(x + W - p / 2), y + 76, `${m(a)} m`, 'middle') + dimText(x + W / 2, y + 76, `whole length ${m(L)} m`, 'middle') });
}

export function figColumnShares({ H, h, F }) {
  const [t, k] = [70, 150 / H]; const [f, s] = [t + 150, t + h * k]; const col = (x, b) => rect('fig-member', x - 7, t, 14, n(b - t)) + rect('fig-wall', x - 24, n(b), 48, 12);
  return svgFigure({ height: 274, label: `Stiff floor on three equal columns with fixed ends. Two columns are ${m(H)} m high, the right one stands on a wall and is only ${m(h)} m high. A horizontal force of ${F} kN acts on the floor.`,
    body: col(120, f) + col(240, f) + rect('fig-wall', 336, n(s), 48, n(f + 12 - s)) + col(360, s) + rect('fig-member', 90, t - 18, 300, 18) + loadArrow(24, t - 9, 88, t - 9, `${F} kN`, 24, t - 26) + verticalDimension({ x: 60, ys: [t, f], labels: [''] }) + dimText(54, f + 30, `${m(H)} m`, 'middle') + verticalDimension({ x: 420, ys: [t, R(s)], labels: [`${m(h)} m`] }) + dimText(240, t - 30, 'stiff floor', 'middle') });
}

export function figLongTrain({ L, a, s, w }) {
  const [x, y, W] = [50, 110, 400]; const k = W / L; const c = a * k; const l = s * k; const o = W - l - 12;
  return svgFigure({ height: 216, label: `Simple beam with a span of ${m(L)} m. A load of ${w} kN per meter, ${m(s)} m long, can stand anywhere on it. Section C is ${m(a)} m from the left support.`,
    body: rect('fig-member', x, y, W, 12) + pin(x, y + 12) + roller(x + W, y + 12) + rect('fig-soil', n(x + o), y - 40, n(l), 24) + arrows(x + o + 4, x + o + l - 4, 5, y - 16, y - 1) + dimText(n(x + o + l / 2), y - 50, `${w} kN/m on ${m(s)} m`, 'middle') + line('fig-guide', n(x + c), y - 14, n(x + c), y + 34) + inkText(n(x + c + 8), y + 32, 'C') + dimensionLine({ y: y + 52, xs: [x, R(x + c), x + W], above: ['', ''], below: '' }) + dimText(n(x + c / 2), y + 78, `${m(a)} m`, 'middle') + dimText(n(x + (c + W) / 2), y + 78, `${m(L - a)} m`, 'middle') });
}

export function figOffCenter({ L, a, P }) {
  const [x, y, W] = [60, 90, 380]; const c = (a / L) * W;
  return svgFigure({ height: 184, label: `Beam fixed at both ends A and B with a span of ${m(L)} m. A load of ${P} kN stands ${m(a)} m from A.`,
    body: rect('fig-wall', x - 18, y - 28, 18, 68) + rect('fig-wall', x + W, y - 28, 18, 68) + rect('fig-member', x, y, W, 12) + loadArrow(n(x + c), 32, n(x + c), y - 1, `${P} kN`, n(x + c + 12), 46) + inkText(x - 9, y - 36, 'A', 'middle') + inkText(x + W + 9, y - 36, 'B', 'middle') + dimensionLine({ y: y + 48, xs: [x, R(x + c), x + W], above: ['', ''], below: '' }) + dimText(n(x + c / 2), y + 74, `${m(a)} m`, 'middle') + dimText(n(x + (c + W) / 2), y + 74, `${m(L - a)} m`, 'middle') });
}

export function figTwoHingeArch({ L, h, a, P }) {
  const [x, y, W] = [60, 200, 380]; const H = Math.max(70, Math.min(130, (h * W) / L)); const f = (q) => y - 4 * H * q * (1 - q); const pts = Array.from({ length: 41 }, (_, i) => [x + (W * i) / 40, f(i / 40)]); const q = a / L; const c = x + W * q;
  return svgFigure({ height: 264, label: `Parabolic arch with hinges at its feet A and B, span ${m(L)} m and rise ${m(h)} m. A load of ${P} kN stands ${m(a)} m from A.`,
    body: curve('fig-line-ink', pts) + pin(x, y) + pin(x + W, y) + inkText(x - 16, y + 6, 'A', 'end') + inkText(x + W + 16, y + 6, 'B') + loadArrow(n(c), n(f(q) - 48), n(c), n(f(q) - 3), `${P} kN`, n(c - 10), n(f(q) - 34), 'end') + line('fig-guide', x, y, x + W, y) + line('fig-guide', n(c), n(f(q)), n(c), y + 34) + verticalDimension({ x: x + W / 2 + 10, ys: [R(y - H), y], labels: [`${m(h)} m`] }) + dimensionLine({ y: y + 34, xs: [x, R(c), x + W], above: ['', ''], below: '' }) + dimText(n((x + c) / 2), y + 58, `${m(a)} m`, 'middle') + dimText(n((c + x + W) / 2), y + 58, `${m(L - a)} m`, 'middle') });
}

export function figShearTab({ N, t, d }) {
  const k = 34; const h = (N - 1) * k + 2 * 20; const y = 34; const x = 170;
  return svgFigure({ height: R(y + h + 46), label: `Plate welded upright to a column and bolted to the web of a beam with ${N} bolts of ${d} mm in one upright row. The plate is ${t} mm thick, the bolts are 75 mm apart and 40 mm from its ends.`,
    body: rect('fig-wall', x - 34, 16, 34, h + 36) + rect('fig-soil', x + 14, 20, 200, h + 28) + rect('fig-member', x, y, 84, h) + Array.from({ length: N }, (_, i) => `<circle class="fig-ink-fill" cx="${x + 52}" cy="${y + 20 + i * k}" r="6"/>`).join('') + inkText(x - 42, y + h / 2, 'column', 'end') + dimText(x + 150, y + h / 2 + 5, 'beam', 'middle') + verticalDimension({ x: 408, ys: [y, y + 20, y + 20 + k], labels: ['40 mm', '75 mm'] }) + dimText(x + 40, y + h + 36, `plate ${t} mm, bolts ${d} mm`, 'middle') });
}

export function figEndMomentBeam({ L, w, M }) {
  const [x, y, W] = [80, 100, 340];
  return svgFigure({ height: 196, label: `Beam of ${m(L)} m between two braced supports with a load of ${w} kN per meter. At the left support a moment of ${M} kilonewton meters acts from the next span.`,
    body: rect('fig-member', x, y, W, 12) + pin(x, y + 12) + roller(x + W, y + 12) + arrows(x, x + W, 9, y - 36, y - 1) + line('fig-ink', x, y - 36, x + W, y - 36) + dimText(x + W / 2, y - 46, `${w} kN/m`, 'middle') + `<path class="fig-ink" fill="none" d="M ${x - 14} ${y + 34} A 28 28 0 0 1 ${x - 14} ${y - 22}"/>` + poly('fig-ink-fill', [[x - 5, y + 35], [x - 17, y + 40], [x - 16, y + 27]]) + dimText(x + 4, 34, `${M} kN·m`, 'middle') + dimensionLine({ y: y + 54, xs: [x, x + W], above: [''], below: '' }) + dimText(x + W / 2, y + 80, `${m(L)} m`, 'middle') });
}

export function figBoxColumn({ B, t }) {
  const [x, y, W] = [170, 30, 160]; const k = Math.max(9, (t * W) / B);
  return svgFigure({ height: 250, label: `Square box section welded from four plates, ${B} mm on each outer side, with walls ${t} mm thick.`,
    body: rect('fig-member', x, y, W, W) + rect('fig-hole', n(x + k), n(y + k), n(W - 2 * k), n(W - 2 * k)) + dimensionLine({ y: y + W + 20, xs: [x, x + W], above: [''], below: '' }) + dimText(x + W / 2, y + W + 46, `${B} mm`, 'middle') + verticalDimension({ x: x + W + 26, ys: [y, y + W], labels: [`${B} mm`] }) + dimText(x + W / 2, y + W / 2 + 5, `walls ${t} mm`, 'middle') });
}
