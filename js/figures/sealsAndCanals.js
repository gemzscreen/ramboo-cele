// Exam figures: manometer with two mercury loops, cofferdam seal, raft in a basement, side pressure lowered, two soils blended, trapezoidal canal, preloaded clay, platform on drums. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const dot = (x, y, r = 5) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const level = (x, y) => poly('fig-ink-fill', [[x, y], [x - 7, y - 11], [x + 7, y - 11]]);
const arrow = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1); const [ux, uy] = [(x2 - x1) / L, (y2 - y1) / L]; return line('fig-ink', x1, y1, n(x2 - 8 * ux), n(y2 - 8 * uy)) + poly('fig-ink-fill', [[x2, y2], [x2 - 10 * ux - 5 * uy, y2 - 10 * uy + 5 * ux], [x2 - 10 * ux + 5 * uy, y2 - 10 * uy - 5 * ux]]); };

export function figTwoLoopGauge({ h1, h2, a, c }) {
  const [l1, l2, l3, l4] = [220, 130, 200, 60]; const W = 16; const tube = (x, t, b) => rect('fig-water', x, t, W, b - t); const hg = (x, t, b) => rect('fig-wall', x, t, W, b - t);
  const side = (x, t, b) => line('fig-ink', x, t, x, b) + line('fig-ink', x + W, t, x + W, b);
  return svgFigure({ height: 310, label: `Manometer on pipe A with mercury levels 1 to 4. Level 1 is ${m(a)} m below the pipe, level 2 is ${m(h1)} m above level 1, level 3 is ${m(c)} m below level 2 and level 4 is ${m(h2)} m above level 3.`,
    body: tube(110, 70, l1) + tube(210, 100, l2) + rect('fig-water', 210, 84, 116, W) + tube(310, 100, l3) + hg(110, l1, 260) + hg(210, l2, 260) + rect('fig-wall', 110, 260, 116, W) + hg(310, l3, 260) + hg(410, l4, 260) + rect('fig-wall', 310, 260, 116, W)
      + line('fig-ink', 110, 70, 110, 276) + line('fig-ink', 126, 84, 126, 260) + line('fig-ink', 110, 276, 226, 276) + line('fig-ink', 126, 260, 210, 260) + line('fig-ink', 210, 84, 210, 260) + line('fig-ink', 226, 100, 226, 276) + line('fig-ink', 210, 84, 326, 84) + line('fig-ink', 226, 100, 310, 100) + line('fig-ink', 310, 100, 310, 276) + line('fig-ink', 326, 84, 326, 260) + line('fig-ink', 310, 276, 426, 276) + line('fig-ink', 326, 260, 410, 260) + side(410, 36, 260) + line('fig-ink', 426, 260, 426, 276)
      + `<circle class="fig-water" cx="118" cy="70" r="22"/><circle class="fig-line-ink" cx="118" cy="70" r="22"/>` + inkText(118, 76, 'A', 'middle') + dimText(134, l1 + 5, '1') + dimText(234, l2 + 5, '2') + dimText(334, l3 + 5, '3') + dimText(434, l4 + 5, '4, open')
      + verticalDimension({ x: 84, ys: [70, l1], labels: [`${m(a)} m`], side: 'left' }) + verticalDimension({ x: 190, ys: [l2, l1], labels: [`${m(h1)} m`], side: 'left' }) + verticalDimension({ x: 290, ys: [l2, l3], labels: [`${m(c)} m`], side: 'left' }) + verticalDimension({ x: 510, ys: [l4, l3], labels: [`${m(h2)} m`] }) + dimText(500, 240, 'mercury: gray', 'middle') + dimText(500, 262, 'water: blue', 'middle') });
}

export function figTremieSeal({ B, t, h, f }) {
  const k = 170 / h; const y = 60 + 170 - t * k; const b = 230;
  return svgFigure({ height: 320, label: `Pumped cofferdam ${m(B)} m wide with a concrete seal ${m(t)} m thick. The water outside is ${m(h)} m above the bottom of the seal.`,
    body: rect('fig-water', 40, 60, 110, 90) + rect('fig-water', 410, 60, 110, 90) + rect('fig-member', 40, 150, 110, 140) + rect('fig-member', 410, 150, 110, 140) + rect('fig-member', 160, b, 240, 60) + rect('fig-wall', 160, n(y), 240, n(t * k)) + rect('fig-ink-fill', 150, 40, 10, 240) + rect('fig-ink-fill', 400, 40, 10, 240) + level(80, 60) + inkText(320, n((y + b) / 2 + 6), 'concrete seal', 'middle') + dimText(280, 268, 'sand', 'middle') + dimText(280, 100, 'pumped dry', 'middle') + dimText(280, 28, `bond on the sheet piles: ${f} kPa`, 'middle') + verticalDimension({ x: 540, ys: [60, b], labels: [`${m(h)} m`] }) + line('fig-guide', 400, b, 546, b) + verticalDimension({ x: 176, ys: [Math.round(y), b], labels: [`${m(t)} m`] }) + dimensionLine({ y: 304, xs: [160, 400], above: [], below: '' }) + dimText(420, 309, `${m(B)} m`) });
}

