// Exam figures: frame for the cantilever method, beam with a hinge, three-bar truss, composite beam, flange splice, fixed plate beam, column section, crate. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const dot = (x, y, r = 5) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const ring = (x, y, r = 6) => `<circle class="fig-member" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const wall = (x, y1, y2, side) => line('fig-line-ink', x, y1, x, y2) + Array.from({ length: Math.floor((y2 - y1) / 12) }, (_, i) => line('fig-thin', x, y1 + 12 * i + 12, x + 9 * side, y1 + 12 * i + 3)).join('');
const udl = (x1, x2, y) => line('fig-ink', n(x1), y - 24, n(x2), y - 24) + Array.from({ length: Math.max(3, Math.round((x2 - x1) / 34)) + 1 }, (_, i, k = Math.max(3, Math.round((x2 - x1) / 34))) => loadArrow(x1 + ((x2 - x1) * i) / k, y - 24, x1 + ((x2 - x1) * i) / k, y - 2)).join('');

export function figCantileverFrame({ H, h, a, b }) {
  const k = 330 / (a + b); const [x1, x3] = [140, 470]; const x2 = x1 + a * k; const [t, e] = [70, 220];
  return svgFigure({ height: 290, label: `Frame of one story ${m(h)} m high with bays of ${m(a)} and ${m(b)} m and a side force of ${H} kN.`,
    body: ground(110, 500, e) + [x1, x2, x3].map((x) => line('fig-line-ink', n(x), t, n(x), e)).join('') + line('fig-line-ink', x1, t, x3, t) + loadArrow(66, t, x1 - 4, t) + inkText(98, t - 14, `${H} kN`, 'middle') + dimensionLine({ y: 254, xs: [x1, Math.round(x2), x3], above: [], below: '' }) + dimText(n((x1 + x2) / 2), 276, `${m(a)} m`, 'middle') + dimText(n((x2 + x3) / 2), 276, `${m(b)} m`, 'middle') + verticalDimension({ x: 510, ys: [t, e], labels: [`${m(h)} m`] }) });
}

export function figGerberBeam({ a, b, w, P }) {
  const k = 420 / (a + b); const [x1, x3] = [90, 510]; const x2 = x1 + a * k; const p = (x2 + x3) / 2; const y = 130;
  return svgFigure({ height: 240, label: `Beam fixed at A with a hinge at B ${m(a)} m from A and a roller at C ${m(b)} m from B. Uniform load ${w} kN/m and ${P} kN midway between B and C.`,
    body: wall(x1, y - 34, y + 34, -1) + line('fig-line-ink', x1, y, x3, y) + udl(x1, x3, y) + loadArrow(p, 46, p, y - 2) + inkText(n(p + 12), 58, `${P} kN`) + inkText(n(x1 + 10), 92, `${w} kN/m`) + ring(x2, y) + ring(x3, y + 11, 9) + line('fig-ink', x3 - 18, y + 21, x3 + 18, y + 21) + inkText(x1 + 8, y + 24, 'A') + inkText(n(x2), y + 28, 'B', 'middle') + inkText(x3 + 24, y + 18, 'C') + dimensionLine({ y: 190, xs: [x1, Math.round(x2), Math.round(p), x3], above: [], below: '' }) + dimText(n((x1 + x2) / 2), 214, `${m(a)} m`, 'middle') + dimText(n((x2 + p) / 2), 214, `${m(b / 2)} m`, 'middle') + dimText(n((p + x3) / 2), 214, `${m(b / 2)} m`, 'middle') });
}

