// Exam figures: truss with a sloping top chord, two-span crane beam, stair stringer, bent with knee braces, welded angle, column with three beams, flange with bolt holes, rod-braced bay. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const bar = (a, b, cls = 'fig-line-ink') => line(cls, n(a[0]), n(a[1]), n(b[0]), n(b[1]));
const pin = (x, y) => poly('fig-member', [[x, y], [x - 12, y + 18], [x + 12, y + 18]]);
const roller = (x, y) => `<circle class="fig-member" cx="${x}" cy="${y + 9}" r="9"/>`;

export function figTaperTruss({ P, p, h1, h2 }) {
  const [x, y, d] = [50, 190, 70]; const k = Math.min(d / p, 120 / h2); const h3 = 2 * h2 - h1 > h2 * 1.12 ? h2 * 1.08 : 2 * h2 - h1; const H = [0, h1, h2, h3, h2, h1, 0]; const L = (i) => [x + i * d, y]; const U = (i) => [x + i * d, y - H[i] * k];
  let s = bar(L(0), L(6)); for (let i = 0; i < 6; i++) s += bar(U(i), U(i + 1)); for (let i = 1; i < 6; i++) s += bar(L(i), U(i)); s += bar(U(1), L(2)) + bar(U(2), L(3)) + bar(U(4), L(3)) + bar(U(5), L(4));
  for (let i = 1; i < 6; i++) s += loadArrow(x + i * d, y + 6, x + i * d, y + 48);
  return svgFigure({ height: 304, label: `Truss of six panels of ${m(p)} m. The posts over L1 and L5 are ${m(h1)} m high, and those over L2 and L4 are ${m(h2)} m high. A load of ${P} kN hangs from each of the five bottom joints between the supports.`,
    body: s + pin(x, y) + roller(x + 6 * d, y) + inkText(n(U(1)[0] - 8), n(U(1)[1] - 8), 'U₁', 'end') + inkText(n(U(2)[0] - 4), n(U(2)[1] - 10), 'U₂', 'end') + inkText(x + d + 6, y - 6, 'L₁') + inkText(x + 2 * d + 6, y - 6, 'L₂') + dimText(260, 262, `${P} kN at each of five joints`, 'middle') + dimensionLine({ y: 276, xs: [x, x + 6 * d], above: [''], below: '' }) + dimText(260, 298, `6 panels of ${m(p)} m`, 'middle') });
}

export function figTwoSpanLine({ L, P, x }) {
  const [a, y] = [50, 110]; const w = 210; const px = a + (w * x) / L;
  return svgFigure({ height: 214, label: `Beam over three supports A, B and C with two spans of ${m(L)} m. A wheel load of ${P} kN stands ${m(x)} m from A.`,
    body: rect('fig-member', a, y - 12, 2 * w, 12) + pin(a, y) + roller(a + w, y) + roller(a + 2 * w, y) + loadArrow(n(px), 30, n(px), y - 13, `${P} kN`, n(px + 12), 44) + inkText(a - 18, y + 16, 'A', 'end') + inkText(a + w + 16, y + 18, 'B') + inkText(a + 2 * w + 14, y + 18, 'C') + dimensionLine({ y: 152, xs: [a, R(px)], above: [''], below: '' }) + dimText(R((a + px) / 2), 146, `${m(x)} m`, 'middle') + dimensionLine({ y: 182, xs: [a, a + w, a + 2 * w], above: ['', ''], below: '' }) + dimText(a + w / 2, 206, `${m(L)} m`, 'middle') + dimText(a + 1.5 * w, 206, `${m(L)} m`, 'middle') });
}

