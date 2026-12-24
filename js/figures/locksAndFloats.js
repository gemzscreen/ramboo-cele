// Exam figures: plate opened by a float, lock gates, pipeline on the sea bed, river over its bank, channel with a raised bed, cone test, friction piles in clay, soil in a flask. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const dot = (x, y, r = 5) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const level = (x, y) => poly('fig-ink-fill', [[x, y], [x - 7, y - 11], [x + 7, y - 11]]);
const arrow = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1); const [ux, uy] = [(x2 - x1) / L, (y2 - y1) / L]; return line('fig-ink', x1, y1, n(x2 - 8 * ux), n(y2 - 8 * uy)) + poly('fig-ink-fill', [[x2, y2], [x2 - 10 * ux - 5 * uy, y2 - 10 * uy + 5 * ux], [x2 - 10 * ux + 5 * uy, y2 - 10 * uy - 5 * ux]]); };

export function figFloatValve({ D, d, Wf, Wp, c }) {
  const [x, f] = [230, 250]; const a = D * 90; const p = d * 90;
  return svgFigure({ height: 310, label: `Tank with a plate of ${d} m in its floor, tied by a chain of ${m(c)} m to a float of ${D} m.`,
    body: rect('fig-water', 90, 100, 290, 150) + line('fig-line-ink', 90, 50, 90, f) + line('fig-line-ink', 380, 50, 380, f) + rect('fig-wall', 78, f, n(x - p + 1 - 78), 16) + rect('fig-wall', n(x + p - 1), f, n(392 - x - p + 1), 16) + rect('fig-ink-fill', n(x - p), f - 5, n(2 * p), 6) + line('fig-ink', x, 136, x, f - 5) + rect('fig-member', n(x - a), 56, n(2 * a), 80) + level(130, 100) + inkText(400, 84, `float: ${D} m wide, ${Wf} kN`) + inkText(400, 190, `chain: ${m(c)} m`) + inkText(400, 236, `plate: ${d} m wide, ${Wp} kN`) + dimText(x, 292, 'air below', 'middle') });
}

export function figLockGates({ B, th, H, h }) {
  const f = (th * Math.PI) / 180; const [t, b] = [60, 230]; const x = 190; const rise = 85 * Math.tan(f); const k = 150 / H; const g0 = 215;
  return svgFigure({ height: 290, label: `Lock ${m(B)} m wide closed by two leaves at ${th}°, with ${m(H)} m of water upstream and ${m(h)} m downstream.`,
    body: rect('fig-water', 50, t, 230, b - t) + rect('fig-wall', 50, t - 16, 230, 16) + rect('fig-wall', 50, b, 230, 16) + line('fig-line-ink', x, t, n(x - rise), 145) + line('fig-line-ink', x, b, n(x - rise), 145) + line('fig-guide', x, t, x, b) + dot(x, t) + dot(x, b) + dimText(x + 6, t + 34, `${th}°`) + dimText(64, 150, 'upstream') + verticalDimension({ x: 296, ys: [t, b], labels: [`${m(B)} m`] }) + dimText(165, 276, 'seen from above', 'middle')
      + rect('fig-water', 390, n(g0 - H * k), 70, n(H * k)) + rect('fig-water', 468, n(g0 - h * k), 60, n(h * k)) + rect('fig-member', 460, n(g0 - H * k - 14), 8, n(H * k + 14)) + rect('fig-wall', 380, g0, 158, 12) + verticalDimension({ x: 378, ys: [Math.round(g0 - H * k), g0], labels: [''], side: 'left' }) + inkText(425, n(g0 - (H * k) / 2), `${m(H)} m`, 'middle') + verticalDimension({ x: 542, ys: [Math.round(g0 - h * k), g0], labels: [`${m(h)} m`] }) + dimText(460, 276, 'seen from the side', 'middle') });
}

export function figSeabedPipe({ D, t, Vc }) {
  return svgFigure({ height: 270, label: `Pipeline of ${D} mm with a wall of ${t} mm on the sea bed with concrete weights of ${Vc} m³.`,
    body: rect('fig-water', 40, 40, 520, 170) + level(80, 40) + ground(40, 560, 210) + rect('fig-member', 40, 170, 300, 40) + [70, 170, 270].map((x) => poly('fig-wall', [[x, 210], [x + 8, 156], [x + 42, 156], [x + 50, 210]])).join('') + dimText(195, 142, `concrete weights, ${Vc} m³ each`, 'middle') + dimText(195, 240, 'equal spacing', 'middle') + '<circle class="fig-wall" cx="460" cy="150" r="56"/><circle class="fig-member" cx="460" cy="150" r="48"/>' + dimText(460, 84, `${D} mm outside`, 'middle') + dimText(460, 155, `wall ${t} mm`, 'middle') });
}

export function figFloodPlain({ b1, b2, y, h }) {
  const [t, k] = [70, 130 / y]; const b = t + 130; const p = b - h * k;
  return svgFigure({ height: 280, label: `River with a main channel ${m(b1)} m wide and ${m(y)} m deep, a bank ${m(h)} m high and a flood plain ${m(b2)} m wide.`,
    body: rect('fig-water', 90, t, 150, 130) + rect('fig-water', 240, t, 260, n(p - t)) + poly('fig-wall', [[60, 40], [90, 40], [90, b], [240, b], [240, p], [500, p], [500, 40], [530, 40], [530, b + 16], [60, b + 16]]) + level(120, t) + line('fig-guide', 240, t, 240, n(p)) + dimensionLine({ y: 240, xs: [90, 240, 500], above: [], below: '' }) + dimText(165, 266, `${m(b1)} m`, 'middle') + dimText(370, 266, `${m(b2)} m`, 'middle') + inkText(140, 150, `${m(y)} m deep`) + verticalDimension({ x: 262, ys: [Math.round(p), b], labels: [`${m(h)} m`] }) + dimText(370, 58, 'flood plain', 'middle') });
}

