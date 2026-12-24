// Exam figures: gauge between two pipes, half-round shell under water, road culverts, Pitot tube, wheel over a pipe, shear box with dense sand, borrow pit and fill, tank below the water table. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const level = (x, y) => poly('fig-ink-fill', [[x, y], [x - 7, y - 11], [x + 7, y - 11]]);
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const arrow = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1); const [ux, uy] = [(x2 - x1) / L, (y2 - y1) / L]; return line('fig-ink', x1, y1, n(x2 - 8 * ux), n(y2 - 8 * uy)) + poly('fig-ink-fill', [[x2, y2], [x2 - 10 * ux - 5 * uy, y2 - 10 * uy + 5 * ux], [x2 - 10 * ux + 5 * uy, y2 - 10 * uy - 5 * ux]]); };

export function figTwoPipeGauge({ a, z, h, s }) {
  const [yB, yA] = [60, 130]; const L = 240; const R = L - 55; const W = 14; const [xl, xr] = [200, 330]; const g = 285;
  return svgFigure({ height: 316, label: `Mercury gauge between water pipe A and oil pipe B, ${m(z)} m higher. Mercury is ${m(a)} m below A and ${m(h)} m higher on the side of B.`,
    body: rect('fig-water', 144, yA - 7, xl + W - 144, W) + rect('fig-water', xl, yA - 7, W, L - yA + 7) + line('fig-ink', 144, yA - 7, xl + W, yA - 7) + line('fig-ink', 144, yA + 7, xl, yA + 7) + line('fig-ink', xl, yA + 7, xl, L) + line('fig-ink', xl + W, yA - 7, xl + W, L) + rect('fig-member', xr, yB - 7, W, R - yB + 7) + rect('fig-member', xr, yB - 7, 84, W) + rect('fig-wall', xl, L, W, g - L) + rect('fig-wall', xr, R, W, g - R) + rect('fig-wall', xl, g - W, xr - xl + W, W) + circle('fig-water', 120, yA, 26) + circle('fig-ink-line', 120, yA, 26) + circle('fig-member', 424, yB, 26) + inkText(120, yA + 6, 'A', 'middle') + inkText(424, yB + 6, 'B', 'middle') + dimText(120, yA - 38, 'water', 'middle') + dimText(424, yB + 48, `oil, ${s}`, 'middle')
      + line('fig-guide', 146, yA, 480, yA) + line('fig-guide', 160, L, 400, L) + line('fig-guide', xr, R, 400, R) + verticalDimension({ x: 180, ys: [yA, L], labels: [`${m(a)} m`], side: 'left' }) + verticalDimension({ x: 390, ys: [R, L], labels: [`${m(h)} m`] }) + verticalDimension({ x: 480, ys: [yB, yA], labels: [`${m(z)} m`] }) + dimText(272, g + 24, 'mercury, not to scale', 'middle') });
}

export function figHalfRound({ R, L, H }) {
  const k = Math.min(200 / (H + R), 150 / R); const b = 250; const [c, r] = [270, R * k]; const t = b - (H + R) * k;
  return svgFigure({ height: 290, label: `Half-round shell of ${m(R)} m radius and ${m(L)} m long under ${m(H)} m of water.`,
    body: rect('fig-water', 60, n(t), 420, n(b - t)) + level(100, n(t) * 1) + `<path class="fig-wall" d="M ${n(c - r)} ${b} A ${n(r)} ${n(r)} 0 0 1 ${n(c + r)} ${b} L ${n(c + r - 12)} ${b} A ${n(r - 12)} ${n(r - 12)} 0 0 0 ${n(c - r + 12)} ${b} Z"/><path class="fig-member" d="M ${n(c - r + 12)} ${b} A ${n(r - 12)} ${n(r - 12)} 0 0 1 ${n(c + r - 12)} ${b} Z"/>` + ground(60, 480, b) + dimText(c, b - 14, 'dry', 'middle') + verticalDimension({ x: 500, ys: [Math.round(t), Math.round(b - r), b], labels: [`${m(H)} m`, `R = ${m(R)} m`] }) + line('fig-guide', c, n(b - r), 500, n(b - r)) + dimText(c, 282, `${m(L)} m long, across the picture`, 'middle') });
}

