// Exam figures: three reservoirs, two tanks with a hole, log in a flume, dam with two slopes, bus and its model, bored hole
// with slurry, anchor block, filter layer, spring with a tank and a footing over a water table. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const water = (x1, x2, y) => line('fig-shear', n(x1), n(y), n(x2), n(y)) + line('fig-shear', n((x1 + x2) / 2 - 9), n(y + 6), n((x1 + x2) / 2 + 9), n(y + 6));
const tank = (x, y, w, h) => rect('fig-water', x, y, w, h) + line('fig-ink', x, y - 16, x, y + h) + line('fig-ink', x + w, y - 16, x + w, y + h) + line('fig-ink', x, y + h, x + w, y + h) + water(x, x + w, y);

export function figThreeReservoirs({ zA, HJ, zB, L1, D1, L2, D2, L3, D3 }) {
  const jx = 262; const jy = 226;
  return svgFigure({ height: 372, label: `Reservoir A at ${zA} m feeds junction J, where water stands at ${HJ} m in an open tube. Pipes from J lead to reservoir B at ${zB} m and to reservoir C, whose level is not known. Not to scale.`,
    body: tank(30, 56, 90, 60) + tank(480, 126, 90, 50) + tank(480, 272, 90, 50) + line('fig-member', 76, 116, jx, jy) + line('fig-member', jx, jy, 480, 164) + line('fig-member', jx, jy, 480, 308) + line('fig-shear', jx, jy, jx, 92) + line('fig-ink', jx - 7, jy - 6, jx - 7, 70) + line('fig-ink', jx + 7, jy - 6, jx + 7, 70) + line('fig-shear', jx - 7, 92, jx + 7, 92) + ring('fig-ink-fill', jx, jy, 5)
      + inkText(75, 26, `A: ${zA} m`, 'middle') + inkText(525, 98, `B: ${zB} m`, 'middle') + inkText(525, 246, 'C: level not known', 'middle') + dimText(40, 352, 'not to scale') + dimText(jx + 16, 88, `${HJ} m`) + inkText(jx, jy + 28, 'J', 'middle') + dimText(150, 204, `${L1} m`, 'end') + dimText(150, 224, `${D1} mm`, 'end') + dimText(372, 158, `${L2} m, ${D2} mm`, 'middle') + dimText(372, 306, `${L3} m, ${D3} mm`, 'end') });
}

export function figTwoTanksLevel({ A1, A2, H, d }) {
  const w1 = A1 >= A2 ? 230 : 230 * Math.max(0.5, A1 / A2); const w2 = A1 >= A2 ? 230 * Math.max(0.5, A2 / A1) : 230; const x = 40; const c = x + w1; const e = c + w2; const y1 = 60; const y2 = 130; const b = 226;
  return svgFigure({ height: 290, label: `Two open tanks side by side, ${A1} and ${A2} square meters in plan. The water in the first is ${m(H)} m higher. A hole ${d} mm in diameter joins them near the bottom.`,
    body: rect('fig-water', x, y1, n(w1), b - y1) + rect('fig-water', n(c), y2, n(w2), b - y2) + water(x, c, y1) + water(c, e, y2) + line('fig-ink', x, 36, x, b) + line('fig-ink', n(e), 36, n(e), b) + line('fig-ink', x, b, n(e), b) + line('fig-member', n(c), 36, n(c), 196) + line('fig-member', n(c), 210, n(c), b) + line('fig-guide', n(c), y1, n(e + 16), y1) + verticalDimension({ x: Math.round(e + 16), ys: [y1, y2], labels: [`${m(H)} m`] }) + inkText(n(x + w1 / 2), 110, `${A1} m²`, 'middle') + inkText(n(c + w2 / 2), 176, `${A2} m²`, 'middle') + dimText(n(c), b + 30, `hole ${d} mm`, 'middle') });
}

export function figLogWeir({ D, L, s }) {
  const g = 222; const r = 80; const x = 290;
  return svgFigure({ height: 268, label: `Round log ${m(D)} m in diameter and ${m(L)} m long on the floor of a flume, with water up to its top on the left and none on the right.`,
    body: rect('fig-water', 30, g - 2 * r, x - 30, 2 * r) + ring('fig-hole', x, g - r, r) + ring('fig-member', x, g - r, r) + water(30, 200, g - 2 * r) + ground(30, 570, g) + rect('fig-wall', x + r, g - 2 * r + 20, 12, 2 * r - 20) + verticalDimension({ x: x + r + 40, ys: [g - 2 * r, g], labels: [`${m(D)} m`] }) + inkText(x, g - r - 4, 'log', 'middle') + dimText(x, g - r + 20, `s = ${s}`, 'middle') + dimText(x + r + 6, 46, 'smooth post', 'start') + dimText(110, 38, `length ${m(L)} m`, 'middle') });
}

