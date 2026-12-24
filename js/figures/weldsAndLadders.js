// Exam figures: welds with an inclined force, beam bearing plate, two beams that cross, fixed beam with a sinking end, long rod in a shaft, construction joint, step ladder, footing of a sign. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const dot = (x, y, r = 5) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const pin = (x, y) => poly('fig-ink-fill', [[x, y], [x - 10, y + 16], [x + 10, y + 16]]);
const arrow = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1); const [ux, uy] = [(x2 - x1) / L, (y2 - y1) / L]; return line('fig-line-ink', n(x1), n(y1), n(x2 - 9 * ux), n(y2 - 9 * uy)) + poly('fig-ink-fill', [[x2, y2], [x2 - 13 * ux - 6 * uy, y2 - 13 * uy + 6 * ux], [x2 - 13 * ux + 6 * uy, y2 - 13 * uy - 6 * ux]]); };

export function figInclinedWeld({ w, q, P }) {
  const f = (q * Math.PI) / 180; const [cx, cy] = [230, 150]; const e = [cx + 170 * Math.cos(f), cy - 170 * Math.sin(f)]; const k = Math.min(1, 125 / (170 * Math.sin(f))); const t = [cx + (e[0] - cx) * k, cy - (cy - e[1]) * k]; const hatch = (y) => Array.from({ length: 13 }, (_, i) => line('fig-ink', 166 + i * 10, y, 172 + i * 10, y + 10)).join('');
  return svgFigure({ height: 260, label: `Plate with two level fillet welds of ${w} mm. The force of ${P} kN makes ${q}° with the welds.`,
    body: rect('fig-wall', 90, 40, 280, 190) + rect('fig-member', 160, 100, 140, 100) + hatch(90) + hatch(200) + line('fig-guide', cx, cy, 410, cy) + arrow(cx, cy, t[0], t[1]) + dot(cx, cy) + inkText(n(Math.max(t[0] + 10, 330)), n(Math.max(t[1] + 4, 22)), `${P} kN`) + dimText(416, cy + 5, `${q}° above this line`) + dimText(416, 210, `both welds: leg ${w} mm`) + line('fig-ink', 410, 206, 298, 206) });
}

export function figBeamBearing({ R, B, N, k }) {
  const s = 0.62; const c = 170; const half = (B * s) / 2; const kk = k * s;
  return svgFigure({ height: 290, label: `Beam on a plate of ${B} by ${N} mm on a concrete wall. The reaction is ${R} kN and k is ${k} mm.`,
    body: rect('fig-member', c - 5, 40, 10, 130) + rect('fig-member', c - 56, 158, 112, 12) + poly('fig-member', [[c - kk, 158], [c - 5, 146], [c + 5, 146], [c + kk, 158]]) + rect('fig-ink-fill', n(c - half), 170, n(2 * half), 10) + rect('fig-wall', c - 110, 180, 220, 50) + line('fig-guide', c, 26, c, 178) + dimensionLine({ y: 248, xs: [Math.round(c - half), Math.round(c + half)], above: [], below: `${B} mm` }) + verticalDimension({ x: c + 68, ys: [146, 170], labels: [`k = ${k} mm`] }) + dimText(c - 120, 60, 'end view')
      + rect('fig-member', 400, 40, 160, 12) + rect('fig-member', 400, 52, 160, 106) + rect('fig-member', 400, 158, 160, 12) + rect('fig-ink-fill', 408, 170, n(N * s), 10) + rect('fig-wall', 370, 180, 150, 50) + dimensionLine({ y: 248, xs: [408, Math.round(408 + N * s)], above: [], below: `${N} mm` }) + inkText(480, 110, `${R} kN`, 'middle') + dimText(480, 130, 'on the wall', 'middle') });
}