export function figStairStringer({ a, b, w1, w2 }) {
  const [x, y] = [50, 206]; const k = 400 / (a + b); const c = x + a * k; const e = x + 400; const t = y - 106; let steps = ''; const N = 9; for (let i = 0; i < N; i++) { const s = (e - c) / N; const r = 106 / N; steps += line('fig-ink', n(c + i * s), n(y - i * r - 12), n(c + i * s), n(y - (i + 1) * r - 12)) + line('fig-ink', n(c + i * s), n(y - (i + 1) * r - 12), n(c + (i + 1) * s), n(y - (i + 1) * r - 12)); }
  return svgFigure({ height: 306, label: `Stair stringer with a level landing ${m(a)} m long at the lower support and a flight with a plan length of ${m(b)} m up to the upper support. The landing carries ${w1} kN/m and the flight ${w2} kN/m of plan length.`,
    body: bar([x, y - 6], [c, y - 6]) + bar([c, y - 6], [e, t - 6]) + steps + pin(x, y) + roller(e, t + 2) + rect('fig-wall', e - 16, t + 20, 32, 14) + dimText(n((x + c) / 2), y - 54, `${w1} kN/m`, 'middle') + [0.25, 0.75].map((q) => loadArrow(n(x + (c - x) * q), y - 44, n(x + (c - x) * q), y - 12)).join('') + dimText(n((c + e) / 2 - 20), 44, `${w2} kN/m of plan length`, 'middle') + [0.15, 0.5, 0.85].map((q) => loadArrow(n(c + (e - c) * q), 56, n(c + (e - c) * q), n(y - 16 - 106 * q - 12))).join('') + inkText(x - 16, y + 14, 'A', 'end') + inkText(e + 16, t + 14, 'B') + dimensionLine({ y: 258, xs: [x, R(c), e], above: ['', ''], below: '' }) + dimText(n((x + c) / 2), 284, `${m(a)} m`, 'middle') + dimText(n((c + e) / 2), 284, `${m(b)} m`, 'middle') });
}

export function figKneeBent({ F, h, c, s, L }) {
  const [x, y, w] = [100, 250, 240]; const k = Math.min(170 / h, 220 / L * 1.2); const t = y - h * k; const cy = t + c * k; const g = (s * w) / L; const e = x + w;
  return svgFigure({ height: 312, label: `Bent of two posts ${m(L)} m apart, hinged at their feet, with a beam ${m(h)} m above the feet. A knee brace on each side joins the post ${m(c)} m below the beam to the beam ${m(s)} m from the post. A side force of ${F} kN acts at the level of the beam.`,
    body: bar([x, y], [x, t]) + bar([e, y], [e, t]) + bar([x, t], [e, t]) + bar([x, cy], [x + g, t], 'fig-ink') + bar([e, cy], [e - g, t], 'fig-ink') + [[x, t], [e, t], [x, cy], [e, cy], [x + g, t], [e - g, t]].map((q) => `<circle class="fig-member" cx="${n(q[0])}" cy="${n(q[1])}" r="5"/>`).join('') + pin(x, y) + pin(e, y) + loadArrow(24, n(t), x - 8, n(t), `${F} kN`, 24, n(t - 12)) + verticalDimension({ x: 362, ys: [R(t), R(cy)], labels: [`${m(c)} m`] }) + verticalDimension({ x: 446, ys: [R(t), y], labels: [`${m(h)} m`] }) + dimensionLine({ y: 284, xs: [x, e], above: [''], below: '' }) + dimText(x + w / 2, 306, `${m(L)} m`, 'middle') + dimensionLine({ y: R(t - 18), xs: [x, R(x + g)], above: [`${m(s)} m`], below: '' }) });
}

export function figWeldedAngle({ b, t, L, Pu }) {
  const [x, y] = [50, 60]; const k = 92 / b; const g = 130;
  return svgFigure({ height: 262, label: `Angle ${b} by ${b} by ${t} mm welded to a gusset plate along both edges of one leg over a length of ${L} mm, with a pull of ${Pu} kN. Beside it, the cross-section of the angle against the plate.`,
    body: rect('fig-wall', x - 20, y - 18, g + 60, 92 + 36) + rect('fig-member', x + 10, y, 270, 92) + line('fig-thin', x + 10, y + 12, x + 280, y + 12) + [y, y + 92].map((v) => line('fig-line-shear', x + 10, v, x + 10 + g + 22, v)).join('') + loadArrow(x + 282, y + 46, x + 332, y + 46) + dimText(x + 288, y + 30, `${Pu} kN`) + dimensionLine({ y: y + 132, xs: [x + 10, x + 32 + g], above: [''], below: '' }) + dimText(x + 20 + g / 2, y + 160, `${L} mm`, 'middle') + rect('fig-wall', 424, y - 14, 10, 120) + poly('fig-member', [[434, y], [434 + b * k * 0.62, y], [434 + b * k * 0.62, y + 9], [443, y + 9], [443, y + 92], [434, y + 92]]) + dimText(456, y + 122 + 12, 'section', 'middle') + dimText(260, y + 192, `angle ${b} × ${b} × ${t} mm`, 'middle') });
}

