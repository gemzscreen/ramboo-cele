// Exam figures: clay and sand to be mixed, a stack of sieves, oil tank on clay, compressed air tank, trial wedge behind a wall,
// sand slope, well with losses, day and night use of water, main to a hydrant and pump above a sump. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const lines = (x, y, texts, step = 34) => texts.map((t, i) => inkText(x, y + i * step, t)).join('');
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const level = (x, y) => poly('fig-ink-fill', [[x - 7, y - 12], [x + 7, y - 12], [x, y - 1]]);
const RAD = Math.PI / 180;

export function figSandMix({ F1, F2, LL, PI }) {
  const y = 180; const bar = (x, F) => rect('fig-wall', x, 60, 26, 120) + rect('fig-soil', x, n(180 - 1.2 * F), 26, n(1.2 * F)) + rect('fig-ink-line', x, 60, 26, 120);
  return svgFigure({ height: 252, label: `Clay with ${F1}% passing the No. 200 sieve and sand with ${F2}% passing.`,
    body: poly('fig-soil', [[50, y], [90, 104], [130, 104], [170, y]]) + bar(196, F1) + inkText(110, 90, 'clay', 'middle') + inkText(234, 126, `${F1}% passes`) + poly('fig-wall', [[350, y], [396, 118], [424, 118], [470, y]]) + bar(490, F2) + inkText(410, 104, 'sand', 'middle') + inkText(503, 48, `${F2}% passes`, 'middle') + line('fig-ink', 30, y, 580, y) + inkText(50, 214, `LL = ${LL}%, PI = ${PI}%`) + dimText(580, 240, 'lower part of each bar: finer than No. 200', 'end') });
}

export function figSieveStack({ Mt, M4, M2, LL }) {
  const x = 60; const pan = (y, label, value) => rect('fig-wall', x, y, 180, 36) + line('fig-line-ink', x, y + 36, x + 180, y + 36) + Array.from({ length: 11 }, (_, i) => line('fig-ink', x + 15 * (i + 1), y + 30, x + 15 * (i + 1), y + 36)).join('') + inkText(x + 196, y + 24, label) + inkText(560, y + 24, value, 'end');
  return svgFigure({ height: 256, label: `Two sieves over a pan. The sample is ${Mt} g, ${M4} g stays on the No. 4 sieve and ${M2} g on the No. 200 sieve.`,
    body: loadArrow(x + 90, 12, x + 90, 50, `${Mt} g`, x + 106, 34) + pan(56, 'No. 4 (4.75 mm)', `${M4} g stays`) + pan(106, 'No. 200 (0.075 mm)', `${M2} g stays`) + rect('fig-soil', x, 156, 180, 32) + rect('fig-ink-line', x, 156, 180, 32) + inkText(x + 196, 178, 'pan: fines') + inkText(x, 228, `liquid limit ${LL}%`) });
}

export function figOilTank({ D, h, sg, E }) {
  const x = 150; const w = 250;
  return svgFigure({ height: 276, label: `Oil tank ${D} m in diameter filled to ${m(h)} m on a deep layer of clay.`,
    body: rect('fig-soil', 30, 166, 490, 70) + ground(30, x, 166) + ground(x + w, 520, 166) + rect('fig-water', x, 66, w, 100) + path('fig-line-ink', `M${x},44 V166 H${x + w} V44`) + line('fig-line-shear', x, 66, x + w, 66) + verticalDimension({ x: 424, ys: [66, 166], labels: [`${m(h)} m`] }) + inkText(x + w / 2, 122, `oil, ${sg}`, 'middle') + dimensionLine({ y: 28, xs: [x, x + w], above: [], below: '' }) + dimText(x + w / 2, 20, `${D} m`, 'middle') + inkText(275, 212, `clay, E = ${E} MPa`, 'middle') });
}

