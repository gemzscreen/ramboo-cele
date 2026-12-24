// Exam figures: surge tank, backwater above a dam, standpipe test, settlement of a pile, slurry trench, silting of a reservoir, sloping tube, blocks that hold a hydraulic jump. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const many = (k, f) => [...Array(k + 1)].map((_, i) => f(i / k));
const level = (x, y) => poly('fig-ink-fill', [[x - 7, y - 10], [x + 7, y - 10], [x, y]]);
const span = (y, x1, x2, text) => dimensionLine({ y: R(y), xs: [R(x1), R(x2)], above: [''], below: '' }) + dimText(n((x1 + x2) / 2), n(y + 26), text, 'middle');

export function figSurgeTank({ L, Dt, Ds, V }) {
  return svgFigure({ height: 256, label: `Tunnel ${L} m long and ${m(Dt)} m in diameter from a lake to a power plant, with a surge tank ${m(Ds)} m in diameter just before the plant. The water flows at ${V} m/s.`,
    body: poly('fig-water', [[30, 80], [130, 80], [130, 196], [30, 196]]) + rect('fig-water', 130, 170, 290, 14) + rect('fig-water', 330, 80, 50, 90) + line('fig-ink', 30, 80, 130, 80) + level(70, 80) + line('fig-ink', 130, 60, 130, 170) + line('fig-ink', 130, 170, 330, 170) + line('fig-ink', 330, 40, 330, 170) + line('fig-ink', 380, 40, 380, 170) + line('fig-ink', 380, 170, 420, 170) + line('fig-ink', 130, 184, 420, 184) + rect('fig-member', 420, 150, 52, 44) + line('fig-ink', 330, 80, 380, 80) + line('fig-guide', 130, 80, 330, 80) + loadArrow(196, 177, 264, 177) + dimText(230, 158, `${V} m/s, tunnel ${m(Dt)} m`, 'middle') + dimText(446, 140, 'plant', 'middle') + dimText(80, 130, 'lake', 'middle') + dimText(355, 28, `tank ${m(Ds)} m`, 'middle') + span(208, 130, 355, `${L} m`) });
}

export function figBackwater({ y1, y2, S }) {
  const k = 100 / y1; const bed = (x) => 186 - 1.2 * k * (y1 - y2) * ((420 - x) / 340); const top = (x) => bed(x) - k * (y2 + (y1 - y2) * ((x - 80) / 340) ** 1.4); const xs = many(24, (t) => 80 + 340 * t);
  return svgFigure({ height: 236, label: `Canal whose water is raised by a low dam. The depth is ${m(y1)} m at the dam and ${m(y2)} m at a distance x upstream. The bed falls ${S} m per kilometer.`,
    body: poly('fig-water', [...xs.map((x) => [x, top(x)]), [420, bed(420)], [80, bed(80)]]) + curve('fig-ink', xs.map((x) => [x, top(x)])) + line('fig-ink', 40, n(bed(40)), 480, n(bed(480))) + poly('fig-wall', [[420, 92], [436, 92], [450, bed(450)], [420, bed(420)]]) + level(250, top(250)) + verticalDimension({ x: 404, ys: [R(top(404)), R(bed(404))], labels: [`${m(y1)} m`], side: 'left' }) + verticalDimension({ x: 80, ys: [R(top(80)), R(bed(80))], labels: [`${m(y2)} m`] }) + dimText(250, n(bed(250) - 26), `bed ${S} m per km`, 'middle') + span(204, 80, 420, 'x') });
}

export function figSlugTest({ d, D, L, h0, h }) {
  const [x, rest] = [210, 120]; const k = 62 / h0;
  return svgFigure({ height: 306, label: `Standpipe ${d} mm in diameter with a sand filter ${m(L)} m long in a hole ${D} mm in diameter. The water stands ${h0} cm above its rest level at first and ${h} cm later.`,
    body: rect('fig-soil', 60, 84, 300, 206) + ground(60, 360, 84) + rect('fig-member', x - 28, 84, 56, 196) + rect('fig-water', x - 28, 190, 56, 90) + rect('fig-water', x - 9, n(rest - h0 * k), 18, n(190 - rest + h0 * k)) + line('fig-ink', x - 9, 34, x - 9, 280) + line('fig-ink', x + 9, 34, x + 9, 280) + line('fig-guide', 60, rest, 430, rest) + level(100, rest) + line('fig-guide', x, n(rest - h0 * k), 390, n(rest - h0 * k)) + verticalDimension({ x: 384, ys: [R(rest - h0 * k), rest], labels: [`${h0} cm`] }) + dimText(396, 148, `later ${h} cm`) + verticalDimension({ x: 254, ys: [190, 280], labels: [`${m(L)} m`] }) + dimText(x - 40, 240, `hole ${D} mm`, 'end') + dimText(x - 18, 32, `pipe ${d} mm`, 'end') });
}

export function figPileSettle({ D, L, Qp, Qs }) {
  const [x, t, b] = [220, 70, 236];
  return svgFigure({ height: 306, label: `Round pile ${m(D)} m in diameter and ${m(L)} m long. The load is ${Qp + Qs} kN. The friction takes ${Qs} kN and the point ${Qp} kN.`,
    body: rect('fig-soil', 70, t, 300, 196) + ground(70, 370, t) + rect('fig-member', x - 14, t - 14, 28, b - t + 14) + loadArrow(x, 10, x, t - 16) + inkText(x + 14, 30, `${Qp + Qs} kN`) + [0.2, 0.45, 0.7, 0.92].flatMap((q) => [-1, 1].map((s) => loadArrow(x + s * 24, R(t + (b - t) * q + 14), x + s * 24, R(t + (b - t) * q - 16)))).join('') + inkText(x - 44, 150, `${Qs} kN`, 'end') + dimText(x - 44, 176, 'by friction', 'end') + loadArrow(x, b + 40, x, b + 2) + inkText(x + 14, b + 34, `${Qp} kN at the point`) + dimText(x + 40, 100, `${m(D)} m thick`) + verticalDimension({ x: 400, ys: [t, b], labels: [`${m(L)} m`] }) });
}

