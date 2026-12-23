// Exam figures: Warren truss, hollow shaft, wood-stave pipe, cantilever with a load before its end, T-beam of a floor,
// beam with stirrups, double tee, welded angle, square footing and L-shaped area. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const lines = (x, y, texts, step = 34) => texts.map((t, i) => inkText(x, y + i * step, t)).join('');
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;

export function figWarrenTruss({ s, h, P1, P2 }) {
  const k = 150 / s; const x0 = 70; const bot = 210; const top = bot - h * k; const X = (i) => x0 + i * 150; const lo = [0, 1, 2, 3].map((i) => [X(i), bot]); const up = [0.5, 1.5, 2.5].map((i) => [X(i), top]);
  const bar = (p, q) => line('fig-ink', n(p[0]), n(p[1]), n(q[0]), n(q[1]));
  return svgFigure({ height: 330, label: `Warren truss of three ${m(s)} m panels, ${m(h)} m high, with ${P1} kN at B and ${P2} kN at C.`,
    body: bar(lo[0], lo[3]) + bar(up[0], up[2]) + [0, 1, 2].map((i) => bar(lo[i], up[i]) + bar(up[i], lo[i + 1])).join('') + [...lo, ...up].map((p) => dot(...p)).join('')
      + poly('fig-wall', [[x0, bot + 5], [x0 - 14, bot + 28], [x0 + 14, bot + 28]]) + `<circle class="fig-wall" cx="${X(3)}" cy="${bot + 16}" r="11"/>`
      + inkText(x0 - 24, bot + 6, 'A', 'end') + inkText(X(1) - 12, bot + 26, 'B', 'end') + inkText(X(2) - 12, bot + 26, 'C', 'end') + inkText(X(3) + 20, bot + 6, 'D') + ['E', 'F', 'G'].map((t, i) => inkText(n(up[i][0]), n(top - 14), t, 'middle')).join('')
      + loadArrow(X(1), bot + 8, X(1), bot + 58, `${P1} kN`, X(1) + 12, bot + 50) + loadArrow(X(2), bot + 8, X(2), bot + 58, `${P2} kN`, X(2) + 12, bot + 50)
      + dimensionLine({ y: bot + 82, xs: [0, 1, 2, 3].map(X), above: [], below: '' }) + [0.5, 1.5, 2.5].map((i) => dimText(X(i), bot + 108, `${m(s)} m`, 'middle')).join('')
      + verticalDimension({ x: 560, ys: [top, bot], labels: [`${m(h)} m`] }) });
}

export function figHollowShaft({ D, d, T }) {
  const R = 74; const r = (R * d) / D; const cx = 130; const cy = 120; const x1 = 300; const x2 = 520;
  return svgFigure({ height: 270, label: `Hollow round shaft, ${D} mm outside and ${d} mm inside, with a torque of ${T} kN·m.`,
    body: circle('fig-wall', cx, cy, R) + circle('fig-hole', cx, cy, r) + line('fig-guide', cx, cy - R - 16, cx, cy + R + 10) + line('fig-guide', cx - R - 14, cy, cx + R + 14, cy)
      + dimensionLine({ y: cy + R + 30, xs: [cx - R, cx + R], above: [], below: `${D} mm` }) + inkText(x1, 236, `outside ${D} mm, inside ${d} mm`)
      + rect('fig-wall', x1, cy - R * 0.7, x2 - x1, R * 1.4) + line('fig-guide', x1, n(cy - r * 0.7), x2, n(cy - r * 0.7)) + line('fig-guide', x1, n(cy + r * 0.7), x2, n(cy + r * 0.7))
      + path('fig-ink', `M${x2 + 16},${cy - 44} A18,44 0 0 1 ${x2 + 16},${cy + 40}`) + poly('fig-ink-fill', [[x2 + 8, cy + 46], [x2 + 24, cy + 40], [x2 + 15, cy + 30]]) + inkText((x1 + x2) / 2, 34, `T = ${T} kN·m`, 'middle') });
}

export function figStavePipe({ D, h, db, fs, s }) {
  const R = 70; const cx = 120; const cy = 124; const staves = []; for (let i = 0; i < 16; i++) { const t = (i * Math.PI) / 8; staves.push(line('fig-thin', n(cx + (R - 12) * Math.cos(t)), n(cy + (R - 12) * Math.sin(t)), n(cx + R * Math.cos(t)), n(cy + R * Math.sin(t)))); }
  return svgFigure({ height: 270, label: `Wood-stave pipe ${D} mm in inside diameter with steel hoops ${db} mm in diameter. The head is ${h} m.`,
    body: circle('fig-line-ink', cx, cy, R + 4) + circle('fig-wall', cx, cy, R) + circle('fig-water', cx, cy, R - 12) + staves.join('') + dimensionLine({ y: cy + R + 30, xs: [cx - R + 12, cx + R - 12], above: [], below: `${D} mm` })
      + rect('fig-wall', 240, cy - R, 180, 2 * R) + [-46, -23, 0, 23, 46].map((q) => line('fig-guide', 240, cy + q, 420, cy + q)).join('') + [265, 308, 351, 394].map((x) => rect('fig-ink-fill', x - 2.5, cy - R - 4, 5, 2 * R + 8)).join('')
      + dimText(330, cy + R + 36, 'hoops', 'middle')
      + lines(452, 66, [`head ${h} m`, `hoops ${db} mm`, `stress ${fs} MPa`, 'other stretch:', `${s} mm apart`]) });
}

