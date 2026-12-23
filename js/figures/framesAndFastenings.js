// Exam figures: cable with two loads, propped beam with an overhang, bolt in a sleeve, impact on a beam, block on a rope,
// one-way slab, prestressed beam, block shear, trapezoidal footing and roof purlin. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const lines = (x, y, texts, step = 34) => texts.map((t, i) => inkText(x, y + i * step, t)).join('');
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const pin = (x, y) => poly('fig-wall', [[x, y], [x - 12, y + 20], [x + 12, y + 20]]) + line('fig-ink', x - 20, y + 20, x + 20, y + 20);
const udl = (x1, x2, y, count = 8) => Array.from({ length: count + 1 }, (_, i) => loadArrow(x1 + ((x2 - x1) * i) / count, y - 34, x1 + ((x2 - x1) * i) / count, y)).join('') + `<g class="fig-load">${`<line x1="${n(x1)}" y1="${n(y - 34)}" x2="${n(x2)}" y2="${n(y - 34)}"/>`}</g>`;
const wallAt = (x, y1, y2) => rect('fig-soil', x - 16, y1, 16, y2 - y1) + line('fig-line-ink', x, y1, x, y2);

export function figCableLoads({ a, b, c, P1, P2, y1 }) {
  const L = a + b + c; const k = 440 / L; const xb = 80 + a * k; const xc = 80 + (a + b) * k; const top = 50; const lower = (P2 * (a + b) * c + P1 * a * c) > (P1 * (b + c) * a + P2 * a * c); const yb = lower ? 146 : 158; const yc = lower ? 158 : 146;
  return svgFigure({ height: 290, label: `Cable from A to D with ${P1} kN at B and ${P2} kN at C. B hangs ${m(y1)} m below the supports.`,
    body: line('fig-guide', 80, top, 520, top) + path('fig-line-ink', `M80,${top} L${n(xb)},${yb} L${n(xc)},${yc} L520,${top}`) + wallAt(80, 26, 78) + rect('fig-soil', 520, 26, 16, 52) + line('fig-line-ink', 520, 26, 520, 78) + dot(xb, yb) + dot(xc, yc)
      + loadArrow(xb, yb + 4, xb, 204, `${P1} kN`, xb + 12, 200) + loadArrow(xc, yc + 4, xc, 212, `${P2} kN`, xc + 12, 208) + inkText(54, 56, 'A', 'end') + inkText(546, 56, 'D') + inkText(xb + 10, yb - 12, 'B') + inkText(xc - 6, yc - 14, 'C', 'end')
      + verticalDimension({ x: n(xb) * 1, ys: [top, yb - 6], labels: [`${m(y1)} m`] }) + dimensionLine({ y: 238, xs: [80, xb, xc, 520], above: [`${a} m`, `${b} m`, `${c} m`] }) + dimText(300, 278, 'sags not to scale', 'middle') });
}

export function figPropOverhang({ L, c, w, P }) {
  const k = 440 / (L + c); const xb = 70 + L * k; const xc = xb + c * k; const y = 110;
  return svgFigure({ height: 226, label: `Beam fixed at A, on a roller at B ${m(L)} m away, with an overhang of ${m(c)} m. ${w} kN/m on AB and ${P} kN at the free end.`,
    body: wallAt(70, 70, 150) + rect('fig-wall', 70, y - 6, n(xc - 70), 12) + udl(76, xb, y - 7) + dimText(76, y - 54, `${w} kN/m`) + ring('fig-wall', xb, y + 15, 9) + line('fig-ink', xb - 20, y + 25, xb + 20, y + 25) + loadArrow(xc, y - 60, xc, y - 7, `${P} kN`, xc + 10, y - 44)
      + inkText(84, y + 34, 'A') + inkText(xb - 28, y + 34, 'B', 'end') + inkText(xc + 8, y + 30, 'C') + dimensionLine({ y: 176, xs: [70, xb, xc], above: [`${m(L)} m`, `${m(c)} m`] }) });
}

export function figBoltSleeve({ db, As, L, p, q }) {
  const y = 100; const hb = db * 1.6;
  return svgFigure({ height: 226, label: `Steel bolt ${db} mm in diameter through a bronze sleeve ${L} mm long, with a head and a nut.`,
    body: rect('fig-soil', 100, y - hb / 2 - 22, 260, 18) + rect('fig-soil', 100, y + hb / 2 + 4, 260, 18) + line('fig-ink', 100, n(y - hb / 2 - 22), 360, n(y - hb / 2 - 22)) + line('fig-ink', 100, n(y + hb / 2 + 22), 360, n(y + hb / 2 + 22)) + rect('fig-wall', 74, n(y - hb / 2), 340, n(hb)) + rect('fig-wall', 72, y - 46, 28, 92, 4) + rect('fig-wall', 360, y - 46, 30, 92, 4) + line('fig-ink', 360, y - 14, 390, y - 14) + line('fig-ink', 360, y + 14, 390, y + 14)
      + dimText(375, 40, 'nut', 'middle') + dimText(86, 40, 'head', 'middle') + dimText(230, 40, `sleeve ${As} mm²`, 'middle') + dimensionLine({ y: 172, xs: [100, 360], above: [], below: `${L} mm` }) + lines(450, 80, [`bolt ${db} mm`, `pitch ${m(p)} mm`, `turned ${q}`]) });
}