export function figSlopedFaceDam({ H, h, t, a, c }) {
  const B = a + t + c; const k = Math.min(200 / H, 300 / B); const x = 190; const g = 40 + H * k; const X = (u) => x + u * k; const y = g - h * k; const s = (a * h) / H;
  return svgFigure({ height: Math.round(g + 62), label: `Concrete dam ${H} m high with water ${h} m deep. The top is ${m(t)} m wide, the upstream slope covers ${m(a)} m of the base and the downstream slope ${m(c)} m.`,
    body: poly('fig-water', [[40, y], [X(s), y], [X(0), g], [40, g]]) + poly('fig-wall', [[X(0), g], [X(a), 40], [X(a + t), 40], [X(B), g]]) + water(40, X(s) - 6, y) + ground(30, Math.max(X(B) + 40, 420), g) + verticalDimension({ x: 72, ys: [y, g], labels: [`${h} m`] }) + verticalDimension({ x: X(B) + 30, ys: [40, g], labels: [`${H} m`] }) + dimensionLine({ y: 20, xs: [X(a), X(a + t)], above: [], below: '' }) + dimText(n(X(a + t) + 12), 25, `${m(t)} m`) + dimensionLine({ y: g + 22, xs: [X(0), X(a), X(a + t), X(B)], above: [], below: '' }) + dimText(n(X(a / 2)), g + 46, m(a), 'middle') + dimText(n(X(a + t + c / 2)), g + 46, `${m(c)} m`, 'middle') });
}

export function figBusDrag({ A, n: scale, Vm, Fm, V }) {
  const bus = (x, y, k) => rect('fig-member', x, y, 230 * k, 84 * k, 8 * k) + rect('fig-hole', x + 12 * k, y + 12 * k, 206 * k, 28 * k, 3 * k) + ring('fig-wall', x + 48 * k, y + 86 * k, 15 * k) + ring('fig-wall', x + 184 * k, y + 86 * k, 15 * k);
  return svgFigure({ height: 262, label: `Model of a bus at a scale of 1 to ${scale} in air at ${Vm} m/s, with a drag of ${Fm} N, and the bus with a front area of ${A} square meters.`,
    body: line('fig-ink', 24, 60, 250, 60) + line('fig-ink', 24, 190, 250, 190) + [84, 126, 168].map((y) => loadArrow(28, y, 74, y)).join('') + bus(104, 100, 0.42) + rect('fig-wall', 148, 144, 8, 46) + loadArrow(206, 118, 246, 118) + dimText(137, 46, `air ${Vm} m/s`, 'middle') + inkText(137, 218, `model 1 to ${scale}`, 'middle') + dimText(137, 242, `drag ${Fm} N`, 'middle')
      + bus(316, 82, 1) + ground(296, 570, 184) + loadArrow(420, 60, 350, 60) + dimText(430, 65, `${V} km/h`) + inkText(431, 218, `bus, front ${A} m²`, 'middle') });
}

export function figPileSlurry({ r2, z, zw }) {
  const y = 44; const b = 256; const w = y + Math.max(24, ((b - y) * zw) / z);
  return svgFigure({ height: 294, label: `Bored hole ${z} m deep, full of slurry of ${r2} kilograms per cubic meter up to the ground. The water table is ${m(zw)} m below the ground.`,
    body: rect('fig-soil', 40, y, 480, 234) + line('fig-shear', 40, n(w), 230, n(w)) + line('fig-shear', 310, n(w), 520, n(w)) + rect('fig-hole', 230, y - 1, 80, b - y) + rect('fig-water', 230, y, 80, b - y) + line('fig-ink', 230, y, 230, b) + line('fig-ink', 310, y, 310, b) + line('fig-ink', 230, b, 310, b) + ground(40, 230, y) + ground(310, 520, y) + water(230, 310, y) + verticalDimension({ x: 206, ys: [y, b], labels: [`${z} m`], side: 'left' }) + verticalDimension({ x: 350, ys: [y, w], labels: [`${m(zw)} m`] }) + inkText(270, 28, 'slurry', 'middle') + inkText(336, 206, 'saturated soil') });
}

export function figAnchorBlock({ H, y: g, q, T }) {
  const y = 62; const h = 120;
  return svgFigure({ height: 262, label: `Anchor block from the ground down to ${m(H)} m in sand of ${g} kN/m³ with a friction angle of ${q} degrees. A tie rod joins it to a sheet pile wall.`,
    body: rect('fig-soil', 100, y, 470, 160) + ground(100, 440, y) + ground(470, 570, y) + rect('fig-member', 92, y - 14, 10, 194) + rect('fig-wall', 440, y, 30, h) + loadArrow(438, y + 80, 352, y + 80) + line('fig-ink', 102, y + 80, 354, y + 80) + verticalDimension({ x: 496, ys: [y, y + h], labels: [`${m(H)} m`] }) + dimText(270, y + 68, `tie rod, ${T} kN each`, 'middle') + inkText(455, 34, 'anchor block', 'middle') + inkText(97, 34, 'wall', 'middle') + dimText(270, 200, `sand: ${g} kN/m³, ${q}°`, 'middle') });
}

