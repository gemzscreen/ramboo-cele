// Exam figures: girder without diagonals, tapered rod, gate on two hinges, roller at a step, crane runway beam, concrete stair, tank with wound wires, two-span girder warmed from above. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const pin = (x, y) => poly('fig-member', [[x, y], [x - 12, y + 20], [x + 12, y + 20]]) + ground(x - 22, x + 22, y + 20);
const roller = (x, y) => circle('fig-member', x, y + 10, 10) + ground(x - 22, x + 22, y + 20);

export function figVierendeel({ P, a, h }) {
  const [x, k] = [70, 100]; const low = 190; const top = R(low - Math.min(120, (k * h) / a)); const xs = [0, 1, 2, 3, 4].map((i) => x + i * k);
  return svgFigure({ height: 310, label: `Girder of four panels of ${m(a)} m with chords ${m(h)} m apart, no diagonals, and ${P} kN at each of the three inner lower joints.`,
    body: rect('fig-ink-fill', x - 4, top - 4, 408, 8) + rect('fig-ink-fill', x - 4, low - 4, 408, 8) + xs.map((q) => rect('fig-ink-fill', q - 4, top, 8, low - top)).join('') + pin(x, low + 4) + roller(xs[4], low + 4) + xs.slice(1, 4).map((q) => loadArrow(q, low + 6, q, low + 46) + inkText(q + 8, low + 42, `${P} kN`)).join('') + dimensionLine({ y: 272, xs, above: ['', '', '', ''], below: '' }) + dimText(270, 298, `4 panels of ${m(a)} m`, 'middle') + verticalDimension({ x: 36, ys: [top, low], labels: [''] }) + dimText(36, top - 14, `${m(h)} m`, 'middle') });
}

export function figTaperedRod({ d1, d2, L, P }) {
  const [x1, x2, y] = [110, 430, 90]; const a = 34; const b = (a * d1) / d2;
  return svgFigure({ height: 210, label: `Round rod ${m(L)} m long that tapers from ${d2} mm to ${d1} mm in diameter, with a pull of ${P} kN.`,
    body: poly('fig-member', [[x1, y - a], [x2, y - b], [x2, y + b], [x1, y + a]]) + line('fig-guide', x1 - 20, y, x2 + 20, y) + loadArrow(x1 - 4, y, x1 - 64, y) + loadArrow(x2 + 4, y, x2 + 64, y) + inkText(x1 - 64, y - 16, `${P} kN`) + inkText(x2 + 64, y - 16, `${P} kN`, 'end') + dimText(x1, y - a - 14, `${d2} mm`) + dimText(x2, y - a - 14, `${d1} mm`, 'end') + dimensionLine({ y: 156, xs: [x1, x2], above: [''], below: '' }) + dimText(270, 182, `${m(L)} m`, 'middle') });
}

export function figGateHinges({ W, w, b, h }) {
  const k = 270 / b; const x = 119; const H = h * k; const base = 234; const lo = base - 34; const up = lo - H; const e = x + 270;
  return svgFigure({ height: 300, label: `Gate ${m(b)} m wide that weighs ${W} N, on two hinges ${m(h)} m apart, with a child of ${w} N at the free end.`,
    body: rect('fig-wall', 84, n(up - 36), 24, n(base - up + 36)) + ground(40, 510, base) + rect('fig-member', x, n(up - 10), 270, 7) + rect('fig-member', x, n(lo + 3), 270, 7) + [0, 1, 2, 3, 4, 5].map((i) => rect('fig-member', x + i * 52.6, n(up - 10), 7, n(H + 20))).join('') + [up, lo].map((y) => line('fig-ink', 108, n(y), x, n(y)) + circle('fig-ink-fill', x, y, 6)).join('') + loadArrow(x + 131.5, R((up + lo) / 2 - 24), x + 131.5, R((up + lo) / 2 + 26)) + inkText(x + 131.5, n((up + lo) / 2 - 32), `${W} N`, 'middle') + loadArrow(e - 4, n(up - 46), e - 4, n(lo + 1)) + inkText(e + 8, n(up - 22), `child ${w} N`) + verticalDimension({ x: 58, ys: [R(up), R(lo)], labels: [''] }) + dimText(58, n(up - 46), `${m(h)} m`, 'middle') + dimensionLine({ y: 262, xs: [x, e], above: [''], below: '' }) + dimText(x + 135, 288, `${m(b)} m`, 'middle') });
}