export function figImpactBeam({ m: mass, h, L, I, d }) {
  const y = 150;
  return svgFigure({ height: 250, label: `Block of ${mass} kg above the middle of a simple steel beam with a span of ${m(L)} m.`,
    body: rect('fig-wall', 60, y, 360, 22) + line('fig-ink', 60, y + 4, 420, y + 4) + line('fig-ink', 60, y + 18, 420, y + 18) + pin(66, y + 22) + ring('fig-wall', 414, y + 32, 10) + line('fig-ink', 394, y + 42, 434, y + 42) + rect('fig-wall', 212, 38, 56, 48) + inkText(240, 26, `${mass} kg`, 'middle') + loadArrow(240, 92, 240, 142) + verticalDimension({ x: 290, ys: [86, y], labels: [`${h} mm`] })
      + dimensionLine({ y: 218, xs: [66, 414], above: [], below: `${m(L)} m` }) + lines(476, 120, [`${d} mm deep`, `I = ${I} × 10⁶`, 'mm⁴']) });
}

export function figHaulBlock({ m1, m2, th, mu, h }) {
  const t = (th * Math.PI) / 180; const ux = Math.cos(t); const uy = -Math.sin(t); const len = Math.min(330, 190 / Math.sin(t)); const x0 = 40; const y0 = 250; const xt = x0 + len * ux; const yt = y0 + len * uy;
  const at = (s, q) => [x0 + s * ux + q * uy, y0 + s * uy - q * ux]; const A = len * 0.38; const pc = at(len + 12, 18); const R = 14; const px = pc[0] + R; const top = at(A + 56, 32); const tan = [pc[0] + uy * R, pc[1] - ux * R]; const yb = 176;
  return svgFigure({ height: 290, label: `Block A of ${m1} kg on an incline of ${th} degrees, tied over a pulley at the top to block B of ${m2} kg hanging ${m(h)} m above the floor.`,
    body: poly('fig-soil', [[x0, y0], [xt, yt], [xt, y0]]) + line('fig-line-ink', x0, y0, n(xt), n(yt)) + line('fig-ink', n(xt), n(yt), n(xt), y0) + line('fig-ink', 20, y0, 560, y0) + poly('fig-wall', [at(A, 0), at(A + 56, 0), at(A + 56, 44), at(A, 44)]) + line('fig-ink', n(top[0]), n(top[1]), n(tan[0]), n(tan[1])) + line('fig-ink', n(xt), n(yt), n(pc[0]), n(pc[1])) + ring('fig-wall', pc[0], pc[1], R) + dot(pc[0], pc[1], 3)
      + line('fig-ink', n(px), n(pc[1]), n(px), yb) + rect('fig-wall', n(px - 3), yb, 44, 36) + verticalDimension({ x: n(px + 58) * 1, ys: [yb + 36, y0], labels: [`${m(h)} m`] }) + inkText(n(px + 50), yb + 14, `B, ${m2} kg`) + inkText(n(at(A + 14, 74)[0]), n(at(A + 14, 74)[1]), `A, ${m1} kg`, 'end') + inkText(x0 + 4, y0 + 30, `slope ${th}°, friction ${mu}`) });
}

export function figOneWaySlab({ L, h, s, q, db, fc }) {
  const y = 104; const t = 26;
  return svgFigure({ height: 226, label: `Simply supported slab ${h} mm thick on a span of ${m(L)} m with bars near the bottom.`,
    body: rect('fig-wall', 60, y, 380, t) + udl(66, 434, y - 2, 12) + line('fig-line-ink', 68, y + t - 7, 432, y + t - 7) + rect('fig-soil', 60, y + t, 20, 34) + rect('fig-soil', 420, y + t, 20, 34) + dimensionLine({ y: 186, xs: [70, 430], above: [], below: `${m(L)} m` })
      + dimText(66, 46, `dead ${m(s)} kPa + own weight, live ${m(q)} kPa`) + lines(470, 92, [`${h} mm thick`, `${db} mm bars`, `concrete ${fc} MPa`]) });
}