export function figAirTank({ V, p1, p2, T }) {
  const y = 80;
  return svgFigure({ height: 226, label: `Tank of ${m(V)} cubic meters with compressed air at ${p1} kPa and ${T} °C, later at ${p2} kPa.`,
    body: rect('fig-member', 60, y, 250, 90, 40) + poly('fig-wall', [[100, 196], [116, 168], [132, 196]]) + poly('fig-wall', [[238, 196], [254, 168], [270, 196]]) + line('fig-ink', 40, 196, 330, 196) + line('fig-ink', 185, y, 185, 62) + ring('fig-wall', 185, 42, 20) + line('fig-ink', 185, 42, 196, 30) + inkText(185, 132, `${m(V)} m³`, 'middle') + line('fig-ink', 310, 124, 350, 124) + rect('fig-wall', 326, 112, 12, 24) + lines(390, 78, [`before ${p1} kPa`, `after ${p2} kPa`, `air at ${T} °C`]) });
}

export function figTrialWedge({ H, g, phi, d, th }) {
  const y0 = 56; const y1 = 226; const x = 150; const run = (y1 - y0) / Math.tan(th * RAD);
  return svgFigure({ height: 268, label: `Wall ${m(H)} m high with a trial wedge of sand on a plane at ${th} degrees to the horizontal.`,
    body: poly('fig-soil', [[x, y0], [x + run, y0], [x, y1]]) + rect('fig-wall', x - 40, y0 - 14, 40, y1 - y0 + 14) + ground(x, 460, y0) + line('fig-line-ink', x, y1, n(x + run), y0) + line('fig-guide', x, y1, x + 130, y1) + path('fig-dim', `M${x + 46},${y1} A46 46 0 0 0 ${n(x + 46 * Math.cos(th * RAD))},${n(y1 - 46 * Math.sin(th * RAD))}`) + inkText(x + 54, y1 - 12, `${th}°`) + verticalDimension({ x: x - 58, ys: [y0, y1], labels: [`${m(H)} m`], side: 'left' }) + inkText(x + 14, y0 + 40, 'W')
      + lines(350, 116, [`sand ${g} kN/m³`, `φ = ${phi}°`, `wall friction ${d}°`]) });
}

export function figSandSlope({ b, phi, gs }) {
  const x1 = 40; const x2 = 440; const t = Math.tan(b * RAD); const rise = (x2 - x1) * t; const y1 = 60 + rise; const Y = (x) => y1 - (x - x1) * t; const flow = (x) => loadArrow(x, n(Y(x) + 46), x - 66, n(Y(x - 66) + 46));
  return svgFigure({ height: Math.round(y1 + 96), label: `Long slope of sand at ${b} degrees with water seeping along it.`,
    body: poly('fig-water', [[x1, y1], [x2, 60], [x2, 140], [x1, y1 + 80]]) + line('fig-line-ink', x1, n(y1), x2, 60) + line('fig-guide', x1, n(y1), x1 + 130, n(y1)) + inkText(x1 + 138, n(y1 + 6 - 65 * t), `${b}°`) + flow(410) + flow(290) + lines(300, Math.round(y1 + 34), [`φ = ${phi}°`, `saturated ${gs} kN/m³`]) + dimText(40, 34, 'in long rains') });
}

export function figLeakySystem({ n: houses, p, q, w, t, H }) {
  const roof = (x) => rect('fig-wall', x, 104, 44, 34) + poly('fig-member', [[x - 6, 104], [x + 22, 80], [x + 50, 104]]);
  return svgFigure({ height: 262, label: `Well pump that supplies ${houses} houses. ${w}% of the water is lost on the way.`,
    body: ground(20, 580, 138) + rect('fig-water', 60, 190, 24, 44) + path('fig-ink-line', 'M60,138 V234 H84 V138') + rect('fig-wall', 48, 108, 48, 30) + inkText(72, 98, 'pump', 'middle') + line('fig-line-shear', 72, 160, 560, 160) + line('fig-line-shear', 72, 138, 72, 210) + roof(330) + roof(410) + roof(490) + [352, 432, 512].map((x) => line('fig-line-shear', x, 138, x, 160)).join('') + loadArrow(220, 162, 220, 200) + dimText(232, 194, `${w}% is lost`) + inkText(434, 66, `${houses} houses, ${p} people in each`, 'middle') + inkText(336, 236, `${q} L per person a day`) + inkText(110, 236, `head ${H} m, ${t} h`) });
}

