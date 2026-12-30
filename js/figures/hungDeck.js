// Exam figures: cable with a three-hinged stiffening girder, truss with a panel of crossed diagonals, tank wall held at its top, floor beams, lap joint with plugs, rubber pad below a girder, steel strip on a drum, section of a concrete beam. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const pin = (x, y) => poly('fig-member', [[x, y], [x - 10, y + 16], [x + 10, y + 16]]) + line('fig-line-ink', x - 16, y + 16, x + 16, y + 16);
const roller = (x, y) => `<circle class="fig-hole-open" cx="${x}" cy="${y + 8}" r="8"/>` + line('fig-line-ink', x - 16, y + 17, x + 16, y + 17);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const hole = (x, y, r) => `<circle class="fig-hole" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;

export function figHungGirder({ L, d, a, P }) {
  const [x, y, w, t] = [60, 176, 380, 40]; const s = 100; const Y = (z) => t + s * 4 * (z / w) * (1 - z / w); const q = R(x + (w * a) / L); let h = '';
  for (let i = 1; i < 12; i++) { const z = (w * i) / 12; h += line('fig-ink', n(x + z), n(Y(z)), n(x + z), y - 5); }
  return svgFigure({ height: 296, label: `Parabolic cable with a span of ${m(L)} m and a dip of ${m(d)} m carries a straight girder by closely spaced hangers. The girder has a pin at A, a hinge at mid-span and a roller at B. A load of ${P} kN stands ${m(a)} m from A.`,
    body: curve('fig-line-ink', Array.from({ length: 39 }, (_, i) => [x + i * 10, Y(i * 10)])) + h + rect('fig-member', x, y - 5, w, 10) + rect('fig-wall', x - 8, t - 6, 8, 170) + rect('fig-wall', x + w, t - 6, 8, 170) + hole(x + w / 2, y, 6) + pin(x + 6, y + 5) + roller(x + w - 6, y + 5) + inkText(x - 22, y + 20, 'A', 'middle') + inkText(x + w + 24, y + 20, 'B', 'middle') + loadArrow(q, y - 46, q, y - 7) + dimText(q, y + 26, `${P} kN`, 'middle') + dimText(x + w / 2 + 8, y + 26, 'hinge') + line('fig-guide', x, t, x + w, t) + verticalDimension({ x: x + w / 2 + 14, ys: [t, t + s], labels: [`${m(d)} m`] }) + dimensionLine({ y: y + 58, xs: [x, q], above: [`${m(a)} m`], below: '' }) + dimensionLine({ y: y + 86, xs: [x, x + w], above: [], below: `${m(L)} m` }) });
}

export function figCrossPanel({ p, h, P }) {
  const [x, w, t, b] = [40, 70, 44, 124]; const X = (i) => x + i * w; let s = '';
  const bar = (a, d, e, f, g = 2.4) => { s += `<line class="fig-line-ink" x1="${a}" y1="${d}" x2="${e}" y2="${f}" stroke-width="${g}"/>`; };
  bar(X(0), b, X(6), b); bar(X(1), t, X(5), t); bar(X(0), b, X(1), t); bar(X(6), b, X(5), t);
  for (let i = 1; i < 6; i++) bar(X(i), t, X(i), b);
  for (let i = 1; i < 5; i++) { bar(X(i), t, X(i + 1), b, 1.4); bar(X(i), b, X(i + 1), t, 1.4); }
  for (let i = 1; i < 6; i++) s += loadArrow(X(i), b + 4, X(i), b + 36);
  return svgFigure({ height: 236, label: `Truss with six panels of ${m(p)} m and a height of ${m(h)} m. A load of ${P} kN hangs at each of the five inner lower joints. The four inner panels have two crossed diagonals each.`,
    body: s + pin(X(0), b) + roller(X(6), b) + inkText(X(1.5), t - 12, 'panel 2', 'middle') + dimText(X(1) + 6, b + 54, `${P} kN at each inner joint`) + verticalDimension({ x: 474, ys: [t, b], labels: [''] }) + dimText(480, t - 12, `${m(h)} m`, 'end') + dimensionLine({ y: b + 72, xs: [X(0), X(6)], above: [], below: '' }) + dimText(X(3), b + 94, `6 panels of ${m(p)} m`, 'middle') });
}

export function figTankWall({ H, g }) {
  const [x, t, f] = [230, 60, 210];
  return svgFigure({ height: 268, label: `Tank wall ${m(H)} m high, fixed at its base and held at its top by the roof slab. Sludge of ${g} kN/m³ fills the tank up to the roof.`,
    body: rect('fig-water', 60, t, x - 60, f - t) + line('fig-ink', 60, t, x, t) + rect('fig-member', x, t - 14, 18, f - t + 14) + rect('fig-member', 50, t - 14, x - 50, 14) + rect('fig-wall', 40, f, 330, 14) + dimText(130, t - 22, 'roof slab', 'middle') + dimText(140, 140, `sludge, ${g} kN/m³`, 'middle') + verticalDimension({ x: 300, ys: [t, f], labels: [`${m(H)} m`] }) + line('fig-guide', x + 18, t, 310, t) + dimText(200, f + 34, 'fixed base', 'middle') });
}

export function figBeamSpacing({ L, D, W }) {
  const xs = [70, 170, 270, 370];
  return svgFigure({ height: 214, label: `Floor on parallel steel beams with a span of ${m(L)} m. The dead load is ${D} kPa and the live load ${W} kPa. The distance of the beams is wanted.`,
    body: rect('fig-member', 40, 60, 360, 16) + xs.map((x) => rect('fig-ink-fill', x - 14, 76, 28, 4) + rect('fig-ink-fill', x - 2, 80, 4, 42) + rect('fig-ink-fill', x - 14, 122, 28, 4)).join('') + dimText(220, 44, `dead ${D} kPa, live ${W} kPa`, 'middle') + dimensionLine({ y: 152, xs, above: ['s', 's', 's'], below: '' }) + dimText(220, 192, `span of the beams ${m(L)} m`, 'middle') });
}

export function figPlugWelds({ l, z, d, k }) {
  const [x, y] = [150, 60];
  return svgFigure({ height: 232, label: `Plate that laps over another by ${l} mm. A ${z} mm fillet weld runs along each side, and ${k} round holes of ${d} mm in the upper plate are filled with weld.`,
    body: rect('fig-wall', x, y - 14, 300, 108) + rect('fig-member', 40, y, 300, 80) + `<line class="fig-line-shear" x1="${x}" y1="${y}" x2="340" y2="${y}" stroke-width="5"/>` + `<line class="fig-line-shear" x1="${x}" y1="${y + 80}" x2="340" y2="${y + 80}" stroke-width="5"/>` + Array.from({ length: k }, (_, i) => hole(x + (190 * (i + 0.5)) / k, y + 40, 9)).join('') + loadArrow(36, y + 40, 6, y + 40) + loadArrow(454, y + 40, 484, y + 40) + dimText(245, 32, `${z} mm fillet weld, both sides`, 'middle') + dimensionLine({ y: 180, xs: [x, 340], above: [], below: `${l} mm` }) + dimText(245, 222, `${k} plug welds, ${d} mm`, 'middle') });
}

export function figRubberPad({ L, a, b, t }) {
  return svgFigure({ height: 250, label: `Bridge girder, ${m(L)} m long, held at its left end. Its right end rests on a rubber pad of ${a} mm by ${b} mm, ${t} mm thick, on a pier.`,
    body: rect('fig-member', 50, 50, 360, 34) + pin(70, 84) + rect('fig-water', 360, 84, 40, 14) + rect('fig-hole-open', 360, 84, 40, 14) + rect('fig-wall', 340, 98, 80, 70) + rect('fig-wall', 40, 104, 60, 64) + dimText(110, 122, 'held') + dimText(330, 122, 'rubber pad', 'end') + dimensionLine({ y: 28, xs: [70, 380], above: [`${m(L)} m`], below: '' }) + dimText(240, 196, `pad: ${a} mm along the girder, ${b} mm across it`, 'middle') + dimText(240, 220, `rubber ${t} mm thick`, 'middle') });
}

export function figDrumStrip({ t, b, D }) {
  return svgFigure({ height: 244, label: `Straight strip of steel, ${b} mm wide and ${t} mm thick, that is wound on a drum of ${D} mm.`,
    body: `<circle class="fig-member" cx="150" cy="124" r="78"/>` + `<circle class="fig-line-ink" fill="none" cx="150" cy="124" r="81" stroke-width="4"/>` + `<line class="fig-line-ink" x1="150" y1="43" x2="440" y2="43" stroke-width="4"/>` + dimensionLine({ y: 124, xs: [72, 228], above: [`${D} mm`], below: '' }) + dimText(330, 70, `strip ${b} mm × ${t} mm`, 'middle') + dimText(150, 230, 'drum', 'middle') });
}

export function figDuctileBeam({ b, d, q, z }) {
  return svgFigure({ height: 262, label: `Concrete beam ${b} mm wide with ${q} bars of ${z} mm at an effective depth of ${d} mm.`,
    body: rect('fig-member', 170, 30, 130, 184) + Array.from({ length: q }, (_, i) => `<circle class="fig-ink-fill" cx="${n(190 + (90 * i) / (q - 1))}" cy="190" r="6"/>`).join('') + verticalDimension({ x: 340, ys: [30, 190], labels: [`${d} mm`] }) + line('fig-guide', 300, 30, 350, 30) + line('fig-guide', 292, 190, 350, 190) + dimText(156, 194, `${q} bars, ${z} mm`, 'end') + dimensionLine({ y: 232, xs: [170, 300], above: [], below: `${b} mm` }) });
}
