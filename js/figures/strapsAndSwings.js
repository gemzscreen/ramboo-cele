// Exam figures: impact pendulum, bucket of gravel, three storeys, timber post, strap footing, beam with unbonded tendons,
// tube with an off-center load, lifting plate on a pin, roof truss and a truck that lifts a load. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const udl = (x1, x2, y) => `<g class="fig-udl fig-load">${line('', x1, y - 28, x2, y - 28)}${Array.from({ length: 9 }, (_, i) => x1 + ((x2 - x1) * i) / 8).map((q) => line('', n(q), y - 28, n(q), y - 4)).join('')}</g>`.replaceAll(' class=""', '');

export function figCharpy({ m: mass, R, a, b }) {
  const cx = 270; const cy = 150; const k = 116; const at = (q, s, r = k) => [cx + s * r * Math.sin((q * Math.PI) / 180), cy + r * Math.cos((q * Math.PI) / 180)]; const A = at(a, -1); const B = at(b, 1); const arc = (q, s, r) => { const p = at(q, s, r); return path('fig-thin', `M${cx},${cy + r} A${r},${r} 0 0 ${s < 0 ? 1 : 0} ${n(p[0])},${n(p[1])}`); };
  return svgFigure({ height: 324, label: `Pendulum with a ${mass} kg hammer on an arm of ${m(R)} m. It starts ${a} degrees from its lowest position, breaks a bar at the bottom and rises to ${b} degrees.`,
    body: line('fig-ink', n(cx), cy, n(A[0]), n(A[1])) + line('fig-guide', cx, cy, cx, cy + k) + line('fig-guide', cx, cy, n(B[0]), n(B[1])) + arc(a, -1, 46) + arc(b, 1, 60) + ring('fig-wall', A[0], A[1], 15) + ring('fig-hole-open', B[0], B[1], 15) + dot(cx, cy, 5) + rect('fig-member', cx - 5, cy + k + 2, 10, 14) + rect('fig-wall', cx - 34, cy + k + 16, 24, 22) + rect('fig-wall', cx + 10, cy + k + 16, 24, 22) + ground(150, 400, cy + k + 38) + dimText(cx - 56, cy + 22, `${a}°`, 'end') + dimText(cx + 64, cy + 74, `${b}°`)
      + inkText(n(A[0] - 24), n(A[1] - 4), `${mass} kg`, 'end') + dimText(n(A[0] - 24), n(A[1] + 20), 'start', 'end') + dimText(n(B[0] + 24), n(B[1] + 5), 'after the bar') + dimText(cx + 50, cy + k + 14, 'bar') + dimText(470, 40, `arm ${m(R)} m`) });
}

export function figGravelBucket({ V, M0, M1 }) {
  const stones = Array.from({ length: 40 }, (_, i) => ring('fig-wall', 212 + (i % 8) * 25 + (Math.floor(i / 8) % 2 ? 8 : 0), 96 + Math.floor(i / 8) * 27, 8 + ((i * 7) % 4))).join('');
  return svgFigure({ height: 262, label: `Steel bucket of ${V} L full of rodded gravel. Empty mass ${M0} kg, full mass ${M1} kg.`,
    body: rect('fig-hole', 194, 78, 212, 144) + stones + line('fig-line-ink', 194, 78, 194, 222) + line('fig-line-ink', 406, 78, 406, 222) + line('fig-line-ink', 194, 222, 406, 222) + rect('fig-member', 176, 66, 250, 10) + inkText(300, 48, 'struck level', 'middle') + inkText(434, 130, `${V} L`) + dimText(434, 158, `full ${M1} kg`) + dimText(434, 184, `empty ${M0} kg`) });
}

export function figThreeStoreys({ w, wr, h1, h }) {
  const k = 200 / (h1 + 2 * h); const g = 250; const y = [g - h1 * k, g - (h1 + h) * k, g - (h1 + 2 * h) * k]; const x1 = 170; const x2 = 370;
  return svgFigure({ height: 286, label: `Frame of three storeys. The second and third floors weigh ${w} kN each and the roof ${wr} kN. The first storey is ${m(h1)} m high and the others ${m(h)} m.`,
    body: [x1, (x1 + x2) / 2, x2].map((x) => rect('fig-member', x - 5, n(y[2]), 10, n(g - y[2]))).join('') + y.map((q) => rect('fig-wall', x1 - 14, n(q - 5), x2 - x1 + 28, 10)).join('') + ground(120, 420, g) + verticalDimension({ x: x2 + 40, ys: [y[2], y[1], y[0], g], labels: [`${m(h)} m`, `${m(h)} m`, `${m(h1)} m`] }) + inkText(x1 - 24, n(y[2] + 5), `roof ${wr} kN`, 'end') + inkText(x1 - 24, n(y[1] + 5), `third ${w} kN`, 'end') + inkText(x1 - 24, n(y[0] + 5), `second ${w} kN`, 'end') });
}