export function figRoadCulverts({ D, L, f, h }) {
  return svgFigure({ height: 280, label: `Round culvert of ${m(D)} m under a road, ${m(L)} m long. The water levels differ by ${m(h)} m.`,
    body: rect('fig-water', 40, 80, 170, 150) + rect('fig-water', 390, 120, 170, 110) + poly('fig-soil', [[120, 230], [230, 40], [370, 40], [480, 230]]) + line('fig-line-ink', 230, 40, 370, 40) + rect('fig-water', 133, 178, 334, 40) + line('fig-line-ink', 150, 178, 450, 178) + line('fig-line-ink', 126, 218, 474, 218) + level(70, 80) + level(450, 120) + ground(40, 560, 230) + line('fig-guide', 70, 80, 570, 80) + verticalDimension({ x: 566, ys: [80, 120], labels: [`${m(h)} m`], side: 'left' }) + dimText(300, 30, 'road', 'middle') + dimText(300, 204, `${m(D)} m pipe, f = ${f}`, 'middle') + arrow(180, 166, 220, 166) + dimText(300, 268, `each pipe ${m(L)} m long`, 'middle') });
}

export function figPitotPipe({ r, D }) {
  const [t, b, c] = [40, 130, 85]; const [xl, xr] = [300, 350]; const W = 12;
  return svgFigure({ height: 300, label: `Pitot tube on the axis of a ${D} mm water pipe with a mercury reading of ${r} mm.`,
    body: rect('fig-water', 60, t, 440, b - t) + line('fig-line-ink', 60, t, 500, t) + line('fig-line-ink', 60, b, 500, b) + line('fig-guide', 60, c, 500, c) + arrow(90, c - 22, 150, c - 22) + rect('fig-water', xl, c, W, 145) + rect('fig-water', xr, c, W, 115) + rect('fig-wall', xl, 230, W, 34) + rect('fig-wall', xr, 200, W, 64) + rect('fig-wall', xl, 252, xr - xl + W, 12) + rect('fig-member', 226, c - 13, xr + W - 226, 26) + rect('fig-water', 226, c - 5, xl + W - 226, 10) + rect('fig-ink-fill', 252, c - 15, 5, 4) + rect('fig-ink-fill', 264, c - 15, 5, 4) + rect('fig-ink-fill', 252, c + 11, 5, 4) + rect('fig-ink-fill', 264, c + 11, 5, 4) + line('fig-ink', xl, c + 13, xl, 252) + line('fig-ink', xl + W, c + 13, xl + W, 252) + line('fig-ink', xr, c + 13, xr, 252) + line('fig-ink', xr + W, c + 13, xr + W, 252) + line('fig-guide', xl, 230, 420, 230) + line('fig-guide', xr, 200, 420, 200) + verticalDimension({ x: 410, ys: [200, 230], labels: [`${r} mm`] }) + verticalDimension({ x: 520, ys: [t, b], labels: [`${D} mm`] }) + dimText(330, 288, 'mercury', 'middle') });
}

export function figWheelOverPipe({ z, D, g, W }) {
  const k = 200 / (z + D); const t = 80; const c = 260; const y = t + (z + D / 2) * k; const r = (D * k) / 2;
  return svgFigure({ height: 310, label: `Pipe of ${m(D)} m with its top ${m(z)} m below a road and a wheel of ${W} kN above it.`,
    body: rect('fig-soil', 60, t, 400, 218) + ground(60, 460, t) + circle('fig-wall', c, y, r) + circle('fig-member', c, y, r * 0.8) + circle('fig-member', c, 54, 26) + circle('fig-ink-fill', c, 54, 6) + inkText(c + 38, 50, `wheel ${W} kN`) + verticalDimension({ x: 130, ys: [t, Math.round(y - r)], labels: [`${m(z)} m`], side: 'left' }) + line('fig-guide', 120, n(y - r), c, n(y - r)) + dimText(n(c + r + 12), n(y + 5), `outer diameter ${m(D)} m`) + dimText(320, t + 34, `${g} kN/m³`) });
}