export function figSlurryTrench({ c, g, gs, H }) {
  return svgFigure({ height: 256, label: `Trench ${m(H)} m deep in clay, full of slurry. The clay weighs ${g} kN/m³ and has an undrained strength of ${c} kPa. The slurry weighs ${gs} kN/m³.`,
    body: rect('fig-soil', 50, 40, 150, 200) + rect('fig-soil', 260, 40, 130, 200) + rect('fig-soil', 200, 216, 60, 24) + rect('fig-water', 200, 40, 60, 176) + line('fig-ink', 200, 40, 200, 216) + line('fig-ink', 260, 40, 260, 216) + line('fig-ink', 200, 216, 260, 216) + ground(50, 200, 40) + ground(260, 390, 40) + level(230, 40) + dimText(125, 100, 'clay', 'middle') + dimText(125, 128, `${g} kN/m³`, 'middle') + dimText(125, 156, `c = ${c} kPa`, 'middle') + dimText(270, 110, 'slurry') + dimText(270, 138, `${gs} kN/m³`) + verticalDimension({ x: 410, ys: [40, 216], labels: [`${m(H)} m`] }) });
}

export function figSilting({ A, Vd, Vt }) {
  return svgFigure({ height: 226, label: `Reservoir behind a dam. It stores ${Vt} million cubic meters when new, and the lowest ${Vd} million are dead storage. The catchment measures ${A} square kilometers.`,
    body: poly('fig-water', [[90, 50], [400, 50], [400, 196], [330, 190]]) + poly('fig-soil', [[250, 144], [400, 144], [400, 196], [330, 190]]) + line('fig-guide', 250, 144, 400, 144) + line('fig-ink', 40, 18, 90, 50) + line('fig-ink', 90, 50, 330, 190) + line('fig-ink', 330, 190, 480, 200) + poly('fig-wall', [[400, 34], [416, 34], [450, 198], [400, 196]]) + line('fig-ink', 90, 50, 400, 50) + level(200, 50) + dimText(390, 90, `whole storage ${Vt} million m³`, 'end') + dimText(240, 172, `dead storage ${Vd} million m³`, 'end') + dimText(104, 26, `catchment ${A} km²`) });
}

export function figSlopingTube({ q, L, d, D }) {
  const a = (18 * Math.PI) / 180; const at = (s, o) => [150 + s * Math.cos(a) - o * Math.sin(a), 172 - s * Math.sin(a) - o * Math.cos(a)]; const z = 90; const e = 230;
  return svgFigure({ height: 246, label: `Well ${D} mm in diameter with a tube ${d} mm in diameter at ${q} degrees. The oil has moved ${L} mm along the tube.`,
    body: rect('fig-water', 70, 146, 80, 54) + poly('fig-water', [at(-6, -5), at(e, -5), at(e, 5), at(-6, 5)]) + line('fig-ink', 70, 80, 70, 200) + line('fig-ink', 70, 200, 150, 200) + line('fig-ink', 150, 80, 150, 164) + line('fig-ink', 150, 178, 150, 200) + line('fig-ink', 70, 146, 150, 146) + [-5, 5].map((o) => line('fig-ink', ...at(0, o).map(n), ...at(300, o).map(n))).join('') + line('fig-guide', 150, 146, 440, 146) + loadArrow(110, 60, 110, 122) + dimText(110, 48, 'air of the duct', 'middle') + [z, e].map((s) => line('fig-dim', ...at(s, 8).map(n), ...at(s, 34).map(n))).join('') + line('fig-dim', ...at(z, 26).map(n), ...at(e, 26).map(n)) + dimText(...at((z + e) / 2 - 10, 42).map(n), `${L} mm`, 'end') + line('fig-guide', 150, 176, 330, 176) + dimText(270, 198, `${q}°`) + dimText(330, 132, `tube ${d} mm`) + dimText(110, 228, `well ${D} mm`, 'middle') });
}

export function figBaffle({ q, y1, y2 }) {
  const k = 100 / y2; const g = 180; const s = many(20, (t) => [200 + 110 * t, g - k * (y1 + (y2 - y1) * (3 * t * t - 2 * t * t * t)) - 3 * Math.sin(12 * t)]);
  return svgFigure({ height: 226, label: `Fast water ${m(y1)} m deep with ${q} cubic meters per second on each meter of width. It meets blocks on the floor and becomes ${m(y2)} m deep.`,
    body: poly('fig-water', [[40, g - y1 * k], ...s, [440, g - y2 * k], [440, g], [40, g]]) + curve('fig-ink', [[40, g - y1 * k], ...s, [440, g - y2 * k]]) + ground(30, 460, g) + poly('fig-wall', [[244, g], [244, g - 24], [250, g - 24], [272, g]]) + level(390, g - y2 * k) + loadArrow(60, R(g - (y1 * k) / 2), 130, R(g - (y1 * k) / 2)) + verticalDimension({ x: 170, ys: [R(g - y1 * k), g], labels: [`${m(y1)} m`], side: 'left' }).replace(/<text.*<\/text>/, '') + dimText(170, n(g - y1 * k - 10), `${m(y1)} m`, 'middle') + verticalDimension({ x: 410, ys: [R(g - y2 * k), g], labels: [`${m(y2)} m`], side: 'left' }) + dimText(60, 60, `${q} m³/s per meter`) + dimText(258, 212, 'blocks', 'middle') });
}