export function figWoodPost({ b, d, L }) {
  const k = 100 / d;
  return svgFigure({ height: 292, label: `Timber post ${b} by ${d} mm and ${m(L)} m high, held at both ends.`,
    body: loadArrow(170, 18, 170, 50, 'P', 184, 34) + rect('fig-member', 156, 54, 28, 190) + rect('fig-wall', 136, 54, 18, 12) + rect('fig-wall', 186, 54, 18, 12) + ground(110, 230, 244) + verticalDimension({ x: 240, ys: [54, 244], labels: [`${m(L)} m`] }) + rect('fig-member', 390, 90, n(d * k), n(b * k)) + dimensionLine({ y: 74, xs: [390, 390 + d * k], above: [`${d} mm`] }) + verticalDimension({ x: 516, ys: [90, 90 + b * k], labels: [`${b} mm`] }) + dimText(440, 234, 'section', 'middle') });
}

export function figStrapFooting({ P1, P2, S, c, B }) {
  const x0 = 90; const k = 400 / (S + 1.8); const X = (u) => x0 + u * k; const y = 150; const xc = X(S + c / 2); const side = 1.9;
  return svgFigure({ height: 294, label: `Outer column ${m(c)} m wide at the lot line with ${P1} kN and inner column with ${P2} kN, ${m(S)} m apart. The outer footing is ${m(B)} m wide. A strap beam joins them.`,
    body: line('fig-guide', x0, 22, x0, 232) + dimText(x0 - 8, 44, 'lot line', 'end') + rect('fig-wall', x0, y + 30, n(B * k), 24) + rect('fig-wall', n(xc - (side * k) / 2), y + 30, n(side * k), 24) + rect('fig-member', n(X(c)), y, n(xc - X(c)), 24) + rect('fig-member', x0, 84, n(c * k), y + 30 - 84) + rect('fig-member', n(xc - (c * k) / 2), 84, n(c * k), y + 30 - 84) + loadArrow(n(X(c / 2)), 38, n(X(c / 2)), 80, `${P1} kN`, n(X(c / 2) + 14), 60) + loadArrow(n(xc), 38, n(xc), 80, `${P2} kN`, n(xc + 14), 60) + inkText(n((X(B) + xc - side * k / 2) / 2), y - 10, 'strap', 'middle')
      + dimensionLine({ y: y + 78, xs: [x0, X(B)], above: [], below: `${m(B)} m` }) + dimensionLine({ y: 112, xs: [X(c / 2), xc], above: [`${m(S)} m`] }) + ground(n(X(B)) * 1, Math.round(xc - (side * k) / 2), y + 54) });
}

export function figUnbonded({ b, d, A, L }) {
  const k = 130 / (d + 80); const w = b * k; const H = 130; const x = 470;
  return svgFigure({ height: 260, label: `Rectangular beam ${b} mm wide on a simple span of ${m(L)} m with sheathed tendons of ${A} square millimeters at a depth of ${d} mm.`,
    body: udl(50, 370, 84) + rect('fig-member', 50, 84, 320, 60) + line('fig-tendon', 50, 126, 370, 126) + poly('fig-member', [[62, 144], [50, 164], [74, 164]]) + ring('fig-member', 358, 154, 9) + dimensionLine({ y: 192, xs: [62, 358], above: [], below: `${m(L)} m` }) + rect('fig-member', x, 60, n(w), H) + [0.25, 0.5, 0.75].map((q) => ring('fig-hole-open', x + w * q, 60 + d * k, 7) + dot(x + w * q, 60 + d * k, 3)).join('') + verticalDimension({ x: x - 20, ys: [60, 60 + d * k], labels: [`${d}`], side: 'left' }) + dimensionLine({ y: 60 + H + 22, xs: [x, x + w], above: [], below: `${b} mm` }) + dimText(210, 34, 'w', 'middle') });
}

export function figEccentricStrut({ L, P, e, c }) {
  const x1 = 90; const x2 = 440; const y = 110; const h = 44; const f = y + (h / 2) * (e / c);
  return svgFigure({ height: 236, label: `Strut ${m(L)} m long with a load of ${P} kN at ${e} mm from its axis at both ends. The faces are ${c} mm from the axis.`,
    body: rect('fig-member', x1, y - h / 2, x2 - x1, h) + rect('fig-wall', x1 - 10, y - h / 2 - 4, 10, h + 28) + rect('fig-wall', x2, y - h / 2 - 4, 10, h + 28) + line('fig-guide', x1 - 60, y, x2 + 60, y) + loadArrow(x1 - 62, f, x1 - 12, f) + loadArrow(x2 + 62, f, x2 + 12, f) + dimText(x1 - 62, y + 50, `${P} kN`) + dimText(x2 + 62, y + 50, `${P} kN`, 'end') + dimText((x1 + x2) / 2, y - 8, 'axis', 'middle') + dimensionLine({ y: 184, xs: [x1, x2], above: [], below: `${m(L)} m` }) + rect('fig-wall', 526, y - 22, 44, 44) + rect('fig-hole', 531, y - 17, 34, 34) + dimText(548, y - 34, `${2 * c} mm`, 'middle') + verticalDimension({ x: x2 + 34, ys: [y, f], labels: [''] }) + dimText(x2 + 6, y - 34, `e = ${e}`) });
}