export function figCantileverPoint({ L, a, P, I }) {
  const x0 = 80; const k = 380 / L; const y = 110; const xa = x0 + a * k; const xe = x0 + L * k;
  return svgFigure({ height: 240, label: `Cantilever ${m(L)} m long with ${P} kN at ${m(a)} m from the wall.`,
    body: rect('fig-wall', x0 - 30, 50, 30, 100) + rect('fig-wall', x0, y - 10, n(L * k), 20) + loadArrow(n(xa), 40, n(xa), y - 12, `${P} kN`, n(xa + 12), 56)
      + line('fig-guide', n(xa), y + 14, n(xa), 196) + dimensionLine({ y: 160, xs: [x0, xa], above: [], below: `${m(a)} m` }) + dimensionLine({ y: 202, xs: [x0, xe], above: [], below: `${m(L)} m` })
      + inkText(500, 82, `I = ${I} ×`) + inkText(500, 112, '10⁶ mm⁴') });
}

export function figFloorTee({ hf, bw, sw, ln, d, n: nb, db, fc }) {
  const k = 250 / (1000 * sw + bw); const w = bw * k; const top = 60; const t = Math.max(18, hf * k * 1.6); const D = (d + 65) * k * 1.6; const xs = [100, 350];
  const y = top + D - 14; const gap = nb > 1 ? (w - 16) / (nb - 1) : 0;
  return svgFigure({ height: Math.max(250, n(top + D + 60)), label: `Floor with a ${hf} mm slab on webs ${bw} mm wide and ${m(sw)} m apart in the clear. The beam has ${nb} bars of ${db} mm at ${d} mm.`,
    body: poly('fig-wall', [[24, top], [426, top], [426, top + t], [xs[1] + w / 2, top + t], [xs[1] + w / 2, top + D], [xs[1] - w / 2, top + D], [xs[1] - w / 2, top + t], [xs[0] + w / 2, top + t], [xs[0] + w / 2, top + D], [xs[0] - w / 2, top + D], [xs[0] - w / 2, top + t], [24, top + t]])
      + xs.map((x) => Array.from({ length: nb }, (_, i) => dot(x - w / 2 + 8 + i * gap, y, Math.min(3.2, gap * 0.38))).join('')).join('')
      + dimensionLine({ y: n(top + D + 20) * 1, xs: [xs[0] + w / 2, xs[1] - w / 2], above: [], below: `${m(sw)} m clear` })
      + inkText(225, 40, `slab ${hf} mm`, 'middle')
      + lines(452, 62, [`web ${bw} mm`, `d = ${d} mm`, `${nb} bars, ${db} mm`, `clear span ${m(ln)} m`, `f′<tspan dy="5" font-size="75%">c</tspan><tspan dy="-5"> = ${fc} MPa</tspan>`]) });
}

export function figStirrupSpan({ b, d, s, Ln, fc }) {
  const x1 = 70; const x2 = 470; const top = 84; const H = 84; const k = (x2 - x1) / (1000 * Ln); const st = []; const step = Math.max(9, s * k); for (let x = x1 + step / 2; x < x2; x += step) st.push(line('fig-thin', n(x), top + 7, n(x), top + H - 7));
  return svgFigure({ height: 270, label: `Simple beam with a clear span of ${m(Ln)} m, ${b} mm wide, with stirrups ${s} mm apart under a uniform load.`,
    body: rect('fig-wall', x1 - 34, top, x2 - x1 + 68, H) + st.join('') + line('fig-ink', x1 - 26, top + H - 8, x2 + 26, top + H - 8) + rect('fig-soil', x1 - 34, top + H, 34, 40) + rect('fig-soil', x2, top + H, 34, 40)
      + Array.from({ length: 9 }, (_, i) => loadArrow(x1 - 20 + i * 55, 44, x1 - 20 + i * 55, top - 3)).join('') + line('fig-ink', x1 - 20, 44, x1 + 420, 44)
      + dimensionLine({ y: 226, xs: [x1, x2], above: [], below: `${m(Ln)} m clear` })
      + lines(514, 70, [`b = ${b} mm`, `d = ${d} mm`, `s = ${s} mm`, `f′<tspan dy="5" font-size="75%">c</tspan><tspan dy="-5"> = ${fc} MPa</tspan>`]) });
}

