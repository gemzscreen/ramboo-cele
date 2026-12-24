// Exam figures: wall in an earthquake, clay subgrade mixed with lime, footing with moments both ways, soil with stones in a compacted fill, consolidation ring, dam with a sheet pile and its creep path, pipe under a pressure test, main that serves houses along its length. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const level = (x, y) => poly('fig-ink-fill', [[x, y], [x - 7, y - 11], [x + 7, y - 11]]);
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const arrow = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1); const [ux, uy] = [(x2 - x1) / L, (y2 - y1) / L]; return line('fig-ink', n(x1), n(y1), n(x2 - 8 * ux), n(y2 - 8 * uy)) + poly('fig-ink-fill', [[x2, y2], [x2 - 10 * ux - 5 * uy, y2 - 10 * uy + 5 * ux], [x2 - 10 * ux + 5 * uy, y2 - 10 * uy - 5 * ux]]); };

export function figQuakeWall({ H, g, q }) {
  return svgFigure({ height: 310, label: `Wall ${m(H)} m high with level dry sand of ${g} kN/m³ and a friction angle of ${q}°, shaken by an earthquake.`,
    body: rect('fig-soil', 222, 50, 278, 200) + poly('fig-member', [[196, 50], [222, 50], [222, 250], [180, 250]]) + ground(60, 500, 250) + line('fig-ink', 222, 50, 500, 50) + verticalDimension({ x: 140, ys: [50, 250], labels: [`${m(H)} m`], side: 'left' }) + dimText(361, 130, 'dry sand', 'middle') + dimText(361, 158, `${g} kN/m³, ${q}°`, 'middle') + arrow(280, 288, 230, 288) + arrow(300, 288, 350, 288) + dimText(364, 294, 'the ground shakes') });
}

export function figLimeLayer({ t, c }) {
  let s = ''; for (let i = 0; i < 40; i++) s += circle('fig-ink-fill', 60 + ((i * 97) % 450), 124 + ((i * 37) % 50), 1.6);
  return svgFigure({ height: 270, label: `Clay subgrade whose top ${t} mm is mixed with ${c}% of lime.`,
    body: rect('fig-soil', 40, 110, 460, 130) + rect('fig-wall', 40, 110, 460, 76) + s + ground(40, 500, 110) + verticalDimension({ x: 518, ys: [110, 186], labels: [`${t} mm`] }) + dimText(270, 218, 'clay as it is', 'middle') + rect('fig-member', 130, 46, 110, 34) + circle('fig-ink-fill', 152, 92, 16) + circle('fig-ink-fill', 222, 92, 16) + dimText(260, 72, `${c}% lime mixed in`) });
}

export function figTwoMoments({ B, L, Q, Mb, Ml }) {
  const k = Math.min(300 / L, 190 / B); const w = L * k; const h = B * k; const [x, y] = [250 - w / 2, 160 - h / 2];
  return svgFigure({ height: 320, label: `Footing ${m(B)} by ${m(L)} m seen from above, with ${Q} kN and moments of ${Mb} kN·m across its width and ${Ml} kN·m along its length.`,
    body: rect('fig-member', n(x), n(y), n(w), n(h)) + rect('fig-wall', 236, 146, 28, 28) + line('fig-guide', n(x - 16), 160, n(x + w + 16), 160) + line('fig-guide', 250, n(y - 16), 250, n(y + h + 16)) + dimensionLine({ y: 278, xs: [R(x), R(x + w)], above: [''], below: '' }) + dimText(250, 302, `${m(L)} m`, 'middle') + verticalDimension({ x: R(x + w + 34), ys: [R(y), R(y + h)], labels: [`${m(B)} m`] }) + inkText(276, 140, `${Q} kN`) + dimText(276, 196, `${Ml} kN·m →`) + dimText(240, n(y + 22), `${Mb} kN·m ↑`, 'end') });
}

export function figStonySoil({ p }) {
  let s = ''; const c = Math.round(p / 2.5); for (let i = 0; i < c; i++) { const x = 90 + ((i * 131) % 330); const y = 92 + ((i * 53) % 100); s += circle('fig-member', x, y, 8 + (i % 3) * 2); }
  return svgFigure({ height: 260, label: `Compacted fill in which ${p}% of the dry mass is stones that were left out of the laboratory test.`,
    body: rect('fig-soil', 60, 70, 400, 140) + s + ground(60, 460, 210) + line('fig-ink', 60, 70, 460, 70) + dimText(60, 46, `${p}% stones by dry mass, the rest is finer soil`) });
}