export function figThreeBeams({ R1, R2, R3, e1, e2 }) {
  const [x, y] = [250, 140]; const [w, h] = [70, 64];
  return svgFigure({ height: 288, label: `Plan of an I-shaped column. Beam 1 with a reaction of ${R1} kN and beam 2 with ${R2} kN sit on opposite flanges, each reaction ${e1} mm from the center of the column. Beam 3 with ${R3} kN is on one side of the web, ${e2} mm from the center.`,
    body: rect('fig-member', x - w / 2, y - h / 2, 10, h) + rect('fig-member', x + w / 2 - 10, y - h / 2, 10, h) + rect('fig-member', x - w / 2 + 10, y - 4, w - 20, 8) + rect('fig-wall', 30, y - 12, x - w / 2 - 42, 24) + rect('fig-wall', x + w / 2 + 12, y - 12, 470 - x - w / 2 - 12, 24) + rect('fig-wall', x - 12, y + 16, 24, 84) + [[x - 62, y], [x + 62, y], [x, y + 34]].map(([a, b]) => `<circle class="fig-ink-fill" cx="${a}" cy="${b}" r="5"/>`).join('') + dimText(30, y - 24, `beam 1: ${R1} kN`) + dimText(490, y - 24, `beam 2: ${R2} kN`, 'end') + dimText(x + 22, y + 92, `beam 3: ${R3} kN`) + dimensionLine({ y: y - 66, xs: [x - 62, x, x + 62], above: ['', ''], below: '' }) + dimText(x - 40, y - 78, `${e1} mm`, 'end') + dimText(x + 40, y - 78, `${e1} mm`) + line('fig-guide', x, y - 60, x, y + 34) + verticalDimension({ x: x - 46, ys: [y, y + 34], labels: [''], side: 'left' }) + dimText(x - 30, y + 64, `${e2} mm`, 'end') + dimText(260, 272, 'plan of the column', 'middle') });
}

export function figFlangeHoles({ b, t, d }) {
  const [x, y] = [160, 50]; const w = 200; const q = Math.max(18, (d * w) / b); const c = [x + w * 0.24, x + w * 0.76];
  return svgFigure({ height: 288, label: `Section of an I-beam at a splice. The tension flange at the bottom is ${b} mm wide and ${t} mm thick, with two bolt holes of ${d} mm side by side.`,
    body: rect('fig-member', x, y, w, 16) + rect('fig-member', x + w / 2 - 6, y + 16, 12, 124) + rect('fig-member', x, y + 140, w, 18) + c.map((v) => rect('fig-hole', n(v - q / 2), y + 140, n(q), 18)).join('') + dimensionLine({ y: y + 184, xs: [x, x + w], above: [''], below: '' }) + dimText(x + w / 2, y + 208, `${b} mm`, 'middle') + verticalDimension({ x: x + w + 24, ys: [y + 140, y + 158], labels: [''] }) + dimText(x + w + 38, y + 155, `${t} mm`) + dimText(x - 14, y + 128, `2 × ${d} mm out`, 'end') + dimText(260, 280, 'tension flange at the bottom', 'middle') });
}

export function figRodBay({ V, L, h }) {
  const [x, y] = [120, 230]; const k = Math.min(270 / L, 165 / h); const [e, t] = [x + L * k, y - h * k];
  return svgFigure({ height: 294, label: `Bay ${m(L)} m wide and ${m(h)} m high with pinned joints and two crossing steel rods. A side force of ${V} kN pushes the top from the left.`,
    body: bar([x, y], [x, t]) + bar([e, y], [e, t]) + bar([x, t], [e, t]) + bar([x, y], [e, t], 'fig-ink') + bar([x, t], [e, y], 'fig-ink') + [[x, t], [e, t]].map((q) => `<circle class="fig-member" cx="${n(q[0])}" cy="${n(q[1])}" r="5"/>`).join('') + pin(x, y) + pin(e, y) + loadArrow(34, n(t), x - 8, n(t), `${V} kN`, 34, n(t - 12)) + verticalDimension({ x: R(e + 28), ys: [R(t), y], labels: [`${m(h)} m`] }) + dimensionLine({ y: 264, xs: [x, R(e)], above: [''], below: '' }) + dimText(n((x + e) / 2), 288, `${m(L)} m`, 'middle') });
}