export function figBasementRaft({ Q, B, L, D, G, z }) {
  const k = Math.min(16, 150 / (D + z)); const y = 110 + D * k; const e = y + z * k;
  return svgFigure({ height: Math.round(e + 50), label: `Building of ${Q} kN on a raft ${B} by ${L} m, ${m(D)} m below the ground. Stress is asked ${z} m below the raft.`,
    body: ground(50, 180, 110) + ground(380, 520, 110) + rect('fig-member', 180, 50, 200, n(y - 50)) + rect('fig-wall', 176, n(y - 8), 208, 8) + loadArrow(280, 14, 280, 48) + inkText(294, 34, `${Q} kN`) + dimText(280, 84, `raft ${B} × ${L} m`, 'middle') + dimText(40, n(e + 26), `soil ${m(G)} kN/m³`) + line('fig-guide', 176, n(y), n(176 - (z * k) / 2), n(e)) + line('fig-guide', 384, n(y), n(384 + (z * k) / 2), n(e)) + line('fig-ink', n(176 - (z * k) / 2), n(e), n(384 + (z * k) / 2), n(e)) + verticalDimension({ x: 500, ys: [110, Math.round(y), Math.round(e)], labels: [`${m(D)} m`, `${z} m`] }) + dimText(280, n(e + 26), 'stress asked here', 'middle') });
}

export function figSideUnload({ p }) {
  return svgFigure({ height: 270, label: `Sand specimen with ${p} kPa on top. The side pressure is lowered from ${p} kPa until the sand fails.`,
    body: rect('fig-member', 230, 80, 100, 130) + rect('fig-wall', 224, 68, 112, 12) + rect('fig-wall', 224, 210, 112, 12) + loadArrow(280, 20, 280, 66) + inkText(294, 42, `${p} kPa, kept`) + arrow(150, 120, 226, 120) + arrow(150, 170, 226, 170) + arrow(410, 120, 334, 120) + arrow(410, 170, 334, 170) + dimText(280, 150, 'dry sand', 'middle') + dimText(140, 150, 'lowered', 'end') + dimText(422, 140, `from ${p} kPa`) + dimText(422, 162, 'until it fails') });
}

export function figSoilBlend({ a4, a200, b4, b200, t }) {
  const row = (y, name, p, q) => rect('fig-member', 60, y, 150, 40) + rect('fig-member', 210, y, 150, 40) + rect('fig-member', 360, y, 150, 40) + inkText(135, y + 26, name, 'middle') + inkText(285, y + 26, p, 'middle') + inkText(435, y + 26, q, 'middle');
  return svgFigure({ height: 220, label: `Percent passing: soil A ${a4} and ${a200}, soil B ${b4} and ${b200}, blend ${t} on the No. 200 sieve.`,
    body: dimText(285, 34, 'passing No. 4', 'middle') + dimText(435, 34, 'passing No. 200', 'middle') + row(50, 'soil A', `${a4}%`, `${a200}%`) + row(90, 'soil B', `${b4}%`, `${b200}%`) + row(130, 'blend', '?', `${t}%`) });
}

export function figTrapezoidCanal({ b, y, z }) {
  const k = Math.min(300 / (b + 2 * z * y), 110 / y); const [cx, bot, top] = [280, 200, 200 - y * k]; const [B, T] = [(b * k) / 2, ((b + 2 * z * y) * k) / 2]; const e = 26;
  return svgFigure({ height: 260, label: `Canal with a bottom ${m(b)} m wide, side slopes of ${z} to 1 and a depth of ${m(y)} m.`,
    body: poly('fig-water', [[cx - T, top], [cx + T, top], [cx + B, bot], [cx - B, bot]]) + `<polyline class="fig-line-ink" fill="none" points="${[[cx - T - z * e, top - e], [cx - B, bot], [cx + B, bot], [cx + T + z * e, top - e]].map((p) => p.map(n).join(',')).join(' ')}"/>` + level(cx, top) + dimensionLine({ y: 222, xs: [Math.round(cx - B), Math.round(cx + B)], above: [], below: `${m(b)} m` }) + verticalDimension({ x: 510, ys: [Math.round(top), bot], labels: [`${m(y)} m`] }) + dimText(40, 40, `side slopes ${z} horizontal to 1 vertical`) });
}

export function figPreloadFill({ H, pf, ps }) {
  return svgFigure({ height: 310, label: `Clay ${m(H)} m thick between two layers of sand, under a fill of ${pf} kPa and an extra fill of ${ps} kPa.`,
    body: poly('fig-member', [[110, 70], [130, 36], [410, 36], [430, 70]]) + poly('fig-wall', [[80, 110], [110, 70], [430, 70], [460, 110]]) + inkText(270, 59, `extra fill, ${ps} kPa`, 'middle') + inkText(270, 96, `fill, ${pf} kPa`, 'middle') + rect('fig-member', 50, 110, 440, 34) + dimText(270, 132, 'sand', 'middle') + rect('fig-wall', 50, 144, 440, 110) + inkText(200, 180, 'clay', 'middle') + line('fig-guide', 50, 199, 490, 199) + dimText(480, 218, 'middle of the clay', 'end') + rect('fig-member', 50, 254, 440, 34) + dimText(270, 276, 'sand', 'middle') + verticalDimension({ x: 510, ys: [144, 254], labels: [`${m(H)} m`] }) });
}

export function figDrumRaft({ n: count, d, l }) {
  const c = count / 2; const g = 380 / c; const r = Math.min(25, g / 2 - 3);
  return svgFigure({ height: 240, label: `Platform on ${count} drums of ${m(d)} m by ${m(l)} m floating on a river, seen from the end of the drums.`,
    body: rect('fig-water', 40, 122, 480, 80) + Array.from({ length: c }, (_, i) => `<circle class="fig-member" cx="${n(90 + g * (i + 0.5))}" cy="118" r="${n(r)}"/>`).join('') + rect('fig-wall', 76, n(118 - r - 14), 408, 14) + loadArrow(280, 30, 280, n(118 - r - 16)) + dimText(294, 48, 'load') + level(58, 122) + dimText(280, 178, `${count} drums in two rows, one row is seen`, 'middle') + dimText(280, 224, `drum ${m(d)} m in diameter, ${m(l)} m long`, 'middle') });
}