export function figRollerCurb({ W, D, c }) {
  const r = 84; const k = (2 * r) / D; const y = 230; const s = c * k; const xc = 220; const cy = y - r; const xe = xc + Math.sqrt(r * r - (r - s) ** 2);
  return svgFigure({ height: 268, label: `Roller with a diameter of ${D} mm and a weight of ${W} kN against a step ${c} mm high.`,
    body: rect('fig-soil', n(xe), n(y - s), n(500 - xe), n(s)) + line('fig-ink', n(xe), n(y - s), 500, n(y - s)) + line('fig-ink', n(xe), n(y - s), n(xe), y) + ground(60, 500, y) + circle('fig-member', xc, cy, r) + circle('fig-ink-fill', xc, cy, 5) + loadArrow(xc, cy + 6, xc, cy + 54) + inkText(xc - 10, cy + 40, `${W} kN`, 'end') + loadArrow(xc + 6, cy, xc + 150, cy) + inkText(xc + 90, cy - 14, 'pull, question 1') + verticalDimension({ x: 104, ys: [y - 2 * r, y], labels: [''] }) + dimText(92, cy + 5, `${D} mm`, 'end') + verticalDimension({ x: 440, ys: [R(y - s), y], labels: [''] }) + dimText(440, n(y - s - 14), `step ${c} mm`, 'middle') });
}

export function figRunwayBeam({ L, s, P, H }) {
  const [x, y] = [60, 120]; const k = 290 / L; const e = x + 290; const a = x + 26; const b = a + s * k; const wheel = (q) => circle('fig-wall', q, y - 13, 12) + loadArrow(R(q), 44, R(q), y - 28) + inkText(R(q), 34, `${P} kN`, 'middle');
  return svgFigure({ height: 230, label: `Beam with a simple span of ${m(L)} m under two wheels ${m(s)} m apart, each with ${P} kN down and ${H} kN sideways on the top flange.`,
    body: rect('fig-member', x, y, 290, 20) + line('fig-ink', x, y + 4, e, y + 4) + line('fig-ink', x, y + 16, e, y + 16) + pin(x, y + 20) + roller(e, y + 20) + wheel(a) + wheel(b) + dimensionLine({ y: 68, xs: [R(a), R(b)], above: [''], below: '' }) + dimText(n((a + b) / 2), 88, `${m(s)} m`, 'middle') + dimensionLine({ y: 184, xs: [x, e], above: [''], below: '' }) + dimText(x + 145, 210, `${m(L)} m`, 'middle') + poly('fig-member', [[430, y - 26], [500, y - 26], [500, y - 17], [469, y - 17], [469, y + 31], [500, y + 31], [500, y + 40], [430, y + 40], [430, y + 31], [461, y + 31], [461, y - 17], [430, y - 17]]) + loadArrow(384, y - 21, 427, y - 21) + inkText(384, y - 34, `${H} kN`) + loadArrow(465, 44, 465, y - 29) + inkText(465, 34, `${P} kN`, 'middle') + dimText(465, 184, 'section', 'middle') + dimText(e + 12, 210, 'wheels at any place') });
}

