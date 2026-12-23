// Exam figures: compaction hammer, wet slope over rock, drawn-in flow net, drying pat, tank and town, roof beam in wind,
// floor beam with a wall, footing with dowels, story that sways, water tank in wind. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const level = (x1, x2, y) => line('fig-thin', x1, y, x2, y) + poly('fig-ink-fill', [[(x1 + x2) / 2 - 6, y - 10], [(x1 + x2) / 2 + 6, y - 10], [(x1 + x2) / 2, y - 1]]);
const flow = (x1, x2, y) => line('fig-ink', x1, y, x2 - 8, y) + poly('fig-ink-fill', [[x2 - 9, y - 5], [x2 - 9, y + 5], [x2, y]]);

export function figBlowEnergy({ m: M, H, n: N, V }) {
  return svgFigure({ height: 280, label: `Hammer of ${m(M)} kg that drops ${H} mm on soil in a mold of ${V} cubic centimeters, filled in ${N} layers.`,
    body: ground(150, 420, 246) + rect('fig-wall', 230, 150, 100, 96) + line('fig-line-ink', 226, 138, 226, 246) + line('fig-line-ink', 334, 138, 334, 246) + Array.from({ length: N - 1 }, (_, i) => line('fig-guide', 230, n(150 + (96 * (i + 1)) / N), 330, n(150 + (96 * (i + 1)) / N))).join('') + rect('fig-member', 256, 22, 48, 34) + dimText(244, 45, `hammer ${m(M)} kg`, 'end') + line('fig-guide', 280, 56, 280, 146) + verticalDimension({ x: 366, ys: [56, 150], labels: [`${H} mm`] }) + line('fig-guide', 304, 56, 366, 56) + line('fig-guide', 334, 150, 366, 150) + dimText(350, 190, `mold ${V.toLocaleString('en-US')} cm³`) + dimText(350, 214, `${N} layers`) });
}

export function figWetSlope({ b, H, hw }) {
  const q = (b * Math.PI) / 180; const s = Math.tan(q); const x1 = 90; const x2 = 470; const k = Math.min(100 / H, 22); const y0 = 60 + H * k + (x2 - x1) * s; const R = (x) => y0 - (x - x1) * s;
  const band = (cls, lo, hi) => poly(cls, [[x1, R(x1) - lo * k], [x2, R(x2) - lo * k], [x2, R(x2) - hi * k], [x1, R(x1) - hi * k]]); const h = Math.round(y0 + 36);
  const arrow = (x, d) => { const y = R(x) - d * k; return line('fig-ink', n(x), n(y), n(x - 40), n(y + 40 * s)) + poly('fig-ink-fill', [[x - 50, y + 50 * s], [x - 40 - 5 * s, y + 40 * s - 5], [x - 40 + 5 * s, y + 40 * s + 5]]); };
  return svgFigure({ height: h, label: `Long slope at ${b} degrees. Soil ${m(H)} m thick, measured vertically, lies on rock, and water flows along the slope in the lower ${m(hw)} m.`,
    body: band('fig-wall', hw, H) + band('fig-water', 0, hw) + line('fig-line-ink', x1, n(R(x1)), x2, n(R(x2))) + line('fig-thin', x1, n(R(x1) - hw * k), x2, n(R(x2) - hw * k)) + arrow(300, hw / 2) + dimText(330, n(R(300) + 34), 'rock') + verticalDimension({ x: x2 + 14, ys: [R(x2) - H * k, R(x2)], labels: [`${m(H)} m`] }) + verticalDimension({ x: x1 - 14, ys: [R(x1) - hw * k, R(x1)], labels: [`${m(hw)} m`], side: 'left' }) + line('fig-guide', x1, n(y0), x1 + 150, n(y0)) + inkText(x1 + 96, n(y0 - 34 * s - 4), `${b}°`) });
}

export function figLeanNet({ B, H, z }) {
  return svgFigure({ height: 270, label: `Concrete dam with a base ${m(B)} m wide on sand laid down in horizontal beds. The water levels differ by ${m(H)} m. Point A is ${m(z)} m below the tail water.`,
    body: rect('fig-water', 50, 50, 170, 90) + level(70, 130, 50) + rect('fig-water', 390, 104, 160, 36) + level(470, 530, 104) + rect('fig-wall', 50, 140, 500, 86) + [160, 182, 204].map((y) => line('fig-guide', 50, y, 550, y)).join('') + poly('fig-member', [[220, 158], [390, 158], [390, 132], [276, 40], [220, 40]]) + line('fig-line-ink', 50, 140, 220, 140) + line('fig-line-ink', 390, 140, 550, 140) + line('fig-line-ink', 50, 226, 550, 226) + dot(262, 158) + inkText(262, 178, 'A', 'middle') + dimText(56, 246, 'rock, no flow') + line('fig-guide', 130, 50, 214, 50) + verticalDimension({ x: 440, ys: [50, 104], labels: [`${m(H)} m`] }) + line('fig-guide', 276, 50, 440, 50) + dimensionLine({ y: 246, xs: [220, 390], above: [], below: `${m(B)} m` }) });
}