export function figDayNight({ Q1, Q2, t }) {
  const x = 70; const k = 18; const X = (h) => x + h * k; const base = 200; const Y = (q) => base - (q / Q1) * 130;
  return svgFigure({ height: 262, label: `Use of water: ${Q1} L/s for ${t} hours and ${Q2} L/s for the other ${24 - t} hours.`,
    body: rect('fig-water', X(0), Y(Q1), t * k, base - Y(Q1)) + rect('fig-water', X(t), n(Y(Q2)), (24 - t) * k, n(base - Y(Q2))) + path('fig-line-shear', `M${X(0)},${Y(Q1)} H${X(t)} V${n(Y(Q2))} H${X(24)}`) + line('fig-ink', x, base, X(24) + 14, base) + line('fig-ink', x, base, x, 40) + inkText(X(t / 2), Y(Q1) - 12, `${Q1} L/s`, 'middle') + inkText(X((t + 24) / 2), n(Y(Q2) - 12), `${Q2} L/s`, 'middle') + dimensionLine({ y: 238, xs: [X(0), X(t), X(24)], above: [`${t} h`, `${24 - t} h`] }) + dimText(x + 8, 34, 'use of the town') });
}

export function figHydrantMain({ h, L, D, C, Q }) {
  return svgFigure({ height: 266, label: `Elevated tank with water ${h} m above a hydrant, joined by a main ${L} m long and ${D} mm in diameter.`,
    body: ground(20, 580, 200) + rect('fig-water', 70, 44, 90, 42) + path('fig-ink-line', 'M70,28 V86 H160 V28') + level(115, 44) + line('fig-ink', 82, 86, 74, 200) + line('fig-ink', 148, 86, 156, 200) + line('fig-line-shear', 115, 86, 115, 222) + line('fig-line-shear', 115, 222, 480, 222) + line('fig-line-shear', 480, 222, 480, 176) + rect('fig-wall', 470, 158, 20, 42, 5) + rect('fig-wall', 464, 166, 32, 10) + loadArrow(500, 171, 546, 171, `${Q} L/s`, 508, 154) + line('fig-guide', 160, 44, 430, 44) + line('fig-guide', 400, 171, 462, 171) + verticalDimension({ x: 416, ys: [44, 171], labels: [`${h} m`], side: 'left' }) + inkText(290, 250, `${L} m of ${D} mm pipe, C = ${C}`, 'middle') });
}

export function figPumpSuction({ z, hf, V, pv, N }) {
  return svgFigure({ height: 286, label: `Pump with its inlet ${m(z)} m above the water of an open sump.`,
    body: rect('fig-water', 50, 200, 180, 66) + path('fig-line-ink', 'M50,160 V266 H230 V160') + line('fig-line-shear', 50, 200, 230, 200) + level(84, 200) + path('fig-line-ink', 'M130,246 V84 H214') + path('fig-line-ink', 'M150,246 V104 H214') + ring('fig-wall', 240, 94, 28) + inkText(240, 100, 'P', 'middle') + path('fig-line-ink', 'M232,67 V26') + path('fig-line-ink', 'M252,69 V26') + line('fig-guide', 60, 94, 128, 94) + verticalDimension({ x: 100, ys: [94, 200], labels: [`${m(z)} m`], side: 'left' }) + lines(320, 74, [`losses ${hf.toFixed(1)} m`, `speed ${V.toFixed(1)} m/s`, `vapor pressure ${pv.toFixed(1)} kPa`, `pump requires ${m(N)} m`]) });
}