export function figTriangleTruss({ P, a, h }) {
  const k = Math.min(180 / a, 150 / h); const [x1, x2, x3] = [290 - a * k, 290, 290 + a * k]; const t = 78; const e = t + h * k;
  return svgFigure({ height: Math.round(e + 74), label: `Truss of three bars with a load of ${P} kN at the top, half span ${m(a)} m and height ${m(h)} m.`,
    body: line('fig-line-ink', n(x1), n(e), n(x3), n(e)) + line('fig-line-ink', n(x1), n(e), x2, t) + line('fig-line-ink', x2, t, n(x3), n(e)) + [[x1, e], [x2, t], [x3, e]].map(([x, y]) => ring(x, y)).join('') + poly('fig-ink-fill', [[x1, e + 6], [x1 - 10, e + 22], [x1 + 10, e + 22]]) + ring(x3, e + 15, 8) + line('fig-ink', n(x3 - 16), n(e + 24), n(x3 + 16), n(e + 24)) + loadArrow(x2, 24, x2, t - 7) + inkText(x2 + 12, 40, `${P} kN`) + dimensionLine({ y: Math.round(e + 44), xs: [x1, x2, x3].map(Math.round), above: [], below: '' }) + dimText(n((x1 + x2) / 2), n(e + 66), `${m(a)} m`, 'middle') + dimText(n((x2 + x3) / 2), n(e + 66), `${m(a)} m`, 'middle') + verticalDimension({ x: Math.round(x3 + 34), ys: [t, Math.round(e)], labels: [`${m(h)} m`] }) });
}

export function figStudBeam({ d, t, b }) {
  const k = Math.min(0.17, 330 / b); const s = 0.3; const x = 270; const w = (b * k) / 2; const y = 50 + t * s; const e = y + d * s;
  return svgFigure({ height: Math.round(e + 40), label: `Steel beam ${d} mm deep under a slab ${t} mm thick with an effective width of ${b} mm.`,
    body: rect('fig-member', n(x - w), 50, n(2 * w), n(t * s)) + rect('fig-wall', x - 32, n(y), 64, 7) + rect('fig-wall', x - 4, n(y + 7), 8, n(d * s - 14)) + rect('fig-wall', x - 32, n(e - 7), 64, 7) + [-16, 16].map((q) => line('fig-line-ink', x + q, n(y), x + q, n(y - t * s * 0.65)) + line('fig-line-ink', x + q - 5, n(y - t * s * 0.65), x + q + 5, n(y - t * s * 0.65))).join('') + dimensionLine({ y: 34, xs: [Math.round(x - w), Math.round(x + w)], above: [], below: '' }) + dimText(x, 22, `${b} mm`, 'middle') + verticalDimension({ x: Math.round(x + w + 24), ys: [50, Math.round(y), Math.round(e)], labels: [`${t} mm`, `${d} mm`] }) + dimText(x - 48, n(y + 26), 'studs', 'end') });
}

export function figFlangeSplice({ d, n: count, D, b, t }) {
  const [x1, x2] = [60, 500]; const j = 280; const [y, e] = [80, 200]; const c = count / 2;
  const bolts = (q) => Array.from({ length: c }, (_, i) => [j - 22 - i * 24, j + 22 + i * 24]).flat().map((x) => rect('fig-ink-fill', x - 3, q - 7, 6, 14)).join('');
  return svgFigure({ height: 270, label: `Beam ${d} mm deep, spliced with a plate ${b} by ${t} mm on each flange held by ${count} bolts of ${D} mm in two rows on each side of the joint.`,
    body: rect('fig-member', x1, y, j - 2 - x1, e - y) + rect('fig-member', j + 2, y, x2 - j - 2, e - y) + line('fig-thin', x1, y + 8, x2, y + 8) + line('fig-thin', x1, e - 8, x2, e - 8) + rect('fig-wall', j - 40 - 24 * (c - 1), y - 9, 80 + 48 * (c - 1), 9) + rect('fig-wall', j - 40 - 24 * (c - 1), e, 80 + 48 * (c - 1), 9) + bolts(y - 1) + bolts(e + 1) + inkText(j, 48, `plate ${b} × ${t} mm`, 'middle') + inkText(j, 240, `each plate: ${count} bolts of ${D} mm on each side of the joint`, 'middle') + dimText(j + 12, 146, 'joint') + verticalDimension({ x: 516, ys: [y, e], labels: [`${d} mm`] }) });
}