export function figOedometer({ D, H0 }) {
  return svgFigure({ height: 290, label: `Clay ring ${D} mm across and ${H0} mm high between two porous stones, pressed from above.`,
    body: rect('fig-water', 90, 110, 360, 120) + line('fig-ink', 90, 90, 90, 230) + line('fig-ink', 90, 230, 450, 230) + line('fig-ink', 450, 90, 450, 230) + rect('fig-member', 150, 206, 240, 24) + rect('fig-soil', 170, 146, 200, 60) + rect('fig-wall', 156, 136, 14, 70) + rect('fig-wall', 370, 136, 14, 70) + rect('fig-member', 172, 122, 196, 24) + rect('fig-wall', 172, 104, 196, 18) + loadArrow(270, 40, 270, 102) + dimText(270, 182, `clay ${H0} mm high`, 'middle') + dimensionLine({ y: 250, xs: [170, 370], above: [''], below: '' }) + dimText(270, 276, `${D} mm`, 'middle') + dimText(284, 68, 'load') + dimText(462, 222, 'porous stone') + line('fig-guide', 392, 217, 456, 217) + dimText(462, 139, 'porous stone') + line('fig-guide', 372, 134, 456, 134) });
}

export function figCreepPath({ b, d, h }) {
  const k = 300 / b; const kd = Math.min(k, 100 / d); const x = 170; const y = 180; const D = Math.max(d * kd, 34); const hh = Math.min(100, Math.max(50, h * kd));
  return svgFigure({ height: 350, label: `Dam ${m(b)} m wide at its flat base with a sheet pile ${m(d)} m deep at its upstream end and ${m(h)} m of water.`,
    body: rect('fig-soil', 30, y, 530, 118) + rect('fig-water', 30, n(y - hh), 140, n(hh)) + level(56, y - hh) + poly('fig-member', [[x, y], [x, y - hh - 24], [x + 40, y - hh - 24], [x + 300, y - 12], [x + 300, y]]) + ground(470, 560, y) + line('fig-line-ink', x, y, x, n(y + D)) + verticalDimension({ x: 104, ys: [y, R(y + D)], labels: [`${m(d)} m`], side: 'left' }) + verticalDimension({ x: 146, ys: [R(y - hh), y], labels: [''], side: 'left' }) + dimText(138, n(y - hh / 2 + 5), `${m(h)} m`, 'end') + dimensionLine({ y: 316, xs: [x, x + 300], above: [''], below: '' }) + dimText(320, 340, `${m(b)} m`, 'middle') + dimText(516, 168, 'no water', 'middle') + dimText(340, 250, 'sand', 'middle') });
}

export function figPipeTest({ L, D, t, p }) {
  return svgFigure({ height: 240, label: `Closed steel pipe ${L} m long, ${D} mm inside with a wall of ${t} mm, full of water at ${p} MPa.`,
    body: rect('fig-soil', 40, 120, 480, 90) + rect('fig-water', 70, 140, 420, 40) + line('fig-line-ink', 70, 140, 490, 140) + line('fig-line-ink', 70, 180, 490, 180) + rect('fig-member', 58, 132, 12, 56) + rect('fig-member', 490, 132, 12, 56) + line('fig-line-ink', 110, 140, 110, 92) + rect('fig-wall', 86, 60, 48, 32) + dimText(144, 82, 'test pump') + circle('fig-member', 400, 88, 22) + line('fig-line-ink', 400, 110, 400, 140) + dimText(432, 94, `${p} MPa`) + dimText(280, 166, `${D} mm inside, wall ${t} mm`, 'middle') + ground(140, 370, 120) + dimText(280, 202, `${L} m`, 'middle') });
}

export function figServiceMain({ Q, L, D }) {
  let s = ''; for (let i = 0; i < 9; i++) { const x = 100 + i * 48; s += line('fig-ink', x, 170, x, 138) + poly('fig-member', [[x - 14, 138], [x - 14, 118], [x, 104], [x + 14, 118], [x + 14, 138]]); }
  return svgFigure({ height: 250, label: `Water main ${L} m long and ${D} mm wide that receives ${Q} L/s and gives it off evenly to houses along its length.`,
    body: s + line('fig-line-ink', 60, 170, 500, 170) + arrow(20, 170, 58, 170) + inkText(20, 156, `${Q} L/s`) + rect('fig-member', 500, 162, 8, 16) + dimText(516, 200, 'closed end', 'end') + dimensionLine({ y: 216, xs: [60, 500], above: [''], below: '' }) + dimText(280, 240, `${L} m, ${D} mm`, 'middle') });
}