export function figRaisedBed({ Q, b, y }) {
  return svgFigure({ height: 270, label: `Channel ${m(b)} m wide with ${Q} m³/s at a depth of ${m(y)} m, and a smooth rise of the bed.`,
    body: '<path class="fig-water" d="M 60 80 L 240 80 C 290 80 300 100 340 100 L 420 100 C 460 100 470 80 510 80 L 560 80 L 560 200 L 510 200 C 470 200 460 160 420 160 L 340 160 C 300 160 290 200 240 200 L 60 200 Z"/><path class="fig-wall" d="M 60 200 L 240 200 C 290 200 300 160 340 160 L 420 160 C 460 160 470 200 510 200 L 560 200 L 560 220 L 60 220 Z"/>' + level(110, 80) + arrow(100, 140, 170, 140) + inkText(100, 126, `${Q} m³/s`) + verticalDimension({ x: 220, ys: [80, 200], labels: [`${m(y)} m`] }) + dimText(380, 190, 'rise', 'middle') + dimText(310, 250, `width ${m(b)} m everywhere`, 'middle') });
}

export function figConePenetration({ Fc, Fs, z, g }) {
  return svgFigure({ height: 300, label: `Cone at ${m(z)} m in clay with ${Fc} N on its tip and ${Fs} N on its sleeve. Water table at the ground.`,
    body: rect('fig-soil', 60, 50, 420, 220) + ground(60, 226, 50) + ground(254, 480, 50) + rect('fig-member', 230, 20, 20, 120) + rect('fig-wall', 226, 140, 28, 80) + poly('fig-ink-fill', [[226, 222], [254, 222], [240, 250]]) + level(430, 50) + inkText(270, 184, `sleeve, 150 cm²: ${Fs} N`) + inkText(270, 240, `tip, 10 cm²: ${Fc} N`) + dimText(270, 90, `clay, ${g} kN/m³`) + verticalDimension({ x: 180, ys: [50, 250], labels: [`${m(z)} m`], side: 'left' }) });
}

export function figPileGroupClay({ Q, b, l, L, T, g, Cc, e }) {
  const [t, k] = [80, 200 / T]; const tip = t + L * k; const bot = t + 200; const f = t + (2 * L * k) / 3;
  return svgFigure({ height: 330, label: `Piles ${m(L)} m long in clay ${m(T)} m thick carry ${Q} kN. The group is ${m(b)} by ${m(l)} m.`,
    body: rect('fig-soil', 60, t, 400, 200) + rect('fig-wall', 60, bot, 400, 14) + [170, 200, 230].map((x) => rect('fig-member', x - 4, t, 8, n(L * k))).join('') + rect('fig-wall', 156, t - 14, 88, 14) + loadArrow(200, 26, 200, t - 16) + inkText(212, 42, `${Q} kN on ${m(b)} m × ${m(l)} m`) + line('fig-line-ink', 160, n(f), 240, n(f)) + dimText(256, n(f + 5), 'assumed footing') + verticalDimension({ x: 140, ys: [t, Math.round(tip)], labels: [`${m(L)} m`], side: 'left' }) + verticalDimension({ x: 476, ys: [t, bot], labels: [`${m(T)} m`] }) + dimText(256, bot - 44, `clay, ${g} kN/m³`) + dimText(256, bot - 20, `C`) + `<text class="fig-dim-text" x="266" y="${bot - 16}" font-size="10">c</text>` + dimText(274, bot - 20, `= ${Cc}, e₀ = ${e}`) + dimText(260, bot + 34, 'rock', 'middle') });
}

export function figSoilInFlask({ Ms, V1, W, V2 }) {
  const flask = (x, a, b, c) => `<path class="fig-water" d="M ${x - 12} 70 L ${x + 12} 70 L ${x + 12} 110 L ${x + 62} 210 L ${x - 62} 210 L ${x - 12} 110 Z"/>` + poly('fig-wall', [[x - 50, 186], [x + 50, 186], [x + 62, 210], [x - 62, 210]]) + `<path class="fig-line-ink" fill="none" d="M ${x - 12} 40 L ${x - 12} 110 L ${x - 62} 210 L ${x + 62} 210 L ${x + 12} 110 L ${x + 12} 40"/>` + line('fig-ink', x - 22, 70, x + 22, 70) + dimText(x + 28, 75, '500 mL') + inkText(x, 238, a, 'middle') + dimText(x, 260, b, 'middle') + dimText(x, 24, c, 'middle');
  return svgFigure({ height: 280, label: `Flask of 500 mL: ${Ms} g of dry soil with ${V1} mL of water, and ${W} g of wet soil with ${V2} mL of water.`,
    body: flask(160, `${Ms} g of dry soil`, `and ${V1} mL of water`, 'first test') + flask(420, `${W} g of wet soil`, `and ${V2} mL of water`, 'second test') });
}
