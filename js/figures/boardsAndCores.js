// Exam figures: post in the wind, walls in plan, sign board, beam between two limits, notched joist, floor unit with ribs,
// drop hammer, three cores, straight tendon and a beam in torsion. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const pin = (x, y) => poly('fig-wall', [[x, y], [x - 14, y + 22], [x + 14, y + 22]]);

export function figPostInWind({ D, L, Lr, W, q }) {
  const x = 170;
  return svgFigure({ height: 300, label: `Column on a square footing with a dead load of ${D} kN, a floor live load of ${L} kN, a roof live load of ${Lr} kN and a wind uplift of ${W} kN. Net allowable soil pressure ${q} kPa.`,
    body: loadArrow(x, 24, x, 78, 'D, L, Lr', x - 14, 44, 'end') + loadArrow(x + 44, 78, x + 44, 24, 'W', x + 58, 44) + rect('fig-member', x - 11, 82, 22, 120) + rect('fig-member', x - 70, 78, 140, 6) + ground(40, x - 11, 176) + ground(x + 11, 310, 176) + rect('fig-wall', x - 66, 202, 132, 34) + [-50, -25, 0, 25, 50].map((u) => loadArrow(x + u, 268, x + u, 240)).join('')
      + inkText(350, 70, `dead load D = ${D} kN`) + inkText(350, 102, `floor live load L = ${L} kN`) + inkText(350, 134, `roof live load Lr = ${Lr} kN`) + inkText(350, 166, `wind W = ${W} kN, up`) + inkText(350, 232, `soil, net: ${q} kPa`) });
}

export function figWallsInPlan({ L, B, k1, k2, kx, V }) {
  const k = Math.min(300 / L, 190 / B); const w = L * k; const h = B * k; const x = 150; const y = 50; const cx = x + w / 2; const cy = y + h / 2;
  return svgFigure({ height: Math.round(y + h + 100), label: `Plan of a roof slab ${L} m by ${B} m on four walls. Wall 1 at the west has ${k1} kN/mm, wall 2 at the east ${k2} kN/mm, the others ${kx} kN/mm each. A force of ${V} kN acts to the north at the center.`,
    body: rect('fig-member', x, y, n(w), n(h)) + rect('fig-wall', x - 5, n(y + h * 0.15), 10, n(h * 0.7)) + rect('fig-wall', n(x + w - 5), n(y + h * 0.3), 10, n(h * 0.4)) + rect('fig-wall', n(cx - w * 0.2), y - 5, n(w * 0.4), 10) + rect('fig-wall', n(cx - w * 0.2), n(y + h - 5), n(w * 0.4), 10) + dot(cx, cy) + loadArrow(n(cx), n(cy + 46), n(cx), n(cy + 5), `${V} kN`, n(cx + 14), n(cy + 40))
      + inkText(x - 14, n(cy - 10), 'wall 1', 'end') + dimText(x - 14, n(cy + 16), `${k1} kN/mm`, 'end') + inkText(n(x + w + 14), n(cy - 10), 'wall 2') + dimText(n(x + w + 14), n(cy + 16), `${k2} kN/mm`) + dimText(n(cx), y - 16, `${kx} kN/mm`, 'middle') + dimText(n(cx), n(y + h + 26), `${kx} kN/mm`, 'middle') + dimensionLine({ y: y + h + 48, xs: [x, x + w], above: [], below: `${L} m` }) + verticalDimension({ x: x + w + 112, ys: [y, y + h], labels: [`${B} m`] })
      + loadArrow(40, 80, 40, 36, 'N', 54, 54) });
}

export function figSignBoard({ b, h, c, q }) {
  const k = Math.min(300 / b, 220 / (c + h)); const w = b * k; const x = 70; const g = 256; const y1 = g - c * k; const y0 = y1 - h * k;
  return svgFigure({ height: 310, label: `Sign board ${m(b)} m wide and ${m(h)} m high on two posts, with its bottom edge ${m(c)} m above the ground. Wind pressure ${q} kPa.`,
    body: rect('fig-member', n(x + w * 0.22 - 5), n(y0), 10, n(g - y0)) + rect('fig-member', n(x + w * 0.78 - 5), n(y0), 10, n(g - y0)) + rect('fig-wall', x, n(y0), n(w), n(h * k)) + ground(x - 30, x + w + 20, g) + dimensionLine({ y: 288, xs: [x, x + w], above: [`${m(b)} m`] }) + verticalDimension({ x: x + w + 26, ys: [y0, y1, g], labels: [`${m(h)} m`, `${m(c)} m`] })
      + rect('fig-wall', 510, n(y0), 10, n(h * k)) + rect('fig-member', 520, n(y0 + 6), 8, n(g - y0 - 6)) + ground(484, 560, g) + [0.2, 0.5, 0.8].map((f) => loadArrow(466, n(y0 + f * h * k), 507, n(y0 + f * h * k))).join('') + inkText(546, n(y0 + (h * k) / 2 + 6), `${q} kPa`) + dimText(524, g + 32, 'from the side', 'middle') });
}

