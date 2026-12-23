// Exam figures: eccentric footing, moving U-tube, hydrometer, reducing bend, turbine, well in an unconfined aquifer,
// preloaded clay, circular slip, constant-head test and plate load test. Givens only.
import { slipShape } from '../models/undrainedSlip.js';
import { metres as m, sub, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const water = (x1, x2, y) => line('fig-shear', x1, n(y), x2, n(y)) + line('fig-shear', (x1 + x2) / 2 - 9, n(y + 6), (x1 + x2) / 2 + 9, n(y + 6));
const lines = (x, y, texts, step = 34) => texts.map((t, i) => inkText(x, y + i * step, t)).join('');
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;

export function figEccentricBase({ B, L, P, M, D }) {
  const k = 210 / B; const x = 230; const w = B * k; const [x1, x2] = [x - w / 2, x + w / 2]; const gl = 130; const base = gl + Math.min(110, D * 60);
  return svgFigure({ height: base + 60, label: `Footing ${m(B)} m wide and ${m(L)} m long with its base ${m(D)} m below the ground, carrying ${P} kN and a moment of ${M} kN·m about its long axis.`,
    body: ground(40, x - 22, gl) + ground(x + 22, 420, gl) + rect('fig-wall', x - 18, 84, 36, base - 28 - 84) + rect('fig-wall', n(x1), n(base - 28), n(w), 28)
      + loadArrow(x, 26, x, 82, `P = ${P} kN`, x - 14, 44, 'end') + path('fig-ink', `M${x + 6},58 A30,30 0 0 1 ${x + 44},88`) + poly('fig-ink-fill', [[x + 44, 98], [x + 37, 84], [x + 51, 84]])
      + dimensionLine({ y: base + 24, xs: [x1, x2], above: [], below: `B = ${m(B)} m` })
      + lines(446, 70, [`M = ${M} kN·m`, `L = ${m(L)} m`, `depth ${m(D)} m`]) });
}

export function figUTube({ b, y, a, N }) {
  const k = Math.min(300 / b, 150 / y, 620); const x1 = 90; const x2 = x1 + b * k; const w = 16; const floor = 236; const wl = floor - y * k; const top = 40;
  return svgFigure({ height: 300, label: `U-tube with two upright legs ${m(b)} m apart, open at the top, with water ${m(y)} m above the base in each leg.`,
    body: rect('fig-water', n(x1 - w / 2), n(wl), w, n(floor - wl)) + rect('fig-water', n(x2 - w / 2), n(wl), w, n(floor - wl)) + rect('fig-water', n(x1 - w / 2), floor - w / 2, n(x2 - x1 + w), w)
      + path('fig-ink', `M${n(x1 - w / 2)},${top} V${floor + w / 2} H${n(x2 + w / 2)} V${top}`) + path('fig-ink', `M${n(x1 + w / 2)},${top} V${floor - w / 2} H${n(x2 - w / 2)} V${top}`)
      + line('fig-guide', x1, top - 14, x1, floor + 26) + line('fig-guide', n(x2 - w / 2), n(wl), n(x1 + w / 2), n(wl))
      + dimensionLine({ y: floor + 32, xs: [x1, x2], above: [], below: `${m(b)} m` })
      + lines(446, 70, [`water ${m(y)} m deep`, 'in each leg', `a = ${m(a)} m/s²`, `then ${N} rpm`]) });
}

export function figHydrometer({ m: mass, d, h }) {
  const x = 170; const wl = 110; const one = (cx, lift) => rect('fig-hole-open', cx - 7, 30 - lift, 14, 126) + `<ellipse class="fig-member" cx="${cx}" cy="${190 - lift}" rx="26" ry="38"/>` + line('fig-ink', cx - 7, wl, cx + 7, wl);
  const jar = (cx) => rect('fig-water', cx - 52, wl, 104, 150) + path('fig-ink', `M${cx - 52},76 V260 H${cx + 52} V76`) + line('fig-shear', cx - 52, wl, cx + 52, wl);
  return svgFigure({ height: 306, label: `Hydrometer of ${mass} g with a stem ${d} mm in diameter, floating in water and in a heavier liquid, where ${h} mm more of the stem shows.`,
    body: jar(x - 70) + one(x - 70, 0) + jar(x + 90) + one(x + 90, 24) + inkText(x - 70, 290, 'water', 'middle') + inkText(x + 90, 290, 'liquid', 'middle')
      + lines(446, 90, [`mass ${mass} g`, `stem ${d} mm`, `${h} mm more shows`]) });
}

export function figPipeBend({ D1, D2, Q, p1 }) {
  const k = 90 / D1; const a = (D1 * k) / 2; const b = (D2 * k) / 2; const y = 200; const x = 270;
  return svgFigure({ height: 300, label: `Level 90-degree bend seen from above. The inlet is ${D1} mm and the outlet ${D2} mm in diameter. The flow is ${Q} L/s and the inlet pressure ${p1} kPa.`,
    body: `<path class="fig-water" d="M70,${y - a} H170 Q${n(x - b)},${y - a} ${n(x - b)},100 V40 H${n(x + b)} V110 Q${n(x + b)},${y + a} 170,${y + a} H70 Z"/>`
      + path('fig-ink', `M70,${y - a} H170 Q${n(x - b)},${y - a} ${n(x - b)},100 V40`) + path('fig-ink', `M70,${y + a} H170 Q${n(x + b)},${y + a} ${n(x + b)},110 V40`)
      + line('fig-guide', 170, y - a, 170, y + a) + line('fig-guide', n(x - b), 100, n(x + b), 100)
      + loadArrow(84, y, 150, y) + loadArrow(x, 92, x, 46)
      + inkText(70, y + a + 34, `${D1} mm`) + inkText(n(x + b + 16), 66, `${D2} mm`)
      + lines(446, 120, [`Q = ${Q} L/s`, `${sub('p', '1')} = ${p1} kPa`, 'no losses']) });
}

export function figTurbine({ H, D, L, f }) {
  return svgFigure({ height: 316, label: `Reservoir, penstock and turbine. The gross head is ${H} m. The penstock is ${L} m long and ${D} mm in diameter.`,
    body: rect('fig-water', 40, 62, 120, 80) + path('fig-ink', 'M40,44 V142 H160') + path('fig-ink', 'M160,44 V112') + water(40, 160, 62)
      + `<polygon class="fig-water" points="160,112 176,112 356,228 356,244 340,244 160,142"/>` + path('fig-ink', 'M160,112 H176 L348,224') + path('fig-ink', 'M160,142 L336,246')
      + `<circle class="fig-member" cx="362" cy="246" r="26"/>` + inkText(362, 253, 'T', 'middle') + rect('fig-water', 350, 272, 100, 22) + water(350, 450, 272)
      + line('fig-guide', 160, 62, 418, 62) + verticalDimension({ x: 408, ys: [62, 272], labels: [`${H} m`] })
      + lines(478, 90, [`L = ${L} m`, `D = ${D} mm`, `f = ${f}`]) });
}

export function figTableWell({ H, Q, r1, s1, r2, s2 }) {
  const gl = 56; const top = 84; const bot = 250; const x0 = 90; const X = (r) => x0 + (r / r2) * 250; const c = ((H - s2) ** 2 - (H - s1) ** 2) / Math.log(r2 / r1); const Y = (r) => bot - (Math.min(H, Math.sqrt(Math.max(0, (H - s1) ** 2 + c * Math.log(r / r1)))) / H) * (bot - top);
  const pts = []; for (let i = 0; i <= 40; i++) { const r = Math.max(0.15, (10 / 250) * r2 * 0.8) + (i / 40) ** 2 * (1.27 * r2 - 0.04 * r2); pts.push(`${n(X(r))},${n(Y(r))}`); }
  const pipe = (r) => rect('fig-hole-open', n(X(r) - 4), 40, 8, bot - 40) + line('fig-shear', n(X(r) - 4), n(Y(r)), n(X(r) + 4), n(Y(r)));
  return svgFigure({ height: 300, label: `Well pumped at ${Q} L/s that reaches the bottom of an unconfined aquifer with ${m(H)} m of water. The drawdown is ${m(s1)} m at ${r1} m and ${m(s2)} m at ${r2} m from the well.`,
    body: rect('fig-soil', 40, gl, 370, bot - gl) + ground(40, 410, gl) + line('fig-guide', 40, top, 410, top) + `<polyline class="fig-line-shear" points="${pts.join(' ')}"/>`
      + rect('fig-hole-open', x0 - 8, 30, 16, bot - 30) + pipe(r1) + pipe(r2) + rect('fig-wall', 40, bot, 370, 14) + inkText(x0 - 14, 290, 'well', 'middle') + inkText(n(X(r1) + 12), 290, `${r1} m`, 'middle') + inkText(n(X(r2)), 290, `${r2} m`, 'middle')
      + lines(436, 70, [`Q = ${Q} L/s`, `H = ${m(H)} m`, 'drawdown:', `${m(s1)} m at ${r1} m`, `${m(s2)} m at ${r2} m`]) });
}

export function figPreloadedClay({ H, s0, dq }) {
  const top = 116; const h = Math.min(120, 40 + H * 14);
  let load = ''; for (let i = 0; i < 6; i++) load += loadArrow(90 + i * 56, 16, 90 + i * 56, 56);
  return svgFigure({ height: top + h + 60, label: `Clay layer ${m(H)} m thick between two sand layers. A wide fill adds ${dq} kPa.`,
    body: load + ground(50, 410, 58) + rect('fig-soil', 50, 58, 360, top - 58) + rect('fig-member', 50, top, 360, h) + rect('fig-soil', 50, top + h, 360, 34) + inkText(110, 96, 'sand', 'middle') + inkText(110, top + h / 2 + 7, 'clay', 'middle') + inkText(110, top + h + 26, 'sand', 'middle')
      + dot(230, top + h / 2) + inkText(244, n(top + h / 2 + 7), `${s0} kPa now`) + verticalDimension({ x: 432, ys: [top, top + h], labels: [`${m(H)} m`] }) + inkText(436, 44, `fill, ${dq} kPa`) });
}

export function figSlipCircle(v) {
  const { R, th, x, y } = v; const s = slipShape(v); const ox = 170 - (s.a[0] + s.b[0]) * 4; const oy = 30; const k = 236 / R; const at = ([p, q]) => [ox + p * k, oy + q * k]; const a = at(s.a); const b = at(s.b); const brow = at(s.brow);
  const arc = `A${n(R * k)},${n(R * k)} 0 0 1 ${n(a[0])},${n(a[1])}`; const mid = (b[1] + oy + Math.sqrt(R * R - x * x) * k) / 2;
  return svgFigure({ height: 312, label: `Clay slope with a circular slip of radius ${m(R)} m and a central angle of ${th} degrees. The weight of the sliding soil acts ${m(x)} m from the vertical through the center, toward the crest.`,
    body: `<path class="fig-soil" d="M${n(a[0])},${n(a[1])} L${n(brow[0])},${n(brow[1])} L${n(b[0])},${n(b[1])} ${arc} Z"/>` + path('fig-ink', `M20,${n(a[1])} H${n(a[0])} L${n(brow[0])},${n(brow[1])} H${n(Math.min(b[0] + 40, 440))}`)
      + path('fig-line-shear', `M${n(b[0])},${n(b[1])} ${arc}`) + dot(ox, oy) + inkText(n(ox - 14), oy + 6, 'O', 'end') + line('fig-guide', n(ox), oy, n(a[0]), n(a[1])) + line('fig-guide', n(ox), oy, n(b[0]), n(b[1])) + line('fig-guide', n(ox), oy, n(ox), 296)
      + loadArrow(ox + x * k, mid - 26, ox + x * k, mid + 26, 'W', n(ox + x * k + 12), n(mid + 6))
      + lines(470, 70, [`R = ${m(R)} m`, `angle ${th}°`, `W at ${m(x)} m`, 'from the vertical', 'through O']) });
}

export function figConstantHead({ d, L, h }) {
  return svgFigure({ height: 316, label: `Constant-head test. Water flows down through a sand sample ${d} mm in diameter and ${L} mm long under a head difference of ${h} mm.`,
    body: rect('fig-water', 120, 60, 90, 80) + rect('fig-soil', 120, 140, 90, 90) + rect('fig-water', 120, 230, 90, 24) + path('fig-ink', 'M120,40 V254 H290 V196') + path('fig-ink', 'M210,40 V234 H270 V196') + rect('fig-water', 210, 234, 80, 20) + rect('fig-water', 270, 200, 20, 40) + water(120, 210, 60)
      + line('fig-ink', 120, 140, 210, 140) + line('fig-ink', 120, 230, 210, 230) + inkText(165, 192, 'sand', 'middle') + verticalDimension({ x: 98, ys: [140, 230], labels: [`${L} mm`], side: 'left' })
      + line('fig-guide', 210, 60, 370, 60) + line('fig-guide', 270, 200, 370, 200) + verticalDimension({ x: 350, ys: [60, 200], labels: [`${h} mm`] }) + path('fig-ink', 'M296,212 V290 H350 V212') + rect('fig-water', 296, 256, 54, 34)
      + dimText(165, 284, `${d} mm`, 'middle') + inkText(446, 96, `sample ${d} mm`) + inkText(446, 130, 'in diameter') });
}

export function figPlateTest({ qp, B }) {
  const w = Math.min(190, 60 + B * 55);
  return svgFigure({ height: 236, label: `Load test on a square plate of 300 mm that failed at ${qp} kPa, beside a square footing ${m(B)} m wide on the same sand.`,
    body: rect('fig-soil', 40, 130, 560, 60) + ground(40, 600, 130) + rect('fig-member', 130, 120, 40, 10) + loadArrow(150, 50, 150, 118) + rect('fig-wall', 420 - w / 2, 102, w, 28) + rect('fig-wall', 402, 60, 36, 42)
      + inkText(150, 34, `fails at ${qp} kPa`, 'middle') + dimText(150, 222, '300 mm plate', 'middle') + dimensionLine({ y: 206, xs: [420 - w / 2, 420 + w / 2], above: [], below: '' }) + inkText(420, 44, `footing, B = ${m(B)} m`, 'middle') });
}
