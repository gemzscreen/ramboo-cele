// Exam figures: slender column, parabolic tendon, floor plan of a column, settled beam, tripod, base
// plate, timber beam with steel plates and a bar in tension. Givens only.
import { metres as m, sub, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map((c) => c.toFixed(1)).join(',')).join(' ')}"/>`;
const roller = (x, y) => `<circle class="fig-member" cx="${x}" cy="${y + 11}" r="11"/>` + ground(x - 20, x + 20, y + 22);
const uniform = (x1, x2, y, n = 13) => Array.from({ length: n }, (_, i) => x1 + (i * (x2 - x1)) / (n - 1)).map((x) => loadArrow(x, y - 36, x, y - 2)).join('') + `<g class="fig-load">${line('', x1, y - 36, x2, y - 36).replace(' class=""', '')}</g>`;

export function figSlenderColumn({ h, lu, M1, M2, Pu }) {
  const x = 210; const top = 96; const bot = 270; const w = 34;
  const turn = (y, text, up) => `<path class="fig-ink" fill="none" d="M${x - 44},${y} A44,30 0 0 ${up ? 1 : 0} ${x + 44},${y}"/>` + poly('fig-ink-fill', [[x + 44, y + (up ? 6 : -6)], [x + 37, y - (up ? 8 : -8)], [x + 51, y - (up ? 8 : -8)]]) + inkText(x + 62, y + (up ? -8 : 20), text);
  return svgFigure({ height: 366, label: `Square column ${h} mm on a side and ${m(lu)} m long with ${Pu} kN and end moments of ${M1} and ${M2} kN·m that bend it in single curvature.`,
    body: loadArrow(x, 8, x, 58, `${Pu} kN`, x + 14, 26) + loadArrow(x, 356, x, 308) + rect('fig-member', x - w / 2, top, w, bot - top) + turn(top, `${M2} kN·m`, true) + turn(bot, `${M1} kN·m`, false)
      + `<path class="fig-guide" fill="none" d="M${x},${top} Q${x - 70},${(top + bot) / 2} ${x},${bot}"/>` + verticalDimension({ x: x - 86, ys: [top, bot], labels: [`${m(lu)} m`], side: 'left' }) + rect('fig-member', 400, 130, 100, 100) + dimensionLine({ y: 252, xs: [400, 500], above: [], below: `${h} mm` }) + verticalDimension({ x: 522, ys: [130, 230], labels: [`${h} mm`] }) });
}

export function figParabolicTendon({ b, h, L, P, e, w }) {
  const x1 = 90; const x2 = 550; const mid = 320; const k = 0.13; const H = h * k; const y = 92; const cy = y + H / 2; const sag = e * k;
  const sx = 300; const sy = y + H + 96;
  return svgFigure({ height: sy + 74, label: `Simply supported beam ${b} by ${h} mm on a span of ${L} m with ${w} kN/m. The tendon with ${P} kN is at the centroid at the ends and ${e} mm below it at midspan.`,
    body: uniform(x1, x2, y) + inkText(mid, 34, `${w} kN/m`, 'middle') + rect('fig-member', x1 - 8, y, x2 - x1 + 16, H) + line('fig-guide', x1 - 8, cy, x2 + 8, cy) + `<path class="fig-ink" fill="none" d="M${x1 - 8},${cy} Q${mid},${(cy + 2 * sag).toFixed(1)} ${x2 + 8},${cy}"/>` + poly('fig-member', [[x1, y + H], [x1 - 13, y + H + 22], [x1 + 13, y + H + 22]]) + ground(x1 - 20, x1 + 20, y + H + 22) + roller(x2, y + H)
      + inkText(x1 - 16, cy + 6, `${P}`, 'end') + dimText(x1 - 16, cy + 26, 'kN', 'end') + dimensionLine({ y: y + H + 50, xs: [x1, x2], above: [`${L} m`] })
      + inkText(sx - 200, sy + 34, `Section ${b} × ${h} mm`) + inkText(sx + 40, sy + 34, `Sag at midspan ${e} mm`) });
}

