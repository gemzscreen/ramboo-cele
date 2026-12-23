// Exam figures: beam past its support, bar with an arm, beam under a partition, box tube, bolted sphere, bracket on
// two welds, column of two channels, footing beside a limit, draped tendon and tied boom. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const pin = (x, y) => poly('fig-wall', [[x, y], [x - 14, y + 22], [x + 14, y + 22]]);

export function figOverhangLoads({ L, c, w, P }) {
  const x = 50; const k = 440 / (L + c); const b = x + L * k; const e = x + 440; const y = 140;
  return svgFigure({ height: 250, label: `Beam ${L} m between supports A and B that goes on ${m(c)} m past B. Live load of ${w} kN/m and one load of ${P} kN.`,
    body: rect('fig-member', x, y, 440, 16) + pin(x, y + 16) + ring('fig-wall', b, y + 27, 11) + `<g class="fig-udl fig-load">${line('', x + 60, y - 26, x + 170, y - 26)}${[0, 22, 44, 66, 88, 110].map((q) => line('', x + 60 + q, y - 26, x + 60 + q, y - 4)).join('')}</g>`.replaceAll(' class=""', '') + dimText(x + 60, y - 38, `${w} kN/m on any part`) + loadArrow(x + 300, 40, x + 300, y - 4, `${P} kN at any point`, x + 312, 58) + inkText(x - 22, y + 36, 'A', 'middle') + inkText(n(b + 26), y + 36, 'B', 'middle') + dimensionLine({ y: 206, xs: [x, b, e], above: [], below: '' }) + dimText(n((x + b) / 2), 234, `${L} m`, 'middle') + dimText(n((b + e) / 2), 234, `${m(c)} m`, 'middle') });
}

export function figBarAndArm({ d, a, b, P }) {
  const x = 80; const y = 90; const ex = x + 250; const fx = ex + 90; const fy = y + 84;
  return svgFigure({ height: 290, label: `Round bar ${d} mm in diameter and ${a} mm long, fixed to a wall, with a level arm ${b} mm long at its free end. A load of ${P} kN hangs from the arm.`,
    body: poly('fig-soil', [[x - 34, y - 60], [x, y - 40], [x, y + 90], [x - 34, y + 70]]) + line('fig-line-ink', x, y - 40, x, y + 90) + poly('fig-member', [[x, y - 14], [ex, y - 14], [ex, y + 14], [x, y + 14]]) + poly('fig-member', [[ex - 14, y + 12], [ex + 14, y - 12], [fx + 12, fy - 10], [fx - 14, fy + 12]]) + dot(fx, fy) + loadArrow(fx, fy + 6, fx, fy + 82, `${P} kN`, fx + 14, fy + 68)
      + dimensionLine({ y: 36, xs: [x, ex], above: [`${a} mm`] }) + dimText(ex + 74, y + 34, `arm ${b} mm`) + inkText(x + 14, y + 48, `bar ${d} mm in diameter`) });
}

export function figLastingSag({ D, V, s, As, b, d }) {
  const x = 40; const y = 86;
  return svgFigure({ height: 270, label: `Concrete beam ${b} mm wide with an effective depth of ${d} mm and ${As} square millimeters of compression steel. A partition stands on it.`,
    body: rect('fig-wall', x + 60, 20, 190, y - 20) + [42, 64].map((q) => line('fig-ink', x + 60, q, x + 250, q)).join('') + rect('fig-member', x, y, 310, 40) + pin(x + 10, y + 40) + ring('fig-wall', x + 300, y + 51, 11) + path('fig-guide-arc', `M${x + 10},${y + 40} Q${x + 155},${y + 92} ${x + 300},${y + 40}`) + inkText(x, 196, `at once, dead load: ${D} mm`) + inkText(x, 226, `at once, live load: ${V} mm`) + inkText(x, 256, `live load that stays: ${s}%`)
      + rect('fig-member', 410, 50, 90, 140) + dot(426, 66, 5) + dot(484, 66, 5) + [426, 445, 465, 484].map((q) => dot(q, 172, 6)).join('') + inkText(455, 36, `${As} mm²`, 'middle') + verticalDimension({ x: 526, ys: [50, 172], labels: [`${d}`] }) + dimensionLine({ y: 214, xs: [410, 500], above: [], below: `${b} mm` }) });
}