export function figDoubleTee({ yb, e, L, w, Pi }) {
  const k = 0.25; const top = 50; const bot = top + 600 * k; const x0 = 40; const W = 300; const t = 16; const stem = (x) => poly('fig-wall', [[x - 17, top + t], [x + 17, top + t], [x + 11, bot], [x - 11, bot]]); const c = bot - yb * k; const q = c + e * k;
  return svgFigure({ height: 270, label: `Double-tee floor unit 600 mm deep. The centroid is ${yb} mm above the bottom and the tendons are ${e} mm below the centroid.`,
    body: rect('fig-wall', x0, top, W, t) + stem(x0 + 75) + stem(x0 + 225) + line('fig-guide', x0 - 10, n(c), x0 + W + 100, n(c)) + dot(x0 + 75, q, 4.5) + dot(x0 + 225, q, 4.5) + line('fig-guide', x0 + 235, n(q), x0 + W + 50, n(q))
      + verticalDimension({ x: x0 + W + 34, ys: [c, q], labels: [`${e} mm`] }) + verticalDimension({ x: x0 + W + 130, ys: [c, bot], labels: [`${yb} mm`] }) + line('fig-guide', x0 + 240, bot, x0 + W + 140, bot)
      + inkText(x0, 246, `span ${L} m, ${Pi} kN at transfer, added load ${w} kN/m`) });
}

export function figAngleWelds({ b, y, T, w }) {
  const k = 110 / b; const x1 = 200; const x2 = 420; const top = 74; const H = 110; const cy = top + y * k;
  const weld = (yy, dir) => Array.from({ length: 22 }, (_, i) => line('fig-thin', x1 + i * 10, yy, x1 + 4 + i * 10, yy + 8 * dir)).join('');
  return svgFigure({ height: 260, label: `Angle with a ${b} mm leg welded along its heel and toe to a gusset plate, with a tension of ${T} kN along its centroid, ${y} mm from the heel.`,
    body: rect('fig-soil', 60, 36, 380, 186) + rect('fig-wall', x1, top, 330, H) + rect('fig-wall', x1, top, 330, 10) + weld(top, -1) + weld(top + H, 1) + line('fig-guide', 120, n(cy), 536, n(cy)) + loadArrow(536, n(cy), 590, n(cy)) + inkText(606, n(cy - 16), `${T} kN`, 'end')
      + inkText(210, 56, 'heel') + inkText(210, 214, 'toe') + inkText(76, 60, 'gusset')
      + verticalDimension({ x: 170, ys: [top, top + H], labels: [`${b} mm`], side: 'left' }) + dimText(446, n(cy + 26), `${y} mm from the heel`).replace('x="446"', 'x="300"') + dimText(300, 246, `welds with ${w} mm legs`, 'middle') });
}

export function figSquareFooting({ PD, PL, qa, H, t, c, B }) {
  const k = 260 / Math.max(B, 1.6); const w = B * k; const x = 210; const cw = Math.max(26, c * k); const gl = 92; const kv = 70; const base = gl + H * kv; const ft = base - t * kv;
  return svgFigure({ height: n(base + 64) * 1, label: `Square footing ${m(t)} m thick with its base ${m(H)} m below the ground, under a ${m(c)} m column with ${PD} kN of dead load and ${PL} kN of live load.`,
    body: ground(40, n(x - cw / 2 - 2) * 1, gl) + ground(n(x + cw / 2 + 2) * 1, 380, gl) + rect('fig-wall', n(x - cw / 2), 66, n(cw), n(ft - 66)) + rect('fig-wall', n(x - w / 2), n(ft), n(w), n(t * kv)) + loadArrow(x, 14, x, 62)
      + dimensionLine({ y: n(base + 22) * 1, xs: [x - w / 2, x + w / 2], above: [], below: 'B' }) + verticalDimension({ x: 396, ys: [gl, n(base) * 1], labels: [`${m(H)} m`] })
      + lines(484, 56, [`dead ${PD} kN`, `live ${PL} kN`, `${qa} kPa allowed`, `${m(t)} m thick`, `column ${m(c)} m`]) });
}

export function figAngleArea({ a, b, t }) {
  const k = 190 / a; const x = 190; const top = 34; const bot = top + 190; const w = b * k; const q = t * k;
  return svgFigure({ height: 280, label: `L-shaped plate ${a} mm high and ${b} mm wide with legs ${t} mm wide.`,
    body: poly('fig-wall', [[x, top], [x + q, top], [x + q, bot - q], [x + w, bot - q], [x + w, bot], [x, bot]]) + verticalDimension({ x: x - 26, ys: [top, bot], labels: [`${a} mm`], side: 'left' })
      + dimensionLine({ y: bot + 24, xs: [x, x + w], above: [], below: `${b} mm` }) + verticalDimension({ x: n(x + w + 26) * 1, ys: [n(bot - q) * 1, bot], labels: [`${t} mm`] }) + inkText(n(x + q + 40), top + 40, `both legs ${t} mm wide`) });
}