export function figCrossedBeams({ P, L1, L2, I1, I2 }) {
  const c = [280, 140];
  return svgFigure({ height: 280, label: `Two beams of ${m(L1)} m and ${m(L2)} m that cross at their middles, with ${P} kN at the crossing.`,
    body: poly('fig-wall', [[70, 134], [490, 134], [490, 146], [70, 146]]) + poly('fig-member', [[192, 212], [354, 58], [368, 68], [206, 222]]) + pin(76, 146) + pin(484, 146) + pin(202, 220) + pin(362, 66) + dot(c[0], c[1]) + loadArrow(c[0], 40, c[0], 132) + inkText(c[0] - 12, 60, `${P} kN`, 'end') + inkText(388, 60, `span ${m(L1)} m`) + dimText(388, 82, `I = ${I1} × 10⁶ mm⁴`) + inkText(388, 180, `span ${m(L2)} m`) + dimText(388, 202, `I = ${I2} × 10⁶ mm⁴`) + dimText(c[0], 266, 'both ends of each beam are simply supported', 'middle') });
}

export function figSinkingEnd({ L, EI, s, w }) {
  const Y = (x) => { const u = (x - 90) / 380; return 100 + 40 * (3 * u * u - 2 * u ** 3); }; const pts = Array.from({ length: 39 }, (_, i) => 90 + i * 10);
  return svgFigure({ height: 260, label: `Beam of ${m(L)} m fixed at A and B under ${w} kN/m. B sinks ${s} mm.`,
    body: rect('fig-wall', 64, 60, 26, 90) + rect('fig-wall', 470, 100, 26, 90) + line('fig-guide', 90, 100, 500, 100) + `<polyline class="fig-line-ink" fill="none" points="${pts.map((x) => `${x},${n(Y(x))}`).join(' ')}"/>` + Array.from({ length: 10 }, (_, i) => loadArrow(108 + i * 38, 44, 108 + i * 38, n(Y(108 + i * 38) - 5))).join('') + line('fig-line-ink', 108, 44, 450, 44) + inkText(280, 32, `${w} kN/m`, 'middle') + inkText(56, 110, 'A', 'end') + inkText(506, 160, 'B') + verticalDimension({ x: 530, ys: [100, 140], labels: [`${s} mm`] }) + dimText(280, 170, `EI = ${EI} MN·m²`, 'middle') + dimensionLine({ y: 214, xs: [90, 470], above: [], below: `${m(L)} m` }) });
}

export function figLongRod({ d, L, P }) {
  return svgFigure({ height: 310, label: `Steel rod of ${d} mm, ${m(L)} m long, in a shaft with equipment of ${P} kN at its end.`,
    body: rect('fig-soil', 90, 50, 130, 240) + rect('fig-soil', 300, 50, 130, 240) + line('fig-ink', 220, 50, 220, 290) + line('fig-ink', 300, 50, 300, 290) + ground(90, 220, 50) + ground(300, 430, 50) + rect('fig-wall', 200, 32, 120, 16) + rect('fig-ink-fill', 257, 48, 6, 180) + rect('fig-member', 240, 228, 40, 40) + inkText(320, 254, `${P} kN`) + line('fig-ink', 316, 249, 282, 249) + verticalDimension({ x: 236, ys: [48, 228], labels: [''], side: 'left' }) + inkText(208, 144, `${m(L)} m`, 'end') + dimText(320, 144, `steel, ${d} mm`) });
}