export function figFloorColumn({ s1, s2, n, D, Lo }) {
  const k = 15; const w = s1 * k; const t = s2 * k; const x = 60; const y = 24; const X = [0, 1, 2].map((i) => x + i * w); const Y = [0, 1, 2].map((i) => y + i * t);
  return svgFigure({ height: y + 2 * t + 62, label: `Floor plan with an interior column on bays of ${m(s1)} by ${m(s2)} m. The column carries ${n} floors with a dead load of ${D} kPa and a live load of ${Lo} kPa.`,
    body: rect('fig-soil', X[1] - w / 2, Y[1] - t / 2, w, t) + X.map((a) => line('fig-guide', a, Y[0], a, Y[2])).join('') + Y.map((c) => line('fig-guide', X[0], c, X[2], c)).join('') + X.flatMap((a) => Y.map((c) => rect('fig-ink-fill', a - 6, c - 6, 12, 12))).join('')
      + dimensionLine({ y: Y[2] + 24, xs: X, above: [], below: `${m(s1)} m each` }) + verticalDimension({ x: X[2] + 24, ys: [Y[0], Y[1], Y[2]], labels: [`${m(s2)} m`, `${m(s2)} m`] }) + inkText(440, y + 40, `${n} floors, each with`) + inkText(440, y + 74, `D = ${D} kPa`) + inkText(440, y + 108, `${sub('L', 'o')}= ${Lo} kPa`) });
}

export function figSettledBeam({ L, w, I, drop }) {
  const x1 = 80; const x2 = 560; const mid = 320; const y = 96; const dy = 20;
  const letter = (x, yy, t) => `<text class="fig-letter" x="${x}" y="${yy}" text-anchor="middle">${t}</text>`;
  return svgFigure({ height: 262, label: `Beam ABC on three supports with two spans of ${m(L)} m and ${w} kN/m. The middle support B is ${drop} mm lower than A and C.`,
    body: uniform(x1, x2, y) + inkText(mid, 34, `${w} kN/m`, 'middle') + rect('fig-member', x1 - 8, y, x2 - x1 + 16, 14) + `<path class="fig-guide" fill="none" d="M${x1},${y + 14} Q${(x1 + mid) / 2},${y + 14 + dy * 1.5} ${mid},${y + 14 + dy} Q${(x2 + mid) / 2},${y + 14 + dy * 1.5} ${x2},${y + 14}"/>` + poly('fig-member', [[x1, y + 14], [x1 - 13, y + 36], [x1 + 13, y + 36]]) + ground(x1 - 20, x1 + 20, y + 36) + roller(mid, y + 14 + dy) + roller(x2, y + 14)
      + letter(x1 - 30, y + 34, 'A') + letter(mid - 34, y + 54, 'B') + letter(x2 + 32, y + 34, 'C') + dimText(mid + 34, y + 56, `settles ${drop} mm`) + dimensionLine({ y: 204, xs: [x1, mid, x2], above: [`${m(L)} m`, `${m(L)} m`], below: `I = ${I}×10⁶ mm⁴` }) });
}

export function figTripod({ W, h, a }) {
  const k = 38; const x = 200; const yt = 26; const yb = yt + h * k; const f1 = x - a * k; const f2 = x + a * k * 0.5;
  const px = 490; const py = 128; const R = 74; const feet = [-90, 30, 150].map((d) => [px + R * Math.cos((d * Math.PI) / 180), py + R * Math.sin((d * Math.PI) / 180)]);
  return svgFigure({ height: Math.max(yb + 66, 270), label: `Tripod ${m(h)} m high with a load of ${W} kN at the pin. Each foot is ${m(a)} m from the center, and cords join the feet.`,
    body: line('fig-bar', x, yt, f1, yb) + line('fig-bar', x, yt, f2, yb) + line('fig-guide', x, yt, x, yb) + loadArrow(x, yt + 6, x, yt + 74, `${W} kN`, x + 34, yt + 24) + line('fig-ink', f1, yb - 4, f2, yb - 4) + ground(f1 - 20, f2 + 40, yb) + `<circle class="fig-hole" cx="${x}" cy="${yt}" r="6"/>` + dimensionLine({ y: yb + 26, xs: [f1, x], above: [], below: `${m(a)} m` }) + verticalDimension({ x: Math.min(f1 - 24, 104), ys: [yt, yb], labels: [`${m(h)} m`], side: 'left' }) + dimText(x + 24, yb + 50, 'side view')
      + `<circle class="fig-guide" fill="none" cx="${px}" cy="${py}" r="${R}"/>` + feet.map(([p, q], i) => { const [s, t] = feet[(i + 1) % 3]; return line('fig-ink', p.toFixed(1), q.toFixed(1), s.toFixed(1), t.toFixed(1)) + line('fig-bar', px, py, p.toFixed(1), q.toFixed(1)); }).join('') + feet.map(([p, q]) => `<circle class="fig-hole" cx="${p.toFixed(1)}" cy="${q.toFixed(1)}" r="6"/>`).join('') + dimText(px, 240, 'from above', 'middle') + dimText(px, py + 60, 'cord', 'middle') });
}