export function figDryingPat({ M1, M2, V1, V2 }) {
  const dish = (x) => line('fig-line-ink', x - 78, 84, x - 66, 150) + line('fig-line-ink', x - 66, 150, x + 66, 150) + line('fig-line-ink', x + 66, 150, x + 78, 84);
  return svgFigure({ height: 220, label: `Wet pat of ${M1} g and ${V1} cubic centimeters that fills a dish, and the same pat dry, ${M2} g and ${V2} cubic centimeters.`,
    body: poly('fig-wall', [[74, 86], [226, 86], [215, 149], [85, 149]]) + dish(150) + poly('fig-member', [[372, 104], [488, 104], [480, 149], [380, 149]]) + dish(430) + flow(250, 320, 118) + dimText(285, 104, 'dried', 'middle') + inkText(150, 64, 'wet', 'middle') + inkText(430, 64, 'dry', 'middle') + dimText(150, 178, `${M1} g`, 'middle') + dimText(150, 202, `${V1} cm³`, 'middle') + dimText(430, 178, `${M2} g`, 'middle') + dimText(430, 202, `${V2} cm³`, 'middle') });
}

export function figNightTank({ Q, D, L, z }) {
  return svgFigure({ height: 280, label: `Tank on a hill feeds a town through a main ${D} mm in diameter and ${L} m long that carries ${Q} L/s by day. The highest tap is ${m(z)} m above the street.`,
    body: rect('fig-water', 60, 56, 100, 34) + line('fig-line-ink', 60, 40, 60, 90) + line('fig-line-ink', 160, 40, 160, 90) + line('fig-line-ink', 60, 90, 160, 90) + level(60, 160, 56) + line('fig-line-ink', 110, 90, 110, 118) + line('fig-line-ink', 110, 118, 220, 226) + line('fig-line-ink', 220, 226, 470, 226) + flow(270, 340, 212) + dimText(350, 217, `${Q} L/s`) + ground(200, 560, 236) + rect('fig-hole', 470, 122, 70, 114) + line('fig-line-ink', 486, 226, 486, 146) + dot(486, 146) + dimText(496, 142, 'tap') + verticalDimension({ x: 450, ys: [146, 236], labels: [`${m(z)} m`], side: 'left' }) + dimText(196, 130, `main ${D} mm, ${L.toLocaleString('en-US')} m long`) + line('fig-guide', 192, 134, 160, 162) + line('fig-guide', 170, 56, 330, 56) + inkText(250, 46, 'level = ?', 'middle') + dimText(500, 266, 'street', 'middle') });
}

export function figRoofBeam({ s, L, W, U }) {
  const x1 = 90; const x2 = 330; const down = [100, 158, 216, 274].map((x) => loadArrow(x + 10, 30, x + 10, 76)).join('');
  return svgFigure({ height: 220, label: `Simply supported roof beam of ${m(L)} m, beams ${m(s)} m apart. Wind presses with ${W} kPa from one direction and lifts with ${U} kPa from another.`,
    body: rect('fig-member', x1, 80, x2 - x1, 16) + poly('fig-member', [[x1 + 6, 96], [x1 - 6, 116], [x1 + 18, 116]]) + poly('fig-member', [[x2 - 6, 96], [x2 - 18, 116], [x2 + 6, 116]]) + down + dimensionLine({ y: 146, xs: [x1 + 6, x2 - 6], above: [], below: `${m(L)} m` }) + dimText(210, 206, 'side view of a beam', 'middle') + [400, 460, 520].map((x) => rect('fig-member', x - 5, 80, 10, 26)).join('') + line('fig-line-ink', 380, 78, 540, 78) + dimensionLine({ y: 146, xs: [460, 520], above: [], below: `${m(s)} m` }) + dimText(460, 206, 'spacing', 'middle') + dimText(460, 60, 'roof deck', 'middle') + dimText(210, 22, `wind: ${m(W)} kPa down or ${m(U)} kPa up`, 'middle') });
}