export function figBoxTube({ b, h, t, T, L }) {
  const k = 170 / Math.max(b, h); const W = b * k; const H = h * k; const x = 150 - W / 2; const y = 130 - H / 2;
  return svgFigure({ height: 290, label: `Rectangular steel tube, ${b} by ${h} mm to the middle of the walls, wall ${t} mm, ${L} m long, twisted by ${T} kN·m.`,
    body: rect('fig-member', n(x - 6), n(y - 6), n(W + 12), n(H + 12)) + `<rect class="fig-hole" x="${n(x + 6)}" y="${n(y + 6)}" width="${n(W - 12)}" height="${n(H - 12)}"/>` + rect('fig-guide', n(x), n(y), n(W), n(H)).replace('/>', ' fill="none"/>') + dimensionLine({ y: 246, xs: [x, x + W], above: [], below: `${b} mm` }) + verticalDimension({ x: 262, ys: [y, y + H], labels: [`${h} mm`] })
      + rect('fig-member', 380, 96, 160, 40) + line('fig-line-ink', 380, 80, 380, 152) + path('fig-line-moment', 'M556,92 Q578,116 556,140') + `<g class="fig-arrow-m">${poly('', [[547, 150], [566, 141], [553, 131]]).replace(' class=""', '')}</g>` + inkText(460, 70, `T = ${T} kN·m`, 'middle') + dimensionLine({ y: 176, xs: [380, 540], above: [], below: `${L} m` }) + inkText(460, 238, `wall ${t} mm`, 'middle') });
}

export function figBoltedSphere({ D, t, p, n: bolts }) {
  const x = 190; const y = 140; const R = 96;
  return svgFigure({ height: 290, label: `Steel sphere with an inside diameter of ${m(D)} m and a wall of ${t} mm, made of two halves held by ${bolts} bolts. Gas pressure ${p} MPa.`,
    body: ring('fig-member', x, y, R) + `<circle class="fig-hole" cx="${x}" cy="${y}" r="${R - 10}"/>` + rect('fig-wall', x - R - 26, y - 10, 28, 9) + rect('fig-wall', x - R - 26, y + 1, 28, 9) + rect('fig-wall', x + R - 2, y - 10, 28, 9) + rect('fig-wall', x + R - 2, y + 1, 28, 9) + line('fig-line-ink', x - R - 15, y - 18, x - R - 15, y + 18) + line('fig-line-ink', x + R + 15, y - 18, x + R + 15, y + 18)
      + line('fig-dim', x - R + 10, y + 26, x + R - 10, y + 26) + dimText(x, y + 50, `${m(D)} m inside`, 'middle') + inkText(x, y - 28, `${p} MPa`, 'middle') + inkText(360, 88, `wall ${t} mm`) + inkText(360, y + 6, `${bolts} bolts around`) + line('fig-ink', x - 30, y + R, x - 44, y + R + 34) + line('fig-ink', x + 30, y + R, x + 44, y + R + 34) + ground(x - 90, x + 90, y + R + 34) });
}

export function figBracketWelds({ Lw, b, e, P }) {
  const k = 0.42; const H = Lw * k; const W = b * k; const cx = 170; const y = 74; const px = cx + e * k + 60;
  return svgFigure({ height: 290, label: `Bracket plate on a column with two upright welds ${Lw} mm long and ${b} mm apart. A load of ${P} kN acts ${e} mm from the middle of the welds.`,
    body: rect('fig-wall', n(cx - W / 2 - 26), 20, n(W + 52), 196) + poly('fig-member', [[cx - W / 2, y], [px + 22, y], [px + 22, y + 46], [cx + W / 2, y + H], [cx - W / 2, y + H]]) + line('fig-line-shear', n(cx - W / 2), y, n(cx - W / 2), n(y + H)) + line('fig-line-shear', n(cx + W / 2), y, n(cx + W / 2), n(y + H)) + dot(cx, y + H / 2) + line('fig-guide', cx, n(y + H / 2), cx, 246) + line('fig-guide', n(px), y, n(px), 246)
      + loadArrow(n(px), 14, n(px), y - 2, `${P} kN`, n(px + 14), 36) + dimensionLine({ y: 246, xs: [cx, px], above: [], below: `${e} mm` }) + verticalDimension({ x: n(cx - W / 2 - 44), ys: [y, y + H], labels: [`${Lw} mm`], side: 'left' }) + dimText(cx, 58, `${b} mm`, 'middle') });
}

export function figTwoChannels({ A, Ix, Iy, x: xc }) {
  const cy = 130; const h = 150; const ch = (x, s) => poly('fig-member', [[x, cy - h / 2], [x + s * 54, cy - h / 2], [x + s * 54, cy - h / 2 + 12], [x + s * 10, cy - h / 2 + 12], [x + s * 10, cy + h / 2 - 12], [x + s * 54, cy + h / 2 - 12], [x + s * 54, cy + h / 2], [x, cy + h / 2]]);
  return svgFigure({ height: 280, label: `Column of two steel channels with their backs toward each other and a gap between them. Each has an area of ${A} square millimeters.`,
    body: ch(130, -1) + ch(230, 1) + line('fig-guide', 60, cy, 300, cy) + line('fig-guide', 180, 36, 180, 226) + [70, 190].map((q) => line('fig-guide', 130, q, 230, q)).join('') + dimensionLine({ y: 246, xs: [130, 230], above: [], below: 'gap' }) + dot(114, cy) + dot(246, cy) + dimText(316, cy + 6, 'x') + dimText(180, 28, 'y', 'middle')
      + inkText(360, 84, 'one channel') + inkText(360, 118, `A = ${A} mm²`) + inkText(360, 152, `I across = ${m(Ix)} × 10⁶ mm⁴`) + inkText(360, 186, `I along = ${m(Iy)} × 10⁶ mm⁴`) + inkText(360, 220, `centroid ${xc} mm from back`) });
}

