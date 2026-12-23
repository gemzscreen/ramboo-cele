// Exam figures: water under pressure, Venturi meter, pontoon, spillway model, town tank, pipe loop, flow
// net, upward seepage, field vane, footing and water table, clay layer, and three retaining works. Givens only.
import { metres as m, sub, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const water = (x1, x2, y) => line('fig-shear', x1, y, x2, y) + line('fig-shear', (x1 + x2) / 2 - 9, y + 6, (x1 + x2) / 2 + 9, y + 6);
const lines = (x, y, texts, step = 32) => texts.map((t, i) => inkText(x, y + i * step, t)).join('');
const letter = (x, y, t) => `<text class="fig-letter" x="${x}" y="${y}" text-anchor="middle">${t}</text>`;

export function figBulkWater({ rho, E, p }) {
  return svgFigure({ height: 268, label: `Seawater of ${rho} kg/m³ at the surface. At the bottom of a trench the pressure is ${p} MPa higher. Bulk modulus ${E} GPa.`,
    body: rect('fig-water', 40, 40, 320, 196) + water(40, 360, 40) + rect('fig-member', 80, 60, 56, 56) + inkText(150, 94, `1 m³, ${rho} kg/m³`) + rect('fig-member', 84, 170, 48, 48) + inkText(150, 202, 'at the bottom') + ground(40, 360, 236) + loadArrow(108, 122, 108, 164)
      + lines(400, 84, [`E = ${E} GPa`, 'pressure higher', `by ${p} MPa`]) });
}

export function figVenturi({ D1, D2, dp, C }) {
  const y = 120; const a = D1 * 0.17; const t = D2 * 0.17;
  return svgFigure({ height: 236, label: `Horizontal Venturi meter: pipe ${D1} mm, throat ${D2} mm, pressure drop ${dp} kPa, coefficient ${C}.`,
    body: poly('fig-water', [[50, y - a], [190, y - a], [270, y - t], [350, y - t], [500, y - a], [590, y - a], [590, y + a], [500, y + a], [350, y + t], [270, y + t], [190, y + a], [50, y + a]]) + [-1, 1].map((s) => path('fig-ink', `M50,${n(y + s * a)} H190 L270,${n(y + s * t)} H350 L500,${n(y + s * a)} H590`)).join('') + loadArrow(66, y, 130, y)
      + inkText(116, 36, `pipe ${D1} mm`, 'middle') + inkText(310, 36, `throat ${D2} mm`, 'middle') + inkText(320, 220, `pressure drop ${dp} kPa,  C = ${C}`, 'middle') });
}

export function figPontoon({ b, L, d, KG, tilt }) {
  const k = 34; const w = b * k; const x = 300 - w / 2; const bot = 196; const wl = bot - d * k; const top = Math.min(wl - 34, bot - KG * k - 16);
  return svgFigure({ height: 262, label: `Pontoon ${m(b)} m wide and ${L} m long with a draft of ${m(d)} m and its center of gravity ${m(KG)} m above the bottom. It heels ${tilt} degrees.`,
    body: rect('fig-water', 40, wl, 520, bot - wl + 24) + line('fig-shear', 40, wl, x, wl) + line('fig-shear', x + w, wl, 560, wl) + rect('fig-member', x, top, w, bot - top) + `<circle class="fig-ink-fill" cx="300" cy="${n(bot - KG * k)}" r="5"/>` + inkText(314, n(bot - KG * k + 6), 'G') + verticalDimension({ x: x + w + 22, ys: [wl, bot], labels: [`${m(d)} m`] }) + verticalDimension({ x: x - 22, ys: [bot - KG * k, bot], labels: [`${m(KG)} m`], side: 'left' }) + line('fig-guide', x - 22, n(bot - KG * k), 300, n(bot - KG * k))
      + dimensionLine({ y: 226, xs: [x, x + w], above: [], below: `${m(b)} m wide, ${L} m long` }) });
}

export function figSpillwayModel({ n: scale, Qp, Vm, Fm }) {
  const dam = (x, y, k) => poly('fig-member', [[x, y], [x, y - 120 * k], [x + 26 * k, y - 126 * k], [x + 56 * k, y - 96 * k], [x + 100 * k, y - 24 * k], [x + 146 * k, y]]) + rect('fig-ink-fill', x + 158 * k, y - 16 * k, 10 * k, 16 * k) + ground(x - 56 * k, x + 214 * k, y) + rect('fig-water', x - 56 * k, y - 138 * k, 56 * k, 138 * k) + water(x - 56 * k, x, y - 138 * k);
  return svgFigure({ height: 262, label: `Spillway for ${Qp} m³/s and its model at a scale of 1 to ${scale}. Model velocity ${Vm} m/s, force on the baffle block ${Fm} N.`,
    body: dam(110, 190, 1) + inkText(180, 232, `Spillway: ${Qp} m³/s`, 'middle') + dam(430, 190, 0.45) + inkText(454, 232, `Model 1:${scale}`, 'middle') + lines(410, 50, [`toe: ${Vm} m/s`, `block: ${Fm} N`]) });
}

export function figTownTank({ pop, use, Qf, tf, h }) {
  return svgFigure({ height: 252, label: `Cylindrical tank with water ${m(h)} m deep for ${pop} people using ${use} liters a day each, with a fire flow of ${Qf} L/s for ${tf} hours.`,
    body: rect('fig-water', 90, 70, 190, 130) + water(90, 280, 70) + path('fig-ink', 'M90,40 V200 H280 V40') + ground(60, 310, 200) + verticalDimension({ x: 306, ys: [70, 200], labels: [`${m(h)} m`] }) + dimensionLine({ y: 222, xs: [90, 280], above: [], below: 'D = ?' })
      + lines(400, 70, [`${pop.toLocaleString('en-US')} people`, `${use} L/day each`, `fire: ${Qf} L/s`, `for ${tf} hours`]) });
}

export function figPipeLoop({ Qin, Qa, K1, K2 }) {
  const [x1, x2, y1, y2] = [150, 470, 70, 220];
  return svgFigure({ height: 276, label: `Pipe loop ABCD. ${Qin} L/s enters at A and leaves at C. Path ABC has K of ${K1}, path ADC has K of ${K2}. The trial flow through B is ${Qa} L/s.`,
    body: path('fig-bar', `M${x1},${y1} H${x2} V${y2} H${x1} Z`) + loadArrow(50, y1, x1 - 8, y1) + loadArrow(x2 + 8, y2, 572, y2) + inkText(46, y1 - 16, `${Qin} L/s`) + inkText(574, y2 - 16, `${Qin} L/s`, 'end') + letter(x1, y1 - 16, 'A') + letter(x2, y1 - 16, 'B') + letter(x2, y2 + 32, 'C') + letter(x1, y2 + 32, 'D')
      + inkText(310, y1 + 30, `ABC: K = ${K1}`, 'middle') + inkText(310, y1 + 60, `trial ${Qa} L/s`, 'middle') + inkText(310, y2 - 16, `ADC: K = ${K2}`, 'middle') });
}

export function figFlowNet({ k, H, Nf, Nd, l, gsat }) {
  const g = 130; const wl = g - Math.max(34, H * 11);
  return svgFigure({ height: 306, label: `Sheet-pile wall in sand with a head of ${m(H)} m across it. The flow net has ${Nf} channels and ${Nd} drops, and the last square at the exit is ${m(l)} m long.`,
    body: rect('fig-soil', 40, g, 560, 140) + rect('fig-water', 40, wl, 236, g - wl) + water(40, 276, wl) + ground(284, 600, g) + line('fig-ink', 40, g, 276, g) + rect('fig-wall', 276, wl - 22, 8, 104 + g - wl) + [30, 66, 108].map((r) => path('fig-guide', `M${276 - r},${g} C${276 - r},${g + 88 + r * 0.4} ${284 + r},${g + 88 + r * 0.4} ${284 + r},${g}`)).join('') + verticalDimension({ x: 312, ys: [wl, g], labels: [`${m(H)} m`] }) + line('fig-guide', 284, wl, 320, wl)
      + inkText(66, 294, `k = ${k}×10⁻⁵ m/s`) + inkText(300, 294, `γ = ${gsat} kN/m³ saturated`) + lines(430, 40, [`${Nf} channels`, `${Nd} drops`, `last square ${m(l)} m`], 30) });
}

export function figUpwardSeepage({ z, h, Gs, e }) {
  const k = 38; const x1 = 230; const x2 = 380; const spill = 44 + h * k; const top = spill + 34; const bot = top + z * k;
  return svgFigure({ height: bot + 70, label: `Sand ${m(z)} m thick in a tank with water flowing up. The reservoir surface is ${m(h)} m above the spill level. Specific gravity ${Gs}, void ratio ${e}.`,
    body: rect('fig-water', x1, spill, x2 - x1, top - spill) + water(x1, x2, spill) + rect('fig-soil-grain', x1, top, x2 - x1, bot - top) + rect('fig-water', x1, bot, x2 - x1, 26) + path('fig-ink', `M${x1},${n(spill - 14)} V${n(bot + 26)} H${x2} V${n(spill)} h16`) + line('fig-guide', x1, bot, x2, bot)
      + rect('fig-water', 50, 44, 90, 30) + water(50, 140, 44) + path('fig-ink', `M50,28 V74 H88 M102,74 H140 V28`) + path('fig-ink', `M88,74 V${n(bot + 22)} H${x1} M102,74 V${n(bot + 8)} H${x1}`) + line('fig-guide', 140, 44, 440, 44) + line('fig-guide', x2 + 16, spill, 440, spill)
      + verticalDimension({ x: 426, ys: [44, spill], labels: [`${m(h)} m`] }) + verticalDimension({ x: 426, ys: [top, bot], labels: [`${m(z)} m`] }) + inkText((x1 + x2) / 2, top + 24, 'sand', 'middle') + inkText(160, bot + 60, `${sub('G', 's')}= ${Gs},  e = ${e}`) });
}

export function figVane({ d, T, Tr, PI }) {
  const w = d * 0.95; const h = 2 * w; const x = 190; const y = 92;
  return svgFigure({ height: y + h + 62, label: `Vane ${d} mm in diameter and ${2 * d} mm high in soft clay. Torque ${T} N·m at failure and ${Tr} N·m remolded. Plasticity index ${PI}.`,
    body: rect('fig-soil', 40, 56, 560, h + 60) + ground(40, 600, 56) + rect('fig-wall', x - 3, 20, 6, y - 20) + rect('fig-member', n(x - w / 2), y, n(w), n(h)) + line('fig-ink', x, y, x, n(y + h)) + path('fig-ink', `M${x - 30},30 A30,10 0 0 0 ${x + 30},30`) + poly('fig-ink-fill', [[x + 30, 22], [x + 24, 34], [x + 37, 33]]) + verticalDimension({ x: x + w / 2 + 22, ys: [y, y + h], labels: [`${2 * d} mm`] }) + dimensionLine({ y: y + h + 14, xs: [x - w / 2, x + w / 2], above: [], below: `${d} mm` })
      + lines(410, 100, [`failure ${T} N·m`, `remolded ${Tr} N·m`, `PI = ${PI}`]) });
}

export function figFootingWater({ B, D, g, gsat, c }) {
  const k = 50; const y = 60; const base = y + D * k; const w = B * k; const x = 240 - w / 2;
  return svgFigure({ height: base + 134, label: `Strip footing ${m(B)} m wide with its base ${m(D)} m below the ground. The water table may be deep, at the base or at the surface.`,
    body: rect('fig-soil', 40, y, 400, base - y + 96) + ground(40, 440, y) + rect('fig-member', x, base - 24, w, 24) + rect('fig-member', 226, 30, 28, base - 54) + line('fig-shear', 44, base, x - 8, base) + line('fig-shear', x + w + 8, base, 436, base) + dimText(50, base - 8, '2') + dimText(50, y + 22, '1') + line('fig-shear', 44, base + 80, 436, base + 80) + dimText(50, base + 72, '3') + verticalDimension({ x: x + w + 40, ys: [y, base], labels: [`${m(D)} m`] }) + dimensionLine({ y: base + 20, xs: [x, x + w], above: [], below: `${m(B)} m` })
      + lines(466, y + 20, [`c = ${c} kPa`, 'φ = 30°', `moist ${g}`, `saturated ${gsat}`, 'kN/m³'], 30) + dimText(40, base + 122, 'Water table: 1 at the surface, 2 at the base, 3 far below') });
}

export function figClaySettlement({ q, B, E, H, ep, Ca, t1, Sp }) {
  const x = 190; const w = B * 40; const bot = 84 + H * 17;
  return svgFigure({ height: bot + 44, label: `Square footing ${m(B)} m wide with ${q} kPa on a clay layer ${m(H)} m thick. Modulus ${E} MPa, void ratio ${ep}, secondary compression index ${Ca}.`,
    body: rect('fig-soil', 40, 84, 330, bot - 84) + ground(40, 370, 84) + rect('fig-member', x - w / 2, 62, w, 22) + loadArrow(x, 14, x, 58, `${q} kPa`, x + 14, 32) + rect('fig-wall', 40, bot, 330, 14) + inkText(x, 120, 'clay', 'middle') + dimText(x, bot + 34, 'rock', 'middle') + verticalDimension({ x: 392, ys: [84, bot], labels: [`${m(H)} m`] }) + dimText(x + w / 2 + 12, 76, `${m(B)} m`)
      + lines(470, 40, [`E = ${E} MPa`, `e = ${ep}`, `${sub('C', 'α')}= ${Ca}`, `primary ${Sp} mm`, `in ${t1} ${t1 === 1 ? 'year' : 'years'}`], 30) });
}

export function figCoulombWall({ H, g, phi, delta }) {
  const y = 50; const bot = y + H * 24;
  return svgFigure({ height: bot + 40, label: `Wall ${m(H)} m high with a rough vertical back, holding sand of ${g} kN/m³ with a friction angle of ${phi} degrees. Wall friction ${delta} degrees.`,
    body: rect('fig-soil', 240, y, 350, bot - y) + ground(240, 590, y) + poly('fig-wall', [[190, y], [240, y], [240, bot], [120, bot]]) + ground(60, 590, bot) + verticalDimension({ x: 84, ys: [y, bot], labels: [`${m(H)} m`], side: 'left' }) + lines(330, y + 34, ['dry sand', `γ = ${g} kN/m³`, `φ = ${phi}°`], 28) + inkText(258, bot - 8, `δ = ${delta}°`) });
}

export function figGravityWall({ b, B, H, g, phi, mu }) {
  const k = 46; const y = 40; const bot = y + H * k; const xb = 320; const w = B * k; const t = b * k;
  return svgFigure({ height: bot + 62, label: `Gravity wall ${m(H)} m high, ${m(b)} m wide at the top and ${m(B)} m at the base, with a vertical back and a sloping front. Sand of ${g} kN/m³ and ${phi} degrees.`,
    body: rect('fig-soil', xb, y, 270, bot - y) + ground(xb, 590, y) + poly('fig-wall', [[xb - t, y], [xb, y], [xb, bot], [xb - w, bot]]) + ground(110, 590, bot) + dimText(xb - t / 2, y - 14, `${m(b)} m`, 'middle') + dimensionLine({ y: bot + 24, xs: [xb - w, xb], above: [], below: `${m(B)} m` }) + verticalDimension({ x: 140, ys: [y, bot], labels: [`${m(H)} m`], side: 'left' })
      + lines(380, y + 40, ['dry sand', `γ = ${g} kN/m³`, `φ = ${phi}°`], 30) + inkText(380, bot + 44, `base friction ${mu}`) + dimText(xb - w - 10, bot - 8, 'toe', 'end') });
}

export function figBracedCut({ H, a, c, s, g, phi }) {
  const k = 26; const y = 40; const bot = y + H * k; const [x1, x2] = [150, 350]; const ys = [y, y + a * k, bot - c * k, bot];
  return svgFigure({ height: bot + 50, label: `Braced cut ${m(H)} m deep with struts ${m(a)} m below the top and ${m(c)} m above the bottom, ${m(s)} m apart along the cut.`,
    body: rect('fig-soil', 40, y, x1 - 40, bot - y + 24) + rect('fig-soil', x2, y, 230, bot - y + 24) + rect('fig-soil', x1, bot, x2 - x1, 24) + ground(40, x1, y) + ground(x2, 580, y) + ground(x1, x2, bot) + rect('fig-wall', x1 - 4, y - 8, 8, bot - y + 8) + rect('fig-wall', x2 - 4, y - 8, 8, bot - y + 8) + [ys[1], ys[2]].map((q) => rect('fig-member', x1 + 4, n(q - 6), x2 - x1 - 8, 12)).join('')
      + verticalDimension({ x: 256, ys, labels: [`${m(a)} m`, `${m(H - a - c)} m`, `${m(c)} m`] }) + lines(384, y + 40, [`γ = ${g} kN/m³`, `φ = ${phi}°`, 'struts every', `${m(s)} m along the cut`], 30) + verticalDimension({ x: 112, ys: [y, bot], labels: [`${m(H)} m`], side: 'left' }) });
}