export function figCrackBeam({ b, h, Pe, e, L }) {
  const k = 130 / h; const w = b * k; const top = 44; const H = h * k; const ye = top + H / 2 + e * k; const x = 470;
  return svgFigure({ height: 252, label: `Beam ${b} by ${h} mm on a span of ${m(L)} m with a draped tendon ${e} mm below the center at midspan, pulling with ${Pe} kN.`,
    body: rect('fig-wall', 90, 84, 260, 46) + path('fig-line-ink', 'M90,107 Q220,137 350,107') + line('fig-guide', 90, 107, 350, 107) + loadArrow(40, 107, 86, 107) + loadArrow(400, 107, 354, 107) + pin(98, 130) + ring('fig-wall', 342, 140, 10) + line('fig-ink', 322, 150, 362, 150) + inkText(220, 66, `${Pe} kN`, 'middle') + dimensionLine({ y: 186, xs: [98, 342], above: [], below: `${L} m` })
      + rect('fig-wall', n(x - w / 2), top, n(w), n(H)) + line('fig-guide', n(x - w / 2 - 8), n(top + H / 2), n(x + w / 2 + 8), n(top + H / 2)) + dot(x, ye, 5) + dimText(x, n(top + H + 28), `${b} mm`, 'middle') + dimText(x, 28, `${h} mm deep`, 'middle') + verticalDimension({ x: n(x + w / 2 + 16) * 1, ys: [top + H / 2, ye], labels: [`${e}`] }) });
}

export function figBlockShear({ t, n: count, s, e, g, dh }) {
  const k = Math.min(300 / ((count - 1) * s + e + 40), 1.3); const right = 400; const edge = 60; const yl = edge + Math.max(46, g * k); const xs = Array.from({ length: count }, (_, i) => right - e * k - i * s * k); const last = xs[count - 1];
  return svgFigure({ height: 252, label: `Gusset plate ${t} mm thick with ${count} bolts ${s} mm apart, ${e} mm from the end and ${g} mm from the side edge.`,
    body: rect('fig-wall', 40, edge, right - 40, 130) + poly('fig-soil', [[last, edge], [right, edge], [right, yl], [last, yl]]) + path('fig-guide', `M${n(last)},${edge} V${n(yl)} H${right}`) + xs.map((x) => ring('fig-hole', x, yl, 8) + ring('fig-hole-open', x, yl, 8)).join('') + loadArrow(right + 8, yl, right + 62, yl, 'pull', right + 10, yl + 30)
      + dimensionLine({ y: 218, xs: [...xs].reverse().concat(right), above: [...Array(count - 1).fill(`${s}`), `${e}`] }) + verticalDimension({ x: n(last - 26) * 1, ys: [edge, yl], labels: [`${g}`], side: 'left' }) + dimText(right, 40, `side edge, plate ${t} mm`, 'end') + lines(486, 72, [`off ${dh} mm`, 'a hole']) });
}

export function figTrapezFooting({ P1, P2, x1, x2, L, q }) {
  const k = 400 / L; const a = 70; const z = 470; const y = 116; const c1 = a + Math.max(16, x1 * k); const c2 = z - Math.max(16, x2 * k);
  return svgFigure({ height: 262, label: `Plan of a trapezoidal footing ${m(L)} m long with column 1 near the left end and column 2 near the right end.`,
    body: poly('fig-wall', [[a, 36], [z, 72], [z, 160], [a, 196]]) + line('fig-guide', a - 14, y, z + 14, y) + rect('fig-ink-fill', c1 - 10, y - 10, 20, 20) + rect('fig-ink-fill', c2 - 10, y - 10, 20, 20) + inkText(c1 + 20, y - 18, `1: ${P1} kN`) + inkText(c2 - 18, y - 18, `2: ${P2} kN`, 'end')
      + dimensionLine({ y: 220, xs: [a, z], above: [], below: `${m(L)} m` }) + dimText(c1 + 20, y + 30, `${m(x1)} m from the end`) + dimText(z + 22, y - 24, `${m(x2)} m`) + dimText(z + 22, y + 4, 'from end') + dimText(270, 24, `net pressure ${q} kPa`, 'middle') });
}

export function figRoofPurlin({ w, th, L, Sx, Sy }) {
  const t = (th * Math.PI) / 180; const at = (s, q) => [70 + s * Math.cos(t) - q * Math.sin(t), 218 - s * Math.sin(t) - q * Math.cos(t)];
  const purlin = (s) => path('fig-line-ink', `M${[at(s + 16, 3), at(s, 3), at(s, 45), at(s + 16, 45)].map((p) => p.map(n).join(',')).join(' L')}`); const c = at(130, 60);
  return svgFigure({ height: 262, label: `Purlins on a roof with a slope of ${th} degrees, each with a vertical load of ${m(w)} kN/m and trusses ${m(L)} m apart.`,
    body: line('fig-line-ink', ...at(0, 0).map(n), ...at(290, 0).map(n)) + line('fig-thin', 70, 218, 340, 218) + [30, 130, 230].map(purlin).join('') + loadArrow(n(c[0]) * 1, n(c[1] - 44) * 1, n(c[0]) * 1, n(c[1] - 2) * 1, `${m(w)} kN/m`, n(c[0] - 10) * 1, n(c[1] - 28) * 1, 'end') + inkText(150, 246, `slope ${th}°`)
      + lines(410, 90, [`trusses ${m(L)} m apart`, `Sx = ${Sx} × 10³ mm³`, `Sy = ${Sy} × 10³ mm³`]) });
}
