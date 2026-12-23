// Exam figures: cantilever on a rod, floor plan, bolted bracket, beam braced at midspan, pier, box beam,
// doubly reinforced section, spiral column, pile cap and rope on a pipe. Givens only.
import { metres as m, sub, svgFigure, dimensionLine, verticalDimension, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const dot = (x, y, r = 5) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const lines = (x, y, texts, step = 34) => texts.map((t, i) => inkText(x, y + i * step, t)).join('');

export function figRodBeam({ w, L, Lr, d, I }) {
  const [x1, x2, y] = [70, 390, 190];
  return svgFigure({ height: 262, label: `Beam ${m(L)} m long fixed to a wall at its left end and hung from a rod ${m(Lr)} m long and ${d} mm in diameter at its right end, with ${w} kN/m over its length.`,
    body: rect('fig-wall', x1 - 18, y - 50, 18, 110) + rect('fig-member', x1, y, x2 - x1, 16) + line('fig-ink', x2 - 6, 34, x2 - 6, y) + rect('fig-wall', x2 - 50, 22, 88, 12) + Array.from({ length: 9 }, (_, i) => loadArrow(x1 + 14 + i * 35, y - 36, x1 + 14 + i * 35, y - 3)).join('') + line('fig-ink', x1 + 14, y - 36, x1 + 294, y - 36) + inkText(x1 + 130, y - 50, `${w} kN/m`, 'middle') + dimensionLine({ y: y + 38, xs: [x1, x2], above: [], below: `${m(L)} m` })
      + verticalDimension({ x: x2 + 24, ys: [34, y], labels: [''] }) + inkText(x2 - 18, 100, `${m(Lr)} m`, 'end') + lines(450, 80, [`rod ${d} mm`, `beam I =`, `${I} × 10⁶ mm⁴`]) });
}

export function figFloorPlan({ s, B, D, L }) {
  const [x, y, w, h] = [70, 40, 270, 90]; const c = w / 3;
  return svgFigure({ height: 290, label: `Floor plan: beams ${m(B)} m long and ${m(s)} m apart on both sides of a girder that spans three spacings. Dead load ${m(D)} kPa, live load ${m(L)} kPa.`,
    body: rect('fig-soil', x, y, w, 2 * h) + [0, 1, 2, 3].map((i) => line('fig-ink', x + i * c, y, x + i * c, y + 2 * h)).join('') + rect('fig-member', x - 4, y + h - 6, w + 8, 12) + [y, y + 2 * h].map((q) => line('fig-guide', x, q, x + w, q)).join('') + [0, w].map((q) => [0, h, 2 * h].map((r) => rect('fig-ink-fill', x + q - 8, y + r - 8, 16, 16)).join('')).join('')
      + dimensionLine({ y: y + 2 * h + 26, xs: [x, x + c, x + 2 * c, x + w], above: [], below: `3 spaces at ${m(s)} m` }) + verticalDimension({ x: x + w + 30, ys: [y, y + h, y + 2 * h], labels: [`${m(B)} m`, `${m(B)} m`] })
      + lines(466, 90, ['girder in the', 'middle', `dead ${m(D)} kPa`, `live ${m(L)} kPa`]) });
}

export function figBoltedBracket({ P, e, g, p }) {
  const k = 0.62; const [cx, cy] = [180, 140]; const G = (g / 2) * k; const q = p * k; const xp = cx + e * k;
  return svgFigure({ height: 286, label: `Bracket on six bolts, two lines ${g} mm apart with bolts ${p} mm apart, and a load of ${P} kN at ${e} mm to the right of the center.`,
    body: rect('fig-member', cx - G - 34, 18, 2 * G + 68, 226) + poly('fig-soil', [[cx - G - 20, cy - q - 22], [xp + 16, cy - q - 22], [xp + 16, cy - q + 16], [cx + G + 24, cy + q + 22], [cx - G - 20, cy + q + 22]]) + path('fig-ink', `M${n(cx - G - 20)},${n(cy - q - 22)} H${n(xp + 16)} v38 L${n(cx + G + 24)},${n(cy + q + 22)} H${n(cx - G - 20)} Z`)
      + [-G, G].map((x) => [-q, 0, q].map((y) => dot(cx + x, cy + y, 6)).join('')).join('') + loadArrow(xp, cy - q - 70, xp, cy - q - 26, `${P} kN`, xp + 14, cy - q - 48) + line('fig-guide', cx, cy, cx, 262) + line('fig-guide', xp, cy - q - 20, xp, 262) + dimensionLine({ y: 258, xs: [cx, xp], above: [], below: `${e} mm` })
      + lines(430, 110, [`lines ${g} mm apart`, `bolts ${p} mm apart`, 'in each line']) });
}

export function figLtbBeam({ Zx, Sx, Lp, Lr, Lb }) {
  const [x1, x2, y] = [60, 580, 90]; const mid = (x1 + x2) / 2;
  return svgFigure({ height: 250, label: `Simple beam with a span of ${m(2 * Lb)} m, braced at the supports and at midspan. Zx ${Zx}, Sx ${Sx}, in thousand cubic millimeters. Lp ${Lp} m, Lr ${Lr} m.`,
    body: Array.from({ length: 14 }, (_, i) => loadArrow(x1 + 10 + i * 38.4, y - 40, x1 + 10 + i * 38.4, y - 3)).join('') + line('fig-ink', x1 + 10, y - 40, x2 - 10, y - 40) + inkText(mid, 34, 'w = ?', 'middle') + rect('fig-member', x1, y, x2 - x1, 18) + [x1, mid, x2].map((x) => inkText(x, y + 14, '×', 'middle')).join('') + [x1, x2].map((x) => poly('fig-member', [[x, y + 18], [x - 13, y + 40], [x + 13, y + 40]]) + ground(x - 20, x + 20, y + 40)).join('') + dimensionLine({ y: y + 66, xs: [x1, mid, x2], above: [], below: `braced at ×, ${m(Lb)} m apart` })
      + lines(110, 208, [`${sub('Z', 'x')}= ${Zx} × 10³ mm³`, `${sub('S', 'x')}= ${Sx} × 10³ mm³`]) + lines(420, 208, [`${sub('L', 'p')}= ${m(Lp)} m`, `${sub('L', 'r')}= ${m(Lr)} m`]) });
}

export function figPier({ b, h, P, ex, ey }) {
  const k = 0.22; const [cx, cy] = [210, 128]; const w = b * k; const d = h * k; const px = cx + Math.max(ex * k, 9); const py = cy - Math.max(ey * k, 9);
  return svgFigure({ height: 292, label: `Plan of a pier ${b} by ${h} mm with a load of ${P} kN at x = ${ex} mm and y = ${ey} mm from the center.`,
    body: rect('fig-member', n(cx - w / 2), n(cy - d / 2), n(w), n(d)) + line('fig-guide', cx - w / 2 - 26, cy, cx + w / 2 + 30, cy) + line('fig-guide', cx, cy + d / 2 + 8, cx, cy - d / 2 - 12) + inkText(cx + w / 2 + 38, cy + 7, 'x') + inkText(cx + 10, cy - d / 2 - 8, 'y') + dot(px, py, 6) + dimensionLine({ y: cy + d / 2 + 24, xs: [cx - w / 2, cx + w / 2], above: [], below: `${b} mm` }) + verticalDimension({ x: cx - w / 2 - 44, ys: [cy - d / 2, cy + d / 2], labels: [`${h} mm`], side: 'left' })
      + lines(410, 100, [`load ${P} kN at`, `x = ${ex} mm`, `y = ${ey} mm`]) });
}

export function figNailedBox({ b, h, t, V, F }) {
  const k = 0.46; const w = b * k; const d = h * k; const q = t * k; const [x, y] = [120, 22];
  return svgFigure({ height: n(y + d + 58), label: `Box beam ${b} mm wide and ${h} mm deep made of planks ${t} mm thick, nailed in two rows at the top and at the bottom. Shear ${V} kN, ${F} N on a nail.`,
    body: rect('fig-member', x, y, n(w), n(q)) + rect('fig-member', x, n(y + d - q), n(w), n(q)) + [x, x + w - q].map((a) => rect('fig-member', n(a), n(y + q), n(q), n(d - 2 * q))).join('') + [x + q / 2, x + w - q / 2].map((a) => line('fig-line-ink', n(a), y - 4, n(a), n(y + 2 * q)) + line('fig-line-ink', n(a), n(y + d + 4), n(a), n(y + d - 2 * q))).join('') + dimensionLine({ y: y + d + 26, xs: [x, x + w], above: [], below: `${b} mm` }) + verticalDimension({ x: x - 24, ys: [y, y + d], labels: [`${h} mm`], side: 'left' })
      + lines(360, 66, [`planks ${t} mm thick`, `shear ${V} kN`, `${F} N on each nail`]) });
}

export function figDoublyBeam({ b, d, dp, As, Ap, fc }) {
  const k = 0.34; const w = b * k; const [x, y] = [150, 20]; const H = (d + 65) * k; const yt = y + d * k; const yc = y + dp * k;
  const bars = (q, count, r) => Array.from({ length: count }, (_, i) => dot(x + 20 + (i * (w - 40)) / (count - 1), q, r)).join('');
  return svgFigure({ height: n(y + H + 56), label: `Beam ${b} mm wide with tension steel at ${d} mm and compression steel at ${dp} mm below the top. Concrete ${fc} MPa.`,
    body: rect('fig-member', x, y, n(w), n(H)) + bars(yc, 2, 5) + bars(yt, 4, 6) + verticalDimension({ x: x - 24, ys: [y, yt], labels: [`${d} mm`], side: 'left' }) + verticalDimension({ x: x + w + 20, ys: [y, yc], labels: [`${dp} mm`] }) + line('fig-guide', x - 24, n(yt), x + 14, n(yt)) + dimensionLine({ y: y + H + 22, xs: [x, x + w], above: [], below: `${b} mm` })
      + lines(400, 60, [`top steel ${Ap} mm²`, `bottom steel ${As} mm²`, `${sub("f'", 'c')}= ${fc} MPa`, `${sub('f', 'y')}= 420 MPa`]) });
}

export function figSpiralColumn({ D, n: count, db, ds, fc }) {
  const k = 0.36; const R = (D * k) / 2; const [cx, cy] = [170, R + 20]; const Rs = R - 40 * k; const Rb = Rs - (ds + db / 2) * k;
  return svgFigure({ height: n(cy + R + 56), label: `Round column ${D} mm in diameter with ${count} bars of ${db} mm inside a ${ds} mm spiral, cover 40 mm. Concrete ${fc} MPa.`,
    body: ring('fig-member', cx, cy, R) + `<circle class="fig-ink" fill="none" cx="${cx}" cy="${n(cy)}" r="${n(Rs)}"/>` + Array.from({ length: count }, (_, i) => dot(cx + Rb * Math.sin((2 * Math.PI * i) / count), cy - Rb * Math.cos((2 * Math.PI * i) / count), 5)).join('') + dimensionLine({ y: cy + R + 24, xs: [cx - R, cx + R], above: [], below: `${D} mm` })
      + lines(350, 56, [`${count} bars, ${db} mm`, `spiral ${ds} mm`, 'cover 40 mm', `${sub("f'", 'c')}= ${fc} MPa`, 'steel 420 MPa']) });
}

export function figPileCap({ P, M, s, c }) {
  const k = 88; const cx = 200; const q = s * k; const e = 0.45 * k; const y = 84;
  return svgFigure({ height: 290, label: `Cap on three lines of two piles ${m(s)} m apart, with a column ${m(c)} m wide at the center. Load ${P} kN and moment ${M} kN·m.`,
    body: loadArrow(cx, 6, cx, 46) + rect('fig-member', n(cx - (c * k) / 2), 48, n(c * k), 38) + rect('fig-member', n(cx - q - e), y, n(2 * (q + e)), 46) + [-q, 0, q].map((x) => rect('fig-wall', n(cx + x - 12), y + 46, 24, 78)).join('') + path('fig-dim', `M${cx - 46},44 A48,40 0 0 1 ${cx + 46},36`) + poly('fig-ink-fill', [[cx + 56, 46], [cx + 38, 40], [cx + 50, 28]]) + dimensionLine({ y: 232, xs: [cx - q, cx, cx + q], above: [], below: `${m(s)} m each, two piles in a line` })
      + lines(410, 70, [`P = ${P} kN`, `M = ${M} kN·m`, `column ${m(c)} m`]) });
}

export function figRope({ W, mu, a, H }) {
  const [cx, cy, R] = [200, 100, 56]; const q = (a * Math.PI) / 180; const ex = cx + R * Math.cos(Math.PI - q); const ey = cy - R * Math.sin(Math.PI - q); const tx = Math.sin(q); const ty = -Math.cos(q);
  // The rope comes up on the left and runs clockwise over the pipe through the angle of contact.
  const far = [ex + tx * 84, ey + ty * 84];
  return svgFigure({ height: 262, label: `Rope over a fixed pipe with an angle of contact of ${a} degrees, friction coefficient ${mu}. A load of ${W} N hangs on the left. The worker can pull ${H} N.`,
    body: ring('fig-member', cx, cy, R) + path('fig-line-moment', `M${cx - R},200 V${cy} A${R},${R} 0 ${a > 180 ? 1 : 0} 1 ${n(ex)},${n(ey)}`) + loadArrow(n(ex), n(ey), n(far[0]), n(far[1])) + rect('fig-wall', cx - R - 24, 200, 48, 40) + inkText(cx - R - 34, 226, `${W} N`, 'end') + inkText(cx, cy + 7, `${a}°`, 'middle')
      + lines(400, 90, [`friction ${mu}`, `worker: ${H} N`]) });
}
