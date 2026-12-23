// Exam figures: plate with a hole, train between stations, tests of cement, masonry and timber, beam
// section for the steel limits and a masonry wall. Givens only.
import { metres as m, sub, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const lines = (x, y, texts, step = 32) => texts.map((t, i) => inkText(x, y + i * step, t)).join('');

export function figPlateHole({ b, h, d, y }) {
  const k = 0.62; const top = 20; const w = b * k; const H = h * k; const x = 300 - w / 2; const bot = top + H; const cy = bot - y * k;
  return svgFigure({ height: bot + 52, label: `Plate ${b} mm wide and ${h} mm high with a round hole ${d} mm in diameter whose center is ${y} mm above the bottom edge.`,
    body: rect('fig-member', n(x), top, n(w), n(H)) + `<circle class="fig-hole" cx="300" cy="${n(cy)}" r="${n((d * k) / 2)}"/>` + line('fig-guide', x - 26, n(cy), 312, n(cy)) + line('fig-guide', 300, n(cy - 12), 300, n(cy + 12)) + verticalDimension({ x: x - 26, ys: [cy, bot], labels: [`${y} mm`], side: 'left' }) + verticalDimension({ x: x + w + 26, ys: [top, bot], labels: [`${h} mm`] }) + dimensionLine({ y: bot + 20, xs: [x, x + w], above: [], below: `${b} mm` }) + inkText(480, 60, `hole ${d} mm`) });
}

export function figStationRun({ V, a, b, D }) {
  const y = 170; const top = 70; const xs = [90, 210, 440, 540];
  return svgFigure({ height: 246, label: `Speed of a train against time: up at ${a} m/s² to ${V} km/h, level, then down at ${b} m/s². The stations are ${D} m apart.`,
    body: path('fig-shear', `M${xs[0]},${y} L${xs[1]},${top} H${xs[2]} L${xs[3]},${y}`) + line('fig-ink', 90, 34, 90, y) + line('fig-ink', 90, y, 590, y) + dimText(80, 40, 'speed', 'end') + dimText(590, y + 22, 'time', 'end') + inkText(325, 56, `${V} km/h`, 'middle') + inkText(164, 142, `${a} m/s²`) + inkText(476, 142, `${b} m/s²`, 'end') + inkText(310, 226, `Distance between stations ${D} m`, 'middle') });
}

export function figCementTests({ V1, V2, P1, P2, P3 }) {
  return svgFigure({ height: 252, label: `Flask read ${V1} mL before and ${V2} mL after 64 g of cement. Three 50 mm mortar cubes crush at ${P1}, ${P2} and ${P3} kN.`,
    body: path('fig-ink', 'M112,30 V96 C112,112 76,132 76,166 C76,206 180,206 180,166 C180,132 144,112 144,96 V30') + rect('fig-water', 113, 60, 30, 36) + line('fig-shear', 113, 60, 143, 60) + lines(168, 48, [`before ${V1} mL`, `after ${V2} mL`], 30) + inkText(128, 236, '64 g of cement', 'middle')
      + [[P1, 350], [P2, 445], [P3, 540]].map(([P, x]) => loadArrow(x, 56, x, 104) + rect('fig-member', x - 27, 108, 54, 54) + ground(x - 36, x + 36, 162) + inkText(x, 42, `${P} kN`, 'middle')).join('') + inkText(445, 208, 'cubes, 50 mm on each edge', 'middle') });
}

export function figPrism({ P, net, k, Wd, Ws }) {
  const x = 90; const w = 160; const row = (y) => rect('fig-member', x, y, w, 62);
  return svgFigure({ height: 282, label: `Prism of hollow blocks 200 mm thick and 400 mm long crushed at ${P} kN. Net area ${net} percent, correction factor ${k}. Block ${Wd} kg dry and ${Ws} kg soaked.`,
    body: loadArrow(x + w / 2, 12, x + w / 2, 56, `${P} kN`, x + w / 2 + 14, 30) + rect('fig-wall', x - 6, 60, w + 12, 10) + row(70) + row(136) + ground(x - 30, x + w + 30, 208) + line('fig-ink', x, 208, x + w, 208) + dimensionLine({ y: 230, xs: [x, x + w], above: [], below: '400 mm' })
      + lines(360, 60, ['200 mm thick', `net area ${net}%`, `correction ${k}`, `block, dry ${Wd} kg`, `block, soaked ${Ws} kg`], 34) });
}

export function figTimberTest({ Pm, P1, y1 }) {
  const [x1, x2, y] = [90, 440, 110];
  return svgFigure({ height: 232, label: `Timber 50 by 50 mm on a span of 710 mm with a load at midspan. It breaks at ${Pm} kN. At ${P1} kN the deflection is ${y1} mm.`,
    body: loadArrow(265, 36, 265, y - 3, 'P', 280, 54) + rect('fig-member', x1 - 24, y, x2 - x1 + 48, 26) + [x1, x2].map((x) => poly('fig-member', [[x, y + 26], [x - 13, y + 48], [x + 13, y + 48]]) + ground(x - 20, x + 20, y + 48)).join('') + dimensionLine({ y: y + 80, xs: [x1, x2], above: [], below: '710 mm' })
      + lines(486, 60, ['50 × 50 mm', `breaks at ${Pm} kN`, `${y1} mm at ${P1} kN`]) });
}

export function figSteelLimits({ b, d, fc }) {
  const k = 0.32; const x = 200 - (b * k) / 2; const y = 20; const w = b * k; const yt = y + d * k; const H = d * k + 24;
  return svgFigure({ height: y + H + 56, label: `Rectangular beam ${b} mm wide with an effective depth of ${d} mm. Concrete ${fc} MPa, steel 420 MPa.`,
    body: rect('fig-member', n(x), y, n(w), n(H)) + [0, 1, 2, 3].map((i) => `<circle class="fig-ink-fill" cx="${n(x + 18 + (i * (w - 36)) / 3)}" cy="${n(yt)}" r="5"/>`).join('') + verticalDimension({ x: x - 26, ys: [y, yt], labels: [`${d} mm`], side: 'left' }) + line('fig-guide', x - 26, n(yt), x + 10, n(yt)) + dimensionLine({ y: y + H + 22, xs: [x, x + w], above: [], below: `${b} mm` })
      + lines(380, y + 50, [`${sub("f'", 'c')}= ${fc} MPa`, `${sub('f', 'y')}= 420 MPa`, `${sub('A', 's')}= ?`]) });
}

export function figMasonryWall({ t, h, fm }) {
  const y = 60; const H = h * 42; const w = t * 0.2; const x = 200; const rows = Math.round(h / 0.2 / 2);
  return svgFigure({ height: y + H + 60, label: `Grouted masonry wall ${t} mm thick with an effective height of ${m(h)} m and a strength of ${fm} MPa under a vertical load through its center.`,
    body: loadArrow(x, 10, x, y - 4) + rect('fig-member', x - w / 2, y, w, n(H)) + Array.from({ length: rows - 1 }, (_, i) => line('fig-guide', x - w / 2, n(y + ((i + 1) * H) / rows), x + w / 2, n(y + ((i + 1) * H) / rows))).join('') + ground(x - 70, x + 70, n(y + H)) + verticalDimension({ x: x - w / 2 - 34, ys: [y, y + H], labels: [`${m(h)} m`], side: 'left' }) + dimensionLine({ y: y + H + 26, xs: [x - w / 2, x + w / 2], above: [], below: `${t} mm` })
      + lines(360, y + 40, [`${sub("f'", 'm')}= ${fm} MPa`, 'all cells grouted']) });
}