export function figBetweenLimits({ b, d, As, fc }) {
  const k = 200 / (d + 60); const w = b * k; const h = (d + 60) * k; const x = 110; const y = 34; const s = y + d * k;
  return svgFigure({ height: 290, label: `Rectangular concrete beam ${b} mm wide with an effective depth of ${d} mm and ${As} square millimeters of steel.`,
    body: rect('fig-member', x, y, n(w), h) + `<rect class="fig-tie" x="${x + 9}" y="${y + 9}" width="${n(w - 18)}" height="${n(h - 18)}" rx="5"/>` + [0, 1, 2, 3].map((i) => dot(x + 18 + (i * (w - 36)) / 3, s, 6)).join('') + verticalDimension({ x: x - 22, ys: [y, s], labels: [`${d}`], side: 'left' }) + dimensionLine({ y: y + h + 24, xs: [x, x + w], above: [], below: `${b} mm` })
      + inkText(340, 80, `steel ${As} mm²`) + inkText(340, 112, 'yield strength 420 MPa') + inkText(340, 144, `concrete ${fc} MPa`) + inkText(340, 176, 'crushing strain 0.003') });
}

export function figNotchedJoist({ b, d, n: notch, L }) {
  const k = 110 / d; const y = 60; const h = 110; const c = notch * k; const x = 60; const e = 470; const body = [[x, y], [e, y], [e, y + h - c], [e - 44, y + h - c], [e - 44, y + h], [x + 44, y + h], [x + 44, y + h - c], [x, y + h - c]];
  return svgFigure({ height: 276, label: `Joist ${b} mm wide and ${d} mm deep on a span of ${L} m, with a notch ${notch} mm deep in its bottom face at each support.`,
    body: poly('fig-member', body) + rect('fig-wall', x, n(y + h - c), 30, n(c + 44)) + rect('fig-wall', e - 30, n(y + h - c), 30, n(c + 44)) + `<g class="fig-udl fig-load">${line('', x, y - 30, e, y - 30)}${Array.from({ length: 9 }, (_, i) => x + ((e - x) * i) / 8).map((q) => line('', n(q), y - 30, n(q), y - 4)).join('')}</g>`.replaceAll(' class=""', '') + dimensionLine({ y: 240, xs: [x + 15, e - 15], above: [], below: `${L} m` }) + line('fig-guide', x + 44, n(y + h - c), 170, n(y + h - c)) + line('fig-guide', x + 44, y + h, 170, y + h) + dimText(178, n(y + h + 24), `first joist: notch ${notch} mm`)
      + rect('fig-member', 540, y, n(b * k), h) + verticalDimension({ x: 524, ys: [y, y + h], labels: [`${d}`], side: 'left' }) + dimText(n(540 + (b * k) / 2), y + h + 26, `${b} mm`, 'middle') });
}

export function figTwoRibs({ B, t, b, h }) {
  const k = 420 / B; const x = 60; const y = 50; const T = t * k * 1.6; const H = h * k * 1.6; const w = b * k; const a = x + 420 * 0.22; const c = x + 420 * 0.78 - w;
  return svgFigure({ height: Math.round(y + T + H + 76), label: `Floor unit with a flange ${B} mm wide and ${t} mm thick on two ribs, each ${b} mm wide and ${h} mm deep. Not to scale.`,
    body: poly('fig-member', [[x, y], [x + 420, y], [x + 420, y + T], [c + w, y + T], [c + w, y + T + H], [c, y + T + H], [c, y + T], [a + w, y + T], [a + w, y + T + H], [a, y + T + H], [a, y + T], [x, y + T]]) + dimensionLine({ y: y - 20, xs: [x, x + 420], above: [`${B} mm`] }) + verticalDimension({ x: x + 450, ys: [y, y + T, y + T + H], labels: [`${t} mm`, `${h} mm`] }) + dimensionLine({ y: y + T + H + 22, xs: [a, a + w], above: [], below: `${b} mm` }) + dimensionLine({ y: y + T + H + 22, xs: [c, c + w], above: [], below: `${b} mm` }) });
}

