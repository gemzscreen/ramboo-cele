// Exam figures: truss on a wall, beam with an end moment, bolts pulled and sheared, load on two cables, stiff bar on two rods, shrunk tire, bars in two layers, footing under punching. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const dot = (x, y, r = 5) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const pin = (x, y) => poly('fig-ink-fill', [[x, y], [x - 11, y + 18], [x + 11, y + 18]]);

export function figWallTruss({ P, a, h }) {
  const [x, t, w] = [90, 50, 125]; const b = t + 110; const X = (i) => x + i * w; const bar = (x1, y1, x2, y2) => line('fig-line-ink', x1, y1, x2, y2);
  return svgFigure({ height: 280, label: `Truss of three panels of ${m(a)} m, ${m(h)} m high, fixed to a wall on the left. A load of ${P} kN hangs at each of the three bottom joints.`,
    body: rect('fig-wall', x - 30, 20, 26, 180) + bar(X(0), t, X(3), t) + bar(X(0), b, X(3), b) + [0, 1, 2].map((i) => bar(X(i), t, X(i + 1), b) + bar(X(i + 1), t, X(i + 1), b)).join('') + [0, 1, 2, 3].map((i) => dot(X(i), t) + dot(X(i), b)).join('') + [1, 2, 3].map((i) => loadArrow(X(i), b + 6, X(i), b + 44) + inkText(X(i) + 8, b + 34, `${P} kN`)).join('') + dimensionLine({ y: 238, xs: [X(0), X(1), X(2), X(3)], above: [], below: '' }) + [0, 1, 2].map((i) => dimText(X(i) + w / 2, 262, `${m(a)} m`, 'middle')).join('') + verticalDimension({ x: 510, ys: [t, b], labels: [`${m(h)} m`] }) });
}

export function figEndMomentBeam({ M, L }) {
  return svgFigure({ height: 220, label: `Simple beam AB of ${m(L)} m with a moment of ${M} kN·m at A.`,
    body: rect('fig-member', 110, 94, 370, 12) + pin(110, 106) + '<circle class="fig-ink-fill" cx="480" cy="115" r="9"/>' + '<path class="fig-line-ink" fill="none" d="M 96 134 A 38 38 0 1 1 128 66"/>' + poly('fig-ink-fill', [[138, 71], [126, 59], [123, 73]]) + inkText(150, 58, `${M} kN·m`) + inkText(66, 150, 'A', 'end') + inkText(500, 106, 'B') + dimensionLine({ y: 172, xs: [110, 480], above: [], below: `${m(L)} m` }) });
}

export function figPulledShearedBolts({ P, q, n: bolts, D }) {
  const f = (q * Math.PI) / 180; const [cx, cy] = [220, 140]; const rows = bolts / 2; const g = 130 / (rows - 1); const e = [cx + (110 / Math.max(Math.sin(f), 0.6)) * Math.cos(f), cy + (110 / Math.max(Math.sin(f), 0.6)) * Math.sin(f)]; const u = [Math.cos(f), Math.sin(f)];
  return svgFigure({ height: 290, label: `Bracket on a column flange with ${bolts} bolts of ${D} mm. The force of ${P} kN makes ${q}° with the axes of the bolts.`,
    body: rect('fig-wall', 180, 30, 40, 220) + rect('fig-member', 220, 50, 16, 180) + poly('fig-member', [[236, 100], [320, 122], [320, 158], [236, 180]]) + Array.from({ length: rows }, (_, i) => rect('fig-ink-fill', 170, n(cy - 65 + i * g - 3), 80, 6) + rect('fig-ink-fill', 246, n(cy - 65 + i * g - 8), 9, 16)).join('') + line('fig-guide', cx, cy, 470, cy) + line('fig-line-ink', cx, cy, n(e[0] - 9 * u[0]), n(e[1] - 9 * u[1])) + poly('fig-ink-fill', [e, [e[0] - 13 * u[0] - 6 * u[1], e[1] - 13 * u[1] + 6 * u[0]], [e[0] - 13 * u[0] + 6 * u[1], e[1] - 13 * u[1] - 6 * u[0]]]) + dot(cx, cy) + dimText(334, cy - 10, `${q}° below this line`) + inkText(n(e[0] + 12), n(e[1] + 6), `${P} kN`) + dimText(200, 274, 'column', 'middle') + dimText(270, 34, `${bolts} bolts of ${D} mm, ${rows} on each side`) });
}

export function figTwoCables({ W, a, b }) {
  const [fa, fb] = [(a * Math.PI) / 180, (b * Math.PI) / 180]; const k = 300 / (1 / Math.tan(fa) + 1 / Math.tan(fb)); const H = Math.min(k, 170); const x = 110 + H / Math.tan(fa); const y = 40 + H;
  return svgFigure({ height: Math.round(y + 110), label: `Load of ${W} kN on two cables at ${a}° and ${b}° with the horizontal.`,
    body: rect('fig-wall', 60, 22, 440, 18) + line('fig-line-ink', 110, 40, n(x), n(y)) + line('fig-line-ink', n(x + H / Math.tan(fb)), 40, n(x), n(y)) + line('fig-guide', n(x - 110), n(y), n(x + 110), n(y)) + dot(x, y, 6) + line('fig-ink', n(x), n(y), n(x), n(y + 34)) + rect('fig-member', n(x - 40), n(y + 34), 80, 40) + inkText(n(x), n(y + 60), `${W} kN`, 'middle') + dimText(n(x - 116), n(y + 5), `${a}°`, 'end') + dimText(n(x + 116), n(y + 5), `${b}°`) });
}