export function figFilterLayer({ D85, D15, t }) {
  const y = 50; const b = 230; const grain = (x0, w, step, r) => Array.from({ length: Math.floor((b - y) / step) * Math.floor(w / step) }, (_, i) => { const c = Math.floor(w / step); const k = Math.floor(i / c); return ring('fig-ink-fill', x0 + (i % c + 0.5) * step + (k % 2 ? step / 4 : -step / 4), y + (k + 0.6) * step, r); }).join('');
  return svgFigure({ height: 300, label: `Wall with a filter layer ${t} mm thick behind it, then the soil with D85 of ${D85} mm and D15 of ${D15} mm.`,
    body: rect('fig-wall', 90, y - 14, 44, b - y + 14) + rect('fig-soil', 214, y, 340, b - y) + grain(134, 80, 20, 3.6) + line('fig-ink', 214, y, 214, b) + ground(134, 560, y) + line('fig-ink', 134, b, 554, b) + [104, 160].map((q) => loadArrow(286, q, 222, q)).join('') + dimensionLine({ y: b + 22, xs: [134, 214], above: [], below: `${t} mm` }) + inkText(112, 24, 'wall', 'middle') + inkText(174, 38, 'filter', 'middle') + inkText(320, 108, 'soil') + dimText(320, 138, `D85 = ${D85} mm`) + dimText(320, 164, `D15 = ${D15} mm`) + loadArrow(174, 60, 174, 222) });
}

export function figSpringSource({ Q, P0, r }) {
  const house = (x, y) => rect('fig-wall', x, y, 34, 26) + poly('fig-member', [[x - 5, y], [x + 39, y], [x + 17, y - 18]]);
  return svgFigure({ height: 250, label: `Spring that gives ${Q} L/s, a tank and a village of ${P0} people that grows by ${r} percent a year.`,
    body: poly('fig-soil', [[30, 90], [130, 90], [210, 150], [350, 170], [400, 206], [570, 206], [570, 226], [30, 226]]) + line('fig-ink', 30, 90, 130, 90) + line('fig-ink', 130, 90, 210, 150) + line('fig-ink', 210, 150, 350, 170) + line('fig-ink', 350, 170, 400, 206) + line('fig-ink', 400, 206, 570, 206) + ring('fig-shear', 150, 105, 6) + line('fig-shear', 150, 105, 250, 128) + tank(250, 112, 76, 52) + line('fig-shear', 326, 158, 400, 196) + house(420, 180) + house(474, 180) + house(526, 180)
      + inkText(150, 66, `spring ${Q} L/s`, 'middle') + inkText(288, 82, 'tank', 'middle') + inkText(486, 124, `${P0} people`, 'middle') + dimText(486, 148, `+${r}% a year`, 'middle') });
}

export function figPartialWater({ B, D, dw, y: g, ys }) {
  const k = Math.min(230 / (D + B + 0.2), 90); const w = B * k; const cx = 270; const y = 40; const b = y + D * k; const s = b + dw * k; const e = b + B * k;
  return svgFigure({ height: Math.round(e + 34), label: `Strip footing ${m(B)} m wide at ${m(D)} m below the ground. The water table is ${m(dw)} m below the base. The sand weighs ${g} kN/m³ above it and ${ys} kN/m³ below it.`,
    body: rect('fig-soil', 40, y, 500, n(e - y + 20)) + rect('fig-water', 40, n(s), 500, n(e - s + 20)) + water(40, 200, s) + line('fig-shear', 200, n(s), 540, n(s)) + ground(40, cx - 12, y) + ground(cx + 12, 540, y) + rect('fig-wall', n(cx - w / 2), n(b - 18), n(w), 18) + rect('fig-wall', cx - 10, 18, 20, n(b - 36)) + dimensionLine({ y: b + 18, xs: [cx - w / 2, cx + w / 2], above: [], below: '' }) + dimText(cx, n(b + 40), `${m(B)} m`, 'middle') + verticalDimension({ x: Math.round(cx + w / 2 + 40), ys: [y, b, s], labels: [`${m(D)} m`, `${m(dw)} m`] }) + dimText(50, n((y + s) / 2), `${g} kN/m³`) + dimText(50, n(e + 8), `${ys} kN/m³`) });
}