export function figDropHammer({ m1, m2, h, R }) {
  const x = 190; const g = 226;
  return svgFigure({ height: 330, label: `Hammer of ${m1} kg that falls ${m(h)} m onto a pile of ${m2} kg. The soil resists with ${R} kN.`,
    body: line('fig-ink', x - 40, 16, x - 40, g) + line('fig-ink', x + 40, 16, x + 40, g) + rect('fig-wall', x - 32, 22, 64, 48) + `<rect class="fig-guide" fill="none" x="${x - 32}" y="${112}" width="64" height="48"/>` + rect('fig-member', x - 16, 160, 32, 140) + poly('fig-member', [[x - 16, 300], [x + 16, 300], [x, 320]]) + ground(50, x - 42, g) + ground(x + 42, 330, g) + verticalDimension({ x: x + 62, ys: [70, 160], labels: [`${m(h)} m`] }) + loadArrow(x - 36, 306, x - 36, 250, `${R} kN`, x - 48, 286, 'end')
      + inkText(370, 54, `hammer ${m1} kg`) + inkText(370, 200, `pile ${m2} kg`) + inkText(370, 286, 'the soil resists') });
}

export function figThreeCores({ d, P1, P2, P3, fc, k }) {
  const core = (x, P, i) => loadArrow(x, 22, x, 66, `${P} kN`, x + 14, 40) + rect('fig-wall', x - 40, 68, 80, 10) + rect('fig-member', x - 29, 78, 58, 104) + rect('fig-wall', x - 40, 182, 80, 10) + inkText(x, 136, `${i}`, 'middle') + dimensionLine({ y: 216, xs: [x - 29, x + 29], above: [], below: `${d} mm` });
  return svgFigure({ height: 262, label: `Three concrete cores ${d} mm in diameter that break at ${P1}, ${P2} and ${P3} kN. Specified strength ${fc} MPa.`,
    body: core(80, P1, 1) + core(210, P2, 2) + core(340, P3, 3) + inkText(436, 116, `specified ${fc} MPa`) + inkText(436, 150, `length factor ${k}`) });
}

export function figStraightTendon({ b, h, e }) {
  const x = 40; const y = 60; const H = 96; const c = y + H / 2; const t = c + (e / h) * H; const k = 150 / h; const w = b * k; const sx = 500 - w / 2; const sy = 46;
  return svgFigure({ height: 260, label: `Rectangular beam ${b} mm wide and ${h} mm deep with a straight tendon ${e} mm below its centroid from end to end.`,
    body: rect('fig-member', x, y, 340, H) + line('fig-guide', x, c, x + 340, c) + line('fig-tendon', x - 8, n(t), x + 348, n(t)) + pin(x + 14, y + H) + `<circle class="fig-wall" cx="${x + 326}" cy="${y + H + 11}" r="11"/>` + dimText(x + 170, c - 10, 'centroid', 'middle') + dimText(x + 170, y + H + 28, 'straight tendon', 'middle')
      + rect('fig-member', n(sx), sy, n(w), 150) + line('fig-guide', n(sx - 8), sy + 75, n(sx + w + 8), sy + 75) + [-1, 0, 1].map((i) => dot(500 + i * w * 0.24, sy + 75 + e * k, 5)).join('') + verticalDimension({ x: sx - 22, ys: [sy, sy + 150], labels: [`${h}`], side: 'left' }) + verticalDimension({ x: sx + w + 22, ys: [sy + 75, sy + 75 + e * k], labels: [`${e}`] }) + dimensionLine({ y: sy + 172, xs: [sx, sx + w], above: [], below: `${b} mm` }) });
}

export function figTwistedBeam({ b, h, co, db, Tu }) {
  const k = 190 / h; const w = b * k; const c = co * k; const x = 120; const y = 34;
  return svgFigure({ height: 286, label: `Concrete beam ${b} by ${h} mm with closed stirrups of ${db} mm bars, ${co} mm from the faces to their center line. Factored torque ${Tu} kN·m.`,
    body: rect('fig-member', x, y, n(w), 190) + `<rect class="fig-hole-open" x="${n(x + c)}" y="${n(y + c)}" width="${n(w - 2 * c)}" height="${n(190 - 2 * c)}" rx="4"/>` + [[1, 1], [0, 1], [1, 0], [0, 0]].map(([p, q]) => dot(p ? x + c + 9 : x + w - c - 9, q ? y + c + 9 : y + 190 - c - 9, 5)).join('') + verticalDimension({ x: x - 22, ys: [y, y + 190], labels: [`${h}`], side: 'left' }) + dimensionLine({ y: 246, xs: [x, x + w], above: [], below: `${b} mm` }) + dimText(n(x + w + 12), n(y + 20), `${co} mm to the stirrup center`)
      + rect('fig-member', 370, 116, 190, 54) + [390, 420, 450, 480, 510, 540].map((q) => line('fig-line-shear', q, 122, q, 164)).join('') + path('fig-line-moment', 'M574,108 Q600,143 574,178') + `<g class="fig-arrow-m">${poly('', [[563, 189], [584, 180], [570, 169]]).replace(' class=""', '')}</g>` + inkText(466, 214, `${Tu} kN·m, stirrups ${db} mm`, 'middle') });
}
