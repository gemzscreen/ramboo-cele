// Exam figures: pile in clay, Proctor mold and fill, capillary tube and drop, pump lift, pumping
// test, grain sizes, cut with a plane slip surface. Givens only.
import { metres as m, sub, svgFigure, verticalDimension, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const water = (x1, x2, y) => line('fig-shear', x1, y, x2, y) + line('fig-shear', (x1 + x2) / 2 - 9, y + 6, (x1 + x2) / 2 + 9, y + 6);
const n = (x) => x.toFixed(1);

export function figPileInClay({ b, L, c, alpha, P }) {
  const y = 84; const end = 280;
  return svgFigure({ height: 330, label: `Square pile ${b} m on a side, driven ${L} m into clay with a strength of ${c} kPa and an adhesion factor of ${alpha}. A second pile carries ${P} kN at an unknown length.`,
    body: rect('fig-soil', 30, y, 580, 226) + ground(30, 610, y) + rect('fig-member', 150, y - 18, 26, end - y + 18) + rect('fig-member', 470, y - 18, 26, 170) + loadArrow(483, 14, 483, y - 20, `${P} kN`, 498, 36)
      + verticalDimension({ x: 116, ys: [y, end], labels: [`${L} m`], side: 'left' }) + verticalDimension({ x: 516, ys: [y, y + 152], labels: ['?'] })
      + inkText(163, 48, `${b} × ${b} m`, 'middle') + inkText(320, 150, 'clay', 'middle') + inkText(320, 182, `${sub('c', 'u')}= ${c} kPa`, 'middle') + inkText(320, 214, `α = ${alpha}`, 'middle') });
}

export function figProctorMold({ M, M0, w, Gs, gf, wf }) {
  return svgFigure({ height: 262, label: `Proctor mold of 944 cubic centimeters: ${M} kg with soil, ${M0} kg empty, water content ${w} percent, specific gravity ${Gs}. In the fill the moist unit weight is ${gf} kN/m³ at ${wf} percent.`,
    body: inkText(150, 32, 'Mold at the peak', 'middle') + rect('fig-soil-grain', 40, 60, 110, 130) + rect('fig-wall', 28, 54, 12, 142) + rect('fig-wall', 150, 54, 12, 142) + rect('fig-wall', 18, 196, 154, 14) + dimText(95, 238, '944 cm³', 'middle')
      + inkText(184, 84, `full ${M} kg`) + inkText(184, 114, `empty ${M0} kg`) + inkText(184, 144, `w = ${w}%`) + inkText(184, 174, `${sub('G', 's')}= ${Gs}`)
      + inkText(490, 32, 'Finished fill', 'middle') + rect('fig-soil-grain', 370, 110, 240, 86) + ground(370, 610, 110) + inkText(490, 84, `γ = ${gf} kN/m³, w = ${wf}%`, 'middle') });
}

export function figCapillaryTube({ d, theta, D }) {
  const x = 170; const top = 92; const y = 190; const w = 26;
  return svgFigure({ height: 300, label: `Glass tube ${d} mm inside diameter dipped in water that rises in it, with a contact angle of ${theta} degrees. To the side, a drop of water ${D} mm in diameter.`,
    body: rect('fig-water', 50, y, 240, 80) + rect('fig-water', x - w / 2, top + 8, w, y - top - 8) + line('fig-shear', 50, y, x - w / 2 - 6, y) + line('fig-shear', x + w / 2 + 6, y, 290, y) + rect('fig-member', x - w / 2 - 6, 50, 6, 186) + rect('fig-member', x + w / 2, 50, 6, 186)
      + `<path class="fig-ink-line" d="M${x - w / 2},${top} Q${x},${top + 18} ${x + w / 2},${top}"/>` + line('fig-ink', 50, 150, 50, 270) + line('fig-ink', 290, 150, 290, 270) + line('fig-ink', 50, 270, 290, 270) + verticalDimension({ x: 220, ys: [top + 8, y], labels: ['?'] })
      + inkText(x, 34, `tube ${d} mm`, 'middle') + inkText(262, 96, `angle ${theta}°`) + `<circle class="fig-water" cx="500" cy="150" r="46"/><circle class="fig-ink-line" cx="500" cy="150" r="46"/>` + inkText(500, 230, `drop ${D} mm`, 'middle') });
}

export function figPumpLift({ Q, z, hf, ep, em }) {
  return svgFigure({ height: 326, label: `Pump raising ${Q} L/s from a sump to a tank ${z} m higher. Head lost ${hf} m, pump efficiency ${ep} percent, motor efficiency ${em} percent.`,
    body: rect('fig-water', 40, 256, 120, 40) + water(40, 160, 256) + line('fig-ink', 40, 236, 40, 296) + line('fig-ink', 160, 236, 160, 296) + line('fig-ink', 40, 296, 160, 296)
      + line('fig-ink', 120, 280, 120, 216) + line('fig-ink', 120, 216, 340, 216) + line('fig-ink', 340, 216, 340, 110) + line('fig-ink', 340, 110, 400, 110) + `<circle class="fig-member" cx="220" cy="216" r="24"/>` + inkText(220, 222, 'P', 'middle')
      + rect('fig-water', 400, 66, 140, 64) + water(400, 540, 66) + line('fig-ink', 400, 44, 400, 130) + line('fig-ink', 540, 44, 540, 130) + line('fig-ink', 400, 130, 540, 130) + line('fig-ink', 420, 130, 420, 296) + line('fig-ink', 520, 130, 520, 296) + line('fig-guide', 160, 256, 590, 256) + line('fig-guide', 540, 66, 590, 66)
      + verticalDimension({ x: 574, ys: [66, 256], labels: [`${z} m`] }) + inkText(40, 40, `Q = ${Q} L/s`) + inkText(40, 70, `head lost ${hf} m`) + inkText(40, 100, `pump ${ep}%`) + inkText(40, 130, `motor ${em}%`) });
}

export function figConfinedWell({ Q, b, r1, r2, s1, s2 }) {
  const y = 64; const top = 210; const bot = 286; const st = 92; const pw = 110; const o1 = 280; const o2 = 500;
  const obs = (x, yy, s) => rect('fig-member', x - 7, y - 10, 14, bot - y + 10) + line('fig-shear', x - 7, yy, x + 7, yy) + verticalDimension({ x: x + 24, ys: [st, yy], labels: [`${m(s)} m`] });
  return svgFigure({ height: 372, label: `Well pumping ${Q} L/s from a confined aquifer ${b} m thick. Drawdown ${m(s1)} m in a well ${r1} m away and ${m(s2)} m in a well ${r2} m away.`,
    body: rect('fig-soil', 20, y, 600, top - y) + rect('fig-soil-grain', 20, top, 600, bot - top) + ground(20, 620, y) + line('fig-ink', 20, top, 620, top) + line('fig-ink', 20, bot, 620, bot) + line('fig-guide', 20, st, 620, st)
      + rect('fig-member', pw - 11, y - 10, 22, bot - y + 10) + loadArrow(pw, y - 12, pw, 14, `${Q} L/s`, pw + 16, 34) + obs(o1, 142, s1) + obs(o2, 114, s2)
      + inkText(400, 254, `aquifer ${b} m thick`, 'middle') + line('fig-dim', pw, 312, o1, 312) + dimText((pw + o1) / 2, 304, `${r1} m`, 'middle') + line('fig-dim', pw, 344, o2, 344) + dimText((pw + o2) / 2, 336, `${r2} m`, 'middle') + [[pw, 312], [o1, 312], [pw, 344], [o2, 344]].map(([x, yy]) => line('fig-dim', x, yy - 6, x, yy + 6)).join('') });
}

export function figGrainSizes({ D10, D30, D60, F4, F200 }) {
  // Percent finer against grain size on a log scale, coarse on the left.
  const X = (d) => 90 + ((Math.log10(30) - Math.log10(d)) / (Math.log10(30) - Math.log10(0.05))) * 500; const Y = (p) => 250 - p * 2;
  const pts = [[D10, 10], [D30, 30], [D60, 60]];
  const grid = [0, 20, 40, 60, 80, 100].map((p) => line('fig-guide', 90, Y(p), 590, Y(p)) + dimText(80, Y(p) + 6, `${p}`, 'end')).join('') + [10, 1, 0.1].map((d) => line('fig-guide', X(d), Y(100), X(d), Y(0)) + dimText(X(d), 276, `${d}`, 'middle')).join('');
  const all = [[0.075, F200], ...pts, [4.75, F4]].sort((a, b) => a[0] - b[0]);
  return svgFigure({ height: 324, label: `Grain size curve: 10 percent finer than ${D10} mm, 30 percent finer than ${D30} mm, 60 percent finer than ${D60} mm. ${F4} percent passes the No. 4 sieve and ${F200} percent the No. 200.`,
    body: grid + `<polyline class="fig-ink-line" points="${all.map(([d, p]) => `${n(X(d))},${n(Y(p))}`).join(' ')}"/>` + all.map(([d, p]) => `<circle class="fig-ink-fill" cx="${n(X(d))}" cy="${n(Y(p))}" r="5"/>`).join('') + dimText(340, 306, 'grain size, mm', 'middle') + dimText(90, 32, 'percent finer') });
}

export function figPlaneSlide({ H, beta, theta, c, phi, g }) {
  const r = Math.PI / 180; const k = 170; const x = 120; const y = 250; const top = y - k; const xf = x + k / Math.tan(beta * r); const xp = x + k / Math.tan(theta * r);
  return svgFigure({ height: 300, label: `Cut ${m(H)} m high with a face at ${beta} degrees and a possible slip plane through the toe at ${theta} degrees. Cohesion ${c} kPa, friction angle ${phi} degrees, unit weight ${g} kN/m³.`,
    body: `<polygon class="fig-soil" points="${x},${y} ${n(xf)},${top} 610,${top} 610,${y + 30} 30,${y + 30} 30,${y}"/>` + line('fig-ink', 30, y, x, y) + line('fig-ink', x, y, n(xf), top) + line('fig-ink', n(xf), top, 610, top) + line('fig-shear', x, y, n(xp), top) + line('fig-guide', x, y, 400, y)
      + verticalDimension({ x: 78, ys: [top, y], labels: [`${m(H)} m`], side: 'left' }) + dimText(x + 104, y - 14, `plane ${theta}°`) + dimText(n(xf), top - 14, `face ${beta}°`, 'middle')
      + inkText(440, 136, `γ = ${g} kN/m³`) + inkText(440, 168, `c = ${c} kPa`) + inkText(440, 200, `φ = ${phi}°`) });
}