export function figPinLug({ w, t, d, k: gap, a }) {
  const s = Math.min(210 / w, 100 / (a + d)); const W = w * s; const cx = 210; const y = 40; const r = ((d + gap) * s) / 2; const cy = y + a * s + r; const b = cy + r + 74;
  return svgFigure({ height: Math.round(b + 62), label: `Plate ${w} mm wide and ${t} mm thick on a pin of ${d} mm, with ${a} mm from the hole to the end of the plate.`,
    body: rect('fig-member', n(cx - W / 2), y, n(W), n(b - y)) + ring('fig-hole', cx, cy, r) + ring('fig-wall', cx, cy - gap * s * 0.5, (d * s) / 2) + dimText(cx, n(cy + 5), `${d}`, 'middle') + verticalDimension({ x: Math.round(cx + W / 2 + 26), ys: [y, cy - r], labels: [`${a} mm`] }) + line('fig-guide', cx, n(cy - r), Math.round(cx + W / 2 + 26), n(cy - r)) + dimensionLine({ y: 22, xs: [cx - W / 2, cx + W / 2], above: [], below: '' }) + dimText(n(cx + W / 2 + 14), 27, `${w} mm`) + loadArrow(cx, n(b + 4), cx, n(b + 48), 'load', cx + 14, n(b + 34)) + rect('fig-member', 470, y, n(Math.max(10, t * s)), n(b - y)) + dimText(n(470 + Math.max(10, t * s) / 2), n(b + 24), `${t} mm`, 'middle') });
}

export function figRoofTruss({ p, h, P }) {
  const k = Math.min(440 / (4 * p), 170 / h); const x = 300 - 2 * p * k; const y = 90 + h * k; const L = [0, 1, 2, 3, 4].map((i) => [x + i * p * k, y]); const U = [[L[1][0], y - (h * k) / 2], [L[2][0], y - h * k], [L[3][0], y - (h * k) / 2]]; const bar = (a, b) => line('fig-line-ink', n(a[0]), n(a[1]), n(b[0]), n(b[1]));
  return svgFigure({ height: Math.round(y + 78), label: `Roof truss of four panels of ${m(p)} m, ${m(h)} m high at the ridge, with ${P} kN at each of the three upper joints.`,
    body: bar(L[0], L[4]) + bar(L[0], U[1]) + bar(U[1], L[4]) + [0, 1, 2].map((i) => bar(U[i], L[i + 1])).join('') + bar(U[0], L[2]) + bar(U[2], L[2]) + [...L, ...U].map(([a, b]) => ring('fig-hole', a, b, 5)).join('') + U.map(([a, b]) => loadArrow(n(a), n(b - 48), n(a), n(b - 8))).join('') + inkText(n(U[1][0] + 14), n(U[1][1] - 34), `${P} kN each`) + poly('fig-member', [[L[0][0], y + 5], [L[0][0] - 12, y + 25], [L[0][0] + 12, y + 25]]) + ring('fig-member', L[4][0], y + 15, 9) + dimensionLine({ y: y + 48, xs: L.map((q) => q[0]), above: [], below: '' }) + dimText(300, n(y + 72), `4 panels of ${m(p)} m`, 'middle') + verticalDimension({ x: Math.round(L[4][0] + 24), ys: [y - h * k, y], labels: [`${m(h)} m`] }) });
}

export function figRopeLift({ h, x, v, m: mass }) {
  const k = Math.min(180 / h, 300 / x); const px = 170; const py = 40; const y = py + h * k; const tx = px + x * k; const up = (Math.hypot(h, x) - h) * k; const ly = Math.max(py + 40, y - up);
  return svgFigure({ height: Math.round(y + 64), label: `A rope over a pulley ${m(h)} m above the hook of a truck lifts a load of ${mass} kg. The truck has driven ${m(x)} m at ${v} m/s.`,
    body: line('fig-ink', px - 60, py - 20, px + 60, py - 20) + line('fig-ink', px, py - 20, px, py) + ring('fig-member', px, py, 10) + line('fig-ink', px - 10, py, px - 10, n(ly)) + rect('fig-wall', px - 34, n(ly), 48, 34) + line('fig-ink', px + 6, py + 8, n(tx), n(y)) + line('fig-guide', px + 10, py, px + 10, n(y)) + rect('fig-member', n(tx), n(y - 14), 70, 26, 3) + rect('fig-member', n(tx + 70), n(y - 26), 30, 38, 4) + ring('fig-wall', tx + 20, y + 16, 10) + ring('fig-wall', tx + 80, y + 16, 10) + ground(60, 590, y + 26) + dot(tx, y) + verticalDimension({ x: 80, ys: [py, y], labels: [`${m(h)} m`], side: 'left' }) + dimensionLine({ y: y + 44, xs: [px + 10, tx], above: [], below: '' }) + dimText(n(px - 4), n(y + 50), `${m(x)} m`, 'end') + loadArrow(n(tx + 30), n(y - 44), n(tx + 84), n(y - 44), `${v} m/s`, n(tx + 30), n(y - 56)) + dimText(580, 36, `load ${mass} kg`, 'end') });
}