export function figRigidBarRods({ P, a, b, L, A, s }) {
  const k = 380 / L; const X = (d) => 90 + d * k;
  return svgFigure({ height: 290, label: `Stiff bar on a hinge with rods at ${m(a)} and ${m(b)} m and a load of ${P} kN at ${m(L)} m.`,
    body: rect('fig-wall', 60, 22, 440, 16) + rect('fig-member', n(X(a) - 4), 38, 8, 102) + rect('fig-member', n(X(b) - 4), 38, 8, 102) + rect('fig-wall', 84, 140, 392, 16) + dot(90, 148, 7) + poly('fig-ink-fill', [[90, 156], [79, 174], [101, 174]]) + loadArrow(X(L), 156, X(L), 200) + inkText(n(X(L) - 12), 190, `${P} kN`, 'end') + dimText(n(X(b) + 14), 80, `each rod ${m(s)} m`) + dimText(n(X(b) + 14), 102, `${A} mm²`) + dimensionLine({ y: 218, xs: [90, Math.round(X(a))], above: [], below: '' }) + dimText(n(X(a) + 10), 223, `${m(a)} m`) + dimensionLine({ y: 242, xs: [90, Math.round(X(b))], above: [], below: '' }) + dimText(n(X(b) + 10), 247, `${m(b)} m`) + dimensionLine({ y: 266, xs: [90, Math.round(X(L))], above: [], below: '' }) + dimText(n(X(L) + 10), 271, `${m(L)} m`) });
}

export function figShrunkTire({ D, d, t }) {
  return svgFigure({ height: 270, label: `Tire ${t} mm thick on a wheel of ${D} mm. The tire is ${d} mm smaller inside before it is warmed.`,
    body: '<circle class="fig-wall" cx="210" cy="140" r="112"/><circle class="fig-member" cx="210" cy="140" r="100"/>' + dot(210, 140, 7) + dimensionLine({ y: 170, xs: [110, 310], above: [], below: `wheel ${D} mm` }) + inkText(350, 100, `tire ${t} mm thick`) + line('fig-ink', 344, 96, 306, 88) + dimText(350, 150, 'inside, before warming:') + dimText(350, 172, `${d.toFixed(1)} mm smaller than the wheel`) });
}

export function figTwoLayerBeam({ b, h, n1, n2, D, c1, g }) {
  const k = 230 / h; const B = b * k; const [x, y] = [200, 30]; const e = y + 230; const [y1, y2] = [e - c1 * k, e - (c1 + g) * k]; const row = (c, yy) => Array.from({ length: c }, (_, i) => dot(x + 20 + ((B - 40) * i) / (c - 1), yy, 6)).join('');
  return svgFigure({ height: 310, label: `Beam ${b} by ${h} mm with ${n1} bars below and ${n2} above, all of ${D} mm.`,
    body: rect('fig-member', x, y, n(B), 230) + row(n1, y1) + row(n2, y2) + verticalDimension({ x: 170, ys: [y, e], labels: [`${h} mm`], side: 'left' }) + dimensionLine({ y: 280, xs: [x, Math.round(x + B)], above: [], below: '' }) + dimText(n(x + B + 12), 285, `${b} mm`) + dimText(n(x + B + 16), n(y2 - 8), `${n2} bars, ${D} mm`) + dimText(n(x + B + 16), n(y1 + 12), `${n1} bars, ${D} mm`) + dimText(430, 90, `lower layer: ${c1} mm`) + dimText(430, 112, 'above the bottom') + dimText(430, 146, `layers ${g} mm apart`) });
}

export function figPunchingLoad({ B, c, d }) {
  const k = 200 / B; const s = (c / 1000) * k; const [x, y] = [70, 40];
  return svgFigure({ height: 300, label: `Square footing of ${m(B)} m with a column of ${c} mm and an effective depth of ${d} mm, in plan and from the side.`,
    body: rect('fig-member', x, y, 200, 200) + rect('fig-wall', n(x + 100 - s / 2), n(y + 100 - s / 2), n(s), n(s)) + dimText(x + 100, n(y + 100 + s / 2 + 22), `column ${c} mm`, 'middle') + dimensionLine({ y: 262, xs: [x, x + 200], above: [], below: `${m(B)} m` })
      + rect('fig-member', 330, 170, 200, 56) + rect('fig-wall', n(430 - s / 2), 80, n(s), 90) + line('fig-line-ink', 340, 212, 520, 212) + verticalDimension({ x: 546, ys: [170, 212], labels: [`${d} mm`] }) + dimText(430, 250, 'd to the bars', 'middle') + ground(300, 430 - s / 2 - 20, 120) + ground(430 + s / 2 + 20, 590, 120) });
}