export function figStairSlab({ R: rise, T, t, L }) {
  const N = 7; const [x, y] = [90, 214]; const sx = 44; const sy = (sx * rise) / T; const c = Math.hypot(sx, sy) / sx; const q = ((t * sx) / T) * c; const pts = [[x, y]]; for (let i = 0; i < N; i++) pts.push([x + i * sx, y - (i + 1) * sy], [x + (i + 1) * sx, y - (i + 1) * sy]); const X = x + N * sx; const at = (z) => y - ((z - x) / sx) * sy + q; const z = x + 3.5 * sx;
  return svgFigure({ height: 306, label: `Stair with risers of ${rise} mm and treads of ${T} mm on a sloping slab ${t} mm thick with a horizontal span of ${m(L)} m between two landing beams.`,
    body: poly('fig-member', [...pts, [X, at(X)], [x, at(x)]]) + rect('fig-wall', x - 26, n(y - sy), 26, n(sy + q + 14)) + rect('fig-wall', X, n(y - N * sy), 26, n(sy + q + 14)) + dimText(x + sx * 2 + 20, n(y - 3 * sy - 14), `tread ${T}`, 'end') + dimText(n(x + 3 * sx + 8), n(y - 4 * sy - 14), `riser ${rise}`, 'end') + line('fig-dim', n(z), n(at(z)), n(z - (q * sy) / Math.hypot(sx, sy) / c), n(at(z) - q / c / c)) + dimText(n(z + 12), n(at(z) + 20), `slab ${t} mm`) + dimensionLine({ y: 268, xs: [x, X], above: [''], below: '' }) + dimText(n((x + X) / 2), 294, `horizontal span ${m(L)} m`, 'middle') + dimText(520, 294, 'steps in mm', 'end') });
}

export function figRingWires({ D, H, t, w }) {
  const [l, r, y] = [70, 330, 220]; const k = 150 / H; const top = y - 150 - 22; const T = 16;
  return svgFigure({ height: 286, label: `Round tank with an inside diameter of ${m(D)} m and a wall ${t} mm thick, with water ${m(H)} m deep and wires ${w} mm in diameter wound around it.`,
    body: rect('fig-water', l, y - 150, r - l, 150) + rect('fig-wall', l - T, top, T, y - top) + rect('fig-wall', r, top, T, y - top) + ground(24, 376, y) + [...Array(14)].map((_, i) => { const yy = y - 6 - i * 6 - i * i * 0.55; return yy > top + 4 ? circle('fig-ink-fill', l - T - 3, yy, 2.4) + circle('fig-ink-fill', r + T + 3, yy, 2.4) : ''; }).join('') + verticalDimension({ x: 190, ys: [y - 150, y], labels: [`water ${m(H)} m`] }) + dimensionLine({ y: 246, xs: [l, r], above: [''], below: '' }) + dimText(200, 272, `${m(D)} m`, 'middle') + rect('fig-wall', 440, 70, 40, 150) + [...Array(8)].map((_, i) => circle('fig-ink-fill', 486, 82 + i * 18, 5)).join('') + dimText(460, 54, `wall ${t} mm`, 'middle') + dimText(460, 246, `wire ${w} mm`, 'middle') });
}

export function figWarmTop({ L, h, q }) {
  const [x, y] = [60, 110]; const c = 230; const e = 400;
  return svgFigure({ height: 226, label: `Girder ${m(h)} m deep over two spans of ${m(L)} m, whose top is ${q} degrees warmer than its bottom.`,
    body: rect('fig-member', x, y, e - x, 24) + pin(x, y + 24) + roller(c, y + 24) + roller(e, y + 24) + circle('fig-ink-fill', 150, 46, 13) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const [p, d] = [Math.cos((i * Math.PI) / 4), Math.sin((i * Math.PI) / 4)]; return line('fig-ink', n(150 + 19 * p), n(46 + 19 * d), n(150 + 28 * p), n(46 + 28 * d)); }).join('') + dimText(190, 52, `sun, top ${q}°C warmer`) + dimensionLine({ y: 184, xs: [x, c, e], above: ['', ''], below: '' }) + dimText(145, 210, `${m(L)} m`, 'middle') + dimText(315, 210, `${m(L)} m`, 'middle') + line('fig-ink', 470, 70, 470, 160) + poly('fig-shear', [[470, 70], [510, 70], [470, 160]]) + dimText(490, 56, `${q}°C`, 'middle') + dimText(490, 184, 'warmer', 'middle') + verticalDimension({ x: 444, ys: [70, 160], labels: [''] }) + dimText(436, 60, `${m(h)} m`, 'middle') });
}