export function figNarrowFooting({ B, Lf, c }) {
  const k = 330 / Lf; const H = B * k; const x = 70; const y = 58; const cx = x + 165; const s = c * k;
  return svgFigure({ height: Math.round(y + H + 72), label: `Plan of a footing ${m(B)} m wide and ${m(Lf)} m long along a lot line, with a column ${m(c)} m square at the center.`,
    body: rect('fig-soil', x - 30, y - 16, 390, 12) + rect('fig-member', x, y, 330, n(H)) + rect('fig-wall', n(cx - s / 2), n(y + H / 2 - s / 2), n(s), n(s)) + line('fig-guide', n(cx - H / 2), y, n(cx - H / 2), n(y + H)) + line('fig-guide', n(cx + H / 2), y, n(cx + H / 2), n(y + H)) + dimensionLine({ y: y + H + 26, xs: [x, x + 330], above: [], below: `${m(Lf)} m` }) + verticalDimension({ x: x + 352, ys: [y, y + H], labels: [`${m(B)} m`] }) + inkText(x + 420, n(y + H / 2 - 26), 'column', 'start') + inkText(x + 420, n(y + H / 2 + 6), `${m(c)} m square`) + dimText(x - 30, y - 26, 'lot line') });
}

export function figDrapedTendon({ fj, e, L }) {
  const x = 70; const b = 400; const y = 80; const h = 100;
  return svgFigure({ height: 260, label: `Post-tensioned beam ${L} m long with a parabolic tendon that sags ${e} mm at midspan. A jack pulls it to ${fj} MPa at the left end.`,
    body: rect('fig-member', x, y, b, h) + line('fig-guide', x, y + 24, x + b, y + 24) + path('fig-line-shear', `M${x},${y + 24} Q${x + b / 2},${y + 136} ${x + b},${y + 24}`) + rect('fig-wall', x - 14, y + 10, 14, 28) + rect('fig-wall', x + b, y + 10, 14, 28) + loadArrow(x - 16, y + 24, 12, y + 24) + inkText(20, y - 22, `jack, ${fj} MPa`) + inkText(x + b + 14, y - 22, 'fixed anchor', 'end') + verticalDimension({ x: x + b / 2, ys: [y + 24, y + 80], labels: [`${e} mm`] }) + dimensionLine({ y: 216, xs: [x, x + b], above: [], below: `${L} m` }) });
}

export function figTiedBoom({ L, q, W, Q }) {
  const a = (q * Math.PI) / 180; const k = Math.min(230 / Math.cos(a), 190 / Math.sin(a), 250); const x = 90; const y = 256; const X = (f) => x + f * k * Math.cos(a); const Y = (f) => y - f * k * Math.sin(a);
  return svgFigure({ height: 306, label: `Boom ${L} m long at ${q} degrees, hinged at the foot of a wall and held by a level rope from its top. It carries ${Q} kN at the top.`,
    body: rect('fig-soil', x - 52, 20, 26, y - 4) + line('fig-line-ink', x - 26, 20, x - 26, y + 16) + ground(x - 26, 520, y + 16) + line('fig-line-shear', x - 26, n(Y(1)), n(X(1)), n(Y(1))) + `<line class="fig-line-ink" x1="${x}" y1="${y}" x2="${n(X(1))}" y2="${n(Y(1))}" stroke-width="7"/>` + pin(x, y - 6) + dot(x, y) + dot(X(1), Y(1)) + dot(X(0.5), Y(0.5)) + loadArrow(n(X(1)), n(Y(1) + 6), n(X(1)), n(Y(1) + 78), `${Q} kN`, n(X(1) + 14), n(Y(1) + 60)) + loadArrow(n(X(0.5)), n(Y(0.5) + 6), n(X(0.5)), n(Y(0.5) + 56), `${W} kN`, n(X(0.5) + 14), n(Y(0.5) + 52))
      + dimText(n((x - 26 + X(1)) / 2), n(Y(1) - 10), 'rope', 'middle') + path('fig-dim', `M${x + 40},${y} A40 40 0 0 0 ${n(x + 40 * Math.cos(a))},${n(y - 40 * Math.sin(a))}`) + dimText(x + 50, y - 6, `${q}°`) + inkText(550, 40, `boom ${L} m`, 'end') });
}