export function figPlasticGirder({ b, tf, h, tw, L }) {
  const k = Math.min(0.24, 130 / (h + 2 * tf)); const x = 470; const y = 56; const f = Math.max(6, tf * k); const w = Math.max(4, tw * k); const e = y + f + h * k;
  return svgFigure({ height: 270, label: `Beam fixed at both ends over ${L} m with a uniform load, and its section with flanges ${b} by ${tf} mm and a web ${h} by ${tw} mm.`,
    body: wall(50, 86, 154, -1) + wall(330, 86, 154, 1) + line('fig-line-ink', 50, 120, 330, 120) + udl(50, 330, 120) + inkText(190, 84, 'w', 'middle') + dimensionLine({ y: 184, xs: [50, 330], above: [], below: '' }) + dimText(190, 208, `${L} m`, 'middle') + rect('fig-member', n(x - (b * k) / 2), y, n(b * k), n(f)) + rect('fig-member', n(x - w / 2), n(y + f), n(w), n(h * k)) + rect('fig-member', n(x - (b * k) / 2), n(e), n(b * k), n(f)) + inkText(x, 40, `${b} × ${tf} mm`, 'middle') + inkText(x, n(e + f + 28), `web ${h} × ${tw} mm`, 'middle') + dimText(x, n(e + f + 50), 'section', 'middle') });
}

export function figColumnAtDepth({ b, h, dp, c }) {
  const k = 260 / h; const w = b * k * 0.62; const [x, y] = [150, 50]; const e = y + w;
  const bars = (q) => [0.14, 0.38, 0.62, 0.86].map((s) => dot(q, y + s * w, 5)).join('');
  return svgFigure({ height: Math.round(e + 86), label: `Column ${b} by ${h} mm with bars ${dp} mm from two faces and the neutral axis ${c} mm from the compression face.`,
    body: rect('fig-member', x, y, 260, n(w)) + bars(x + dp * k) + bars(x + 260 - dp * k) + line('fig-guide', n(x + c * k), y - 14, n(x + c * k), n(e + 10)) + dimText(n(x + c * k), y - 22, 'neutral axis', 'middle') + dimText(x - 12, n(y + w / 2 - 4), 'compression', 'end') + dimText(x - 12, n(y + w / 2 + 14), 'face', 'end') + verticalDimension({ x: 434, ys: [y, Math.round(e)], labels: [`${b} mm`] }) + dimensionLine({ y: Math.round(e + 24), xs: [x, Math.round(x + c * k)], above: [], below: '' }) + dimText(n(x + (c * k) / 2), n(e + 44), `${c} mm`, 'middle') + dimensionLine({ y: Math.round(e + 56), xs: [x, x + 260], above: [], below: '' }) + line('fig-dim', n(x + 260 - dp * k), n(e + 24), x + 260, n(e + 24)) + line('fig-dim', n(x + 260 - dp * k), n(e + 18), n(x + 260 - dp * k), n(e + 30)) + line('fig-dim', x + 260, n(e + 18), x + 260, n(e + 30)) + dimText(n(x + 260 - (dp * k) / 2), n(e + 44), `${dp} mm`, 'middle') + dimText(x + 130, n(e + 78), `${h} mm`, 'middle') });
}

export function figCrateTip({ W, b, h }) {
  const k = 170 / h; const x = 260; const [t, e] = [40, 210]; const w = b * k;
  return svgFigure({ height: 280, label: `Crate ${m(b)} m wide and ${m(h)} m high that weighs ${W} kN, pushed from the left.`,
    body: ground(120, 500, e) + rect('fig-member', x, t, n(w), 170) + loadArrow(150, 150, x - 2, 150) + dimText(200, 138, 'push', 'middle') + dot(x + w / 2, 125, 4) + loadArrow(x + w / 2, 125, x + w / 2, 176) + inkText(n(x + w / 2), 26, `${m(W)} kN`) + verticalDimension({ x: Math.round(x + w + 30), ys: [t, e], labels: [`${m(h)} m`] }) + dimensionLine({ y: 238, xs: [x, Math.round(x + w)], above: [], below: '' }) + dimText(n(x + w / 2), 262, `${m(b)} m`, 'middle') });
}