export function figDenseSandBox({ N, Tp, Tr }) {
  return svgFigure({ height: 270, label: `Shear box with ${N} N on dense sand, and the shear force against the travel: peak ${Tp} N, end ${Tr} N.`,
    body: rect('fig-soil', 80, 90, 130, 80) + poly('fig-wall', [[66, 90], [80, 90], [80, 128], [66, 128]]) + poly('fig-wall', [[210, 90], [224, 90], [224, 128], [210, 128]]) + poly('fig-wall', [[66, 132], [80, 132], [80, 170], [210, 170], [210, 132], [224, 132], [224, 184], [66, 184]]) + rect('fig-member', 80, 80, 130, 12) + loadArrow(145, 34, 145, 78) + inkText(155, 48, `${N} N`) + arrow(60, 160, 34, 160) + arrow(230, 108, 258, 108) + dimText(145, 212, '60 mm by 60 mm', 'middle')
      + line('fig-ink', 330, 40, 330, 200) + line('fig-ink', 330, 200, 560, 200) + `<path class="fig-line-ink" fill="none" d="M 330 200 C 345 110 360 62 385 60 C 415 60 420 ${n(200 - (140 * Tr) / Tp)} 470 ${n(200 - (140 * Tr) / Tp)} L 550 ${n(200 - (140 * Tr) / Tp)}"/>` + dimText(385, 46, `${Tp} N`, 'middle') + dimText(510, n(190 - (140 * Tr) / Tp), `${Tr} N`, 'middle') + dimText(445, 226, 'travel of the box', 'middle') + dimText(336, 28, 'shear force', 'middle') });
}

export function figFillEarth({ g, w, gl, gf, V, q }) {
  const box = (x, a, b, c) => dimText(x, 176, a, 'middle') + inkText(x, 200, b, 'middle') + dimText(x, 222, c, 'middle');
  return svgFigure({ height: 240, label: `Soil from a pit at ${g} kN/m³ and ${w}% water, in trucks of ${q} m³, to a fill of ${V} m³.`,
    body: poly('fig-soil', [[40, 80], [180, 80], [160, 140], [60, 140]]) + ground(20, 40, 80) + ground(180, 200, 80) + arrow(200, 110, 230, 110) + poly('fig-soil', [[250, 92], [280, 66], [330, 66], [360, 92]]) + rect('fig-member', 246, 92, 118, 28) + rect('fig-wall', 366, 84, 26, 36) + circle('fig-ink-fill', 270, 128, 10) + circle('fig-ink-fill', 330, 128, 10) + circle('fig-ink-fill', 380, 128, 10) + arrow(402, 110, 430, 110) + poly('fig-soil', [[440, 140], [474, 80], [546, 80], [580, 140]]) + line('fig-line-ink', 474, 80, 546, 80) + ground(436, 584, 140) + box(110, 'borrow pit', `${g} kN/m³ moist`, `water ${w}%`) + box(315, `truck, ${q} m³`, `${gl} kN/m³ dry`, 'loose') + box(510, `fill, ${V} m³`, `${gf} kN/m³ dry`, 'compacted') });
}

export function figSunkenTank({ B, L, H, t, p, g, W }) {
  const k = Math.min(200 / H, 280 / (B + 2 * p)); const [c, y] = [250, 50]; const w = B * k; const b = y + H * k; const s = p * k; const th = t * k;
  return svgFigure({ height: Math.round(b + 60), label: `Tank ${m(B)} by ${m(L)} m, ${m(H)} m deep, with a base slab of ${m(t)} m that sticks out ${m(p)} m.`,
    body: rect('fig-soil', 50, y, 400, n(b - y)) + rect('fig-wall', n(c - w / 2), y, n(w), n(b - y - th)) + rect('fig-member', n(c - w / 2 + 12), y + 12, n(w - 24), n(b - y - th - 12)) + rect('fig-wall', n(c - w / 2 - s), n(b - th), n(w + 2 * s), n(th)) + ground(50, n(c - w / 2) * 1, y) + ground(n(c + w / 2) * 1, 450, y) + level(80, y) + dimText(c, n(y + 70), 'empty', 'middle') + dimText(c, n(y + 92), `${W} kN`, 'middle') + dimText(c, n(y + 114), `${m(L)} m long`, 'middle') + verticalDimension({ x: 470, ys: [y, Math.round(b)], labels: [`${m(H)} m`] }) + dimensionLine({ y: Math.round(b + 18), xs: [Math.round(c - w / 2 - s), Math.round(c - w / 2), Math.round(c + w / 2), Math.round(c + w / 2 + s)], above: [], below: '' }) + dimText(c, n(b + 42), `${m(B)} m`, 'middle') + dimText(n(c + w / 2 + 4), n(b + 42), `${m(p)} m`) + dimText(n(c - w / 2 - 4), n(b + 42), `${m(p)} m`, 'end') + dimText(c, n(b - th / 2 + 5), `base slab ${m(t)} m thick`, 'middle') + dimText(444, y - 14, `soil ${g} kN/m³`, 'end') });
}