export function figBasePlate({ Pu, d, bf, N, B, fc }) {
  const k = 0.42; const cx = 200; const cy = 126; const w = N * k; const t = B * k; const dk = d * k; const bk = bf * k; const x = cx - w / 2; const y = cy - t / 2;
  return svgFigure({ height: cy + t / 2 + 62, label: `Base plate ${N} by ${B} mm seen from above, with a wide-flange column ${d} mm deep and flanges ${bf} mm wide at its center. Factored load ${Pu} kN, concrete ${fc} MPa.`,
    body: rect('fig-member', x, y, w, t) + rect('fig-ink-fill', cx - dk / 2, cy - bk / 2, 7, bk) + rect('fig-ink-fill', cx + dk / 2 - 7, cy - bk / 2, 7, bk) + rect('fig-ink-fill', cx - dk / 2, cy - 2.5, dk, 5) + dimensionLine({ y: cy + t / 2 + 22, xs: [x, x + w], above: [], below: `N = ${N} mm` }) + verticalDimension({ x: x + w + 24, ys: [y, y + t], labels: [`B = ${B} mm`] })
      + inkText(455, 50, `${sub('P', 'u')}= ${Pu} kN`) + inkText(455, 176, `d = ${d} mm`) + inkText(455, 206, `${sub('b', 'f')}= ${bf} mm`) + inkText(455, 80, `${sub("f'", 'c')}= ${fc} MPa`) });
}

export function figFlitchBeam({ b, h, t, L, w }) {
  const x1 = 60; const x2 = 330; const y = 100; const k = 0.42; const bx = 455; const by = 40; const H = h * k; const W = b * k; const T = Math.max(6, t * 0.9);
  return svgFigure({ height: 244, label: `Simply supported beam of ${m(L)} m with ${w} kN/m. The section is timber ${b} by ${h} mm with a steel plate ${t} mm thick on each side.`,
    body: uniform(x1, x2, y, 9) + inkText((x1 + x2) / 2, 40, `${w} kN/m`, 'middle') + rect('fig-member', x1 - 8, y, x2 - x1 + 16, 16) + poly('fig-member', [[x1, y + 16], [x1 - 13, y + 38], [x1 + 13, y + 38]]) + ground(x1 - 20, x1 + 20, y + 38) + roller(x2, y + 16) + dimensionLine({ y: y + 72, xs: [x1, x2], above: [], below: `${m(L)} m` })
      + rect('fig-member', bx, by, W, H) + rect('fig-ink-fill', bx - T, by, T, H) + rect('fig-ink-fill', bx + W, by, T, H) + verticalDimension({ x: bx + W + T + 20, ys: [by, by + H], labels: [`${h} mm`] }) + dimensionLine({ y: by + H + 20, xs: [bx, bx + W], above: [], below: `${b} mm` }) + dimText(bx + W / 2, 24, `plates ${t} mm`, 'middle') });
}

export function figBarTension({ db, Py, Pm, Lf }) {
  const y = 56; const bar = (yy, x1, x2) => rect('fig-member', x1, yy, x2 - x1, 20);
  return svgFigure({ height: 236, label: `Bar ${db} mm in diameter with gauge marks 200 mm apart before the test and ${Lf} mm apart after it. Yield load ${Py} kN, maximum load ${Pm} kN.`,
    body: inkText(60, 26, `Before: ${db} mm bar`) + bar(y - 14, 60, 400) + [130, 330].map((x) => line('fig-ink', x, y - 22, x, y + 14)).join('') + dimensionLine({ y: y + 32, xs: [130, 330], above: [], below: '200 mm' }) + inkText(60, 140, 'After the break') + bar(156, 50, 232) + bar(156, 236, 420) + [115, 353].map((x) => line('fig-ink', x, 148, x, 184)).join('') + dimensionLine({ y: 200, xs: [115, 353], above: [], below: `${Lf} mm` })
      + inkText(460, 66, `Yield ${Py} kN`) + inkText(460, 100, `Maximum ${Pm} kN`) });
}