export function figRoughJoint({ b, h, n: bars, D }) {
  const k = 170 / h; const H = 170; const zig = Array.from({ length: 18 }, (_, i) => [250 + (i % 2 ? 5 : -5), 40 + (i * H) / 17]); const rows = bars / 2;
  return svgFigure({ height: 270, label: `Girder ${b} by ${h} mm with an upright rough joint crossed by ${bars} bars of ${D} mm.`,
    body: rect('fig-wall', 80, 40, 170, H) + rect('fig-member', 250, 40, 160, H) + `<polyline class="fig-line-ink" fill="none" points="${zig.map((p) => p.map(n).join(',')).join(' ')}"/>` + Array.from({ length: rows }, (_, i) => line('fig-line-ink', 170, n(58 + (i * (H - 36)) / (rows - 1)), 330, n(58 + (i * (H - 36)) / (rows - 1)))).join('') + dimText(165, 236, 'cast first', 'middle') + dimText(330, 236, 'cast later', 'middle') + verticalDimension({ x: 62, ys: [40, 210], labels: [''], side: 'left' }) + inkText(50, 28, `${h} mm`, 'middle') + rect('fig-member', 460, 40, n(b * k), H) + Array.from({ length: rows }, (_, i) => dot(474, 58 + (i * (H - 36)) / (rows - 1), 4) + dot(460 + b * k - 14, 58 + (i * (H - 36)) / (rows - 1), 4)).join('') + dimensionLine({ y: 226, xs: [460, Math.round(460 + b * k)], above: [], below: `${b} mm` }) + dimText(250, 262, `${bars} bars of ${D} mm across the joint`, 'middle') });
}

export function figStepLadder({ W, a, h, t, y }) {
  const k = 210 / h; const [c, g] = [270, 260]; const F = c - a * k; const E = c + a * k; const at = (z, s) => c + s * a * k * (1 - z / h); const p = at(y, -1); const Y = g - y * k;
  return svgFigure({ height: 310, label: `Step ladder ${m(h)} m high with a tie at ${m(t)} m. A person of ${W} kN stands at ${m(y)} m on the front leg.`,
    body: ground(120, 440, g) + line('fig-line-ink', n(F), g, c, n(g - h * k)) + line('fig-line-ink', n(E), g, c, n(g - h * k)) + line('fig-ink', n(at(t, -1)), n(g - t * k), n(at(t, 1)), n(g - t * k)) + dot(c, g - h * k, 6) + dot(at(t, -1), g - t * k, 4) + dot(at(t, 1), g - t * k, 4) + loadArrow(n(p), n(Y - 50), n(p), n(Y - 4)) + dot(p, Y, 4) + inkText(n(p - 10), n(Y - 34), `${W} kN`, 'end') + verticalDimension({ x: 126, ys: [Math.round(Y), g], labels: [`${m(y)} m`], side: 'left' }) + verticalDimension({ x: 400, ys: [Math.round(g - t * k), g], labels: [`${m(t)} m`] }) + verticalDimension({ x: 480, ys: [Math.round(g - h * k), g], labels: [`${m(h)} m`] }) + dimensionLine({ y: 278, xs: [Math.round(F), c, Math.round(E)], above: [], below: '' }) + dimText(c, 302, `${m(a)} m on each side`, 'middle') + dimText(n(F - 14), g - 14, 'front', 'end') + dimText(n(E + 12), g - 14, 'rear') });
}

export function figSignFooting({ W, H, z, B, L }) {
  const [c, b] = [230, 250]; const k = 190 / z; const w = B * k; const top = b - z * k;
  return svgFigure({ height: 310, label: `Sign with a wind force of ${H} kN at ${m(z)} m above the bottom of a footing ${m(B)} by ${m(L)} m. All weighs ${W} kN.`,
    body: rect('fig-soil', 60, 210, 360, 40) + ground(60, 420, 210) + rect('fig-wall', n(c - w / 2), 230, n(w), 20) + rect('fig-member', c - 5, n(top), 10, n(230 - top)) + rect('fig-member', c - 12, n(top - 30), 24, 60) + arrow(c - 100, top, c - 14, top) + inkText(c - 104, n(top + 5), `${H} kN`, 'end') + inkText(c + 20, 150, `total weight ${W} kN`) + dimText(c + 20, 172, 'at the middle') + verticalDimension({ x: 450, ys: [Math.round(top), b], labels: [`${m(z)} m`] }) + dimensionLine({ y: 268, xs: [Math.round(c - w / 2), Math.round(c + w / 2)], above: [], below: '' }) + dimText(c, 294, `${m(B)} m along the wind, ${m(L)} m across`, 'middle') });
}