export function figWallBeam({ t, s, b, h, H, q }) {
  return svgFigure({ height: 290, label: `Section of a floor: slab ${t} mm thick on beams ${m(s)} m apart, ${b} mm wide and ${h} mm deep. A masonry wall ${m(H)} m high of ${q} kPa stands on the middle beam.`,
    body: rect('fig-member', 80, 140, 440, 24) + [120, 300, 480].map((x) => rect('fig-member', x - 20, 164, 40, 56)).join('') + rect('fig-wall', 290, 34, 20, 106) + verticalDimension({ x: 340, ys: [34, 140], labels: [`${m(H)} m`] }) + dimText(276, 80, `wall ${q} kPa`, 'end') + dimText(70, 130, `slab ${t} mm`) + dimensionLine({ y: 250, xs: [120, 300, 480], above: [], below: '' }) + dimText(210, 274, `${m(s)} m`, 'middle') + dimText(390, 274, `${m(s)} m`, 'middle') + dimText(334, 206, `${b} × ${h} mm`) });
}

export function figDowelFooting({ db, dm, cc }) {
  return svgFigure({ height: 280, label: `Column on a footing. The ${db} mm column bars run down into the footing and bend on top of a mat of ${dm} mm bars, with ${cc} mm of cover below.`,
    body: rect('fig-member', 240, 24, 100, 96) + rect('fig-member', 130, 120, 320, 110) + path('fig-line-ink', 'M258 24 L258 196 Q258 206 248 206 L206 206') + path('fig-line-ink', 'M322 24 L322 196 Q322 206 332 206 L374 206') + line('fig-line-ink', 144, 217, 436, 217) + Array.from({ length: 10 }, (_, i) => dot(154 + 30 * i, 211, 3)).join('') + verticalDimension({ x: 480, ys: [120, 230], labels: ['T = ?'] }) + line('fig-guide', 450, 120, 480, 120) + line('fig-guide', 450, 230, 480, 230) + dimText(352, 70, `${db} mm bars`) + line('fig-guide', 324, 66, 348, 66) + dimText(290, 262, `mat ${dm} mm both ways, cover ${cc} mm`, 'middle') });
}

export function figSwayStory({ P, d, V, l }) {
  return svgFigure({ height: 270, label: `Story ${m(l)} m high under a total factored load of ${P} kN and a shear of ${V} kN. Its top moves ${d} mm sideways.`,
    body: ground(110, 470, 220) + [150, 290, 430].map((x) => line('fig-guide', x, 220, x, 84) + line('fig-line-ink', x, 220, x + 24, 84)).join('') + line('fig-line-ink', 174, 84, 454, 84) + loadArrow(314, 26, 314, 78) + inkText(326, 44, `ΣP = ${P.toLocaleString('en-US')} kN`) + loadArrow(92, 84, 166, 84) + inkText(84, 68, `${V} kN`, 'start') + verticalDimension({ x: 500, ys: [84, 220], labels: [`${m(l)} m`] }) + line('fig-guide', 454, 84, 500, 84) + dimText(302, 256, `sideways movement of the top ${d} mm`, 'middle') });
}

export function figTankWind({ D, h, H, b }) {
  const k = 190 / (H + h / 2); const g = 246; const cx = 300; const top = g - (H + h / 2) * k; const bot = top + h * k; const w = D * k; const e = b * k; const mid = (top + bot) / 2;
  return svgFigure({ height: 300, label: `Round water tank ${m(D)} m across and ${m(h)} m high on four posts set in a square of ${m(b)} m. Its middle is ${m(H)} m above the ground. Wind blows from the left.`,
    body: ground(150, 450, g) + line('fig-line-ink', n(cx - e / 2), g, n(cx - e / 2), n(bot)) + line('fig-line-ink', n(cx + e / 2), g, n(cx + e / 2), n(bot)) + line('fig-thin', n(cx - e / 2), g, n(cx + e / 2), n(bot)) + line('fig-thin', n(cx + e / 2), g, n(cx - e / 2), n(bot)) + rect('fig-member', n(cx - w / 2), n(top), n(w), n(h * k)) + loadArrow(Math.round(cx - w / 2 - 74), Math.round(mid), Math.round(cx - w / 2 - 6), Math.round(mid)) + dimText(n(cx - w / 2 - 74), n(mid + 24), 'wind') + verticalDimension({ x: 480, ys: [mid, g], labels: [`${m(H)} m`] }) + line('fig-guide', n(cx + w / 2), n(mid), 480, n(mid)) + verticalDimension({ x: 420, ys: [top, bot], labels: [''] }) + dimText(431, n(top - 2), `${m(h)} m`) + dimensionLine({ y: 268, xs: [cx - e / 2, cx + e / 2], above: [], below: `${m(b)} m` }) + dimText(cx, n(top - 10), `${m(D)} m across`, 'middle') });
}
