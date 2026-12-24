// Exam figures: short pile pushed sideways, pile load test, packer test in rock, stones on a river bed, mixing basin, wall with two sands, crane barge, berm at the toe of a slope. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const many = (k, f) => [...Array(k + 1)].map((_, i) => f(i / k));

export function figShortPile({ D, L, e, g, q }) {
  const k = 220 / (L + e); const y = 40 + e * k; const b = 40 + (e + L) * k;
  return svgFigure({ height: 300, label: `Pile ${m(D)} m in diameter, ${m(L)} m deep in dry sand of ${g} kN/m³ and ${q} degrees, pushed sideways ${m(e)} m above the ground.`,
    body: rect('fig-soil', 40, n(y), 420, n(b + 24 - y)) + line('fig-ink', 40, n(y), 460, n(y)) + rect('fig-member', 190, 30, 28, n(b - 30)) + loadArrow(120, 40, 186, 40) + inkText(114, 45, 'H', 'end') + verticalDimension({ x: 260, ys: [40, R(y), R(b)], labels: [`${m(e)} m`, `${m(L)} m`] }) + dimText(204, 22, `${m(D)} m in diameter`, 'middle') + dimText(350, n(y + 60), 'dry sand') + dimText(350, n(y + 82), `${g} kN/m³`) + dimText(350, n(y + 104), `φ = ${q}°`) });
}

export function figPileTest({ P1, s1, P2, s2 }) {
  const [x, y] = [90, 40]; const kx = 330 / (1.15 * P2); const ky = 190 / (1.15 * s2); const a = [x + P1 * kx, y + s1 * ky]; const b = [x + P2 * kx, y + s2 * ky];
  return svgFigure({ height: 270, label: `Load test of a pile: it sinks ${m(s1)} mm under ${P1} kN and ${m(s2)} mm under ${P2} kN.`,
    body: line('fig-ink', x, y, 440, y) + line('fig-ink', x, y, x, 244) + dimText(440, y - 14, 'load', 'end') + dimText(x - 20, 262, 'settlement') + line('fig-ink', n(a[0]), n(a[1]), n(b[0]), n(b[1])) + curve('fig-guide', many(20, (t) => [x + (a[0] - x) * t, y + (a[1] - y) * (0.75 * t + 0.25 * t ** 3)])) + circle('fig-ink-fill', ...a, 5) + circle('fig-ink-fill', ...b, 5) + dimText(n(a[0] - 12), n(a[1] + 24), `${P1} kN, ${m(s1)} mm`, 'end') + dimText(n(b[0] - 16), n(b[1] + 10), `${P2} kN, ${m(s2)} mm`, 'end') });
}

export function figPacker({ p, hw, L, d }) {
  return svgFigure({ height: 300, label: `Test hole of ${d} mm in rock. A length of ${m(L)} m below a packer takes water. The gauge shows ${p} kPa and stands ${m(hw)} m above the groundwater level.`,
    body: rect('fig-wall', 60, 70, 120, 210) + rect('fig-wall', 212, 70, 120, 210) + rect('fig-water', 180, 176, 32, 94) + rect('fig-ink-fill', 180, 164, 32, 12) + line('fig-ink', 196, 44, 196, 164) + line('fig-ink', 196, 44, 120, 44) + circle('fig-member', 196, 34, 12) + dimText(216, 34, `gauge, ${p} kPa`) + dimText(112, 49, 'pump', 'end') + verticalDimension({ x: 350, ys: [44, 130], labels: [`${m(hw)} m`] }) + line('fig-guide', 60, 130, 360, 130) + dimText(66, 122, 'groundwater') + verticalDimension({ x: 350, ys: [176, 270], labels: [`${m(L)} m tested`] }) + dimText(66, 172, 'packer') + line('fig-dim', 118, 170, 178, 170) + dimText(120, 240, `hole ${d} mm`, 'middle') });
}

export function figRiverBed({ y }) {
  const b = 170;
  return svgFigure({ height: 230, label: `Wide river ${m(y)} m deep that flows over a bed of loose stones.`,
    body: rect('fig-water', 40, 50, 400, b - 50) + line('fig-ink', 40, 50, 440, 50) + [...Array(20)].map((_, i) => circle('fig-member', 50 + i * 20, b + 2, 10)).join('') + rect('fig-soil', 40, b + 12, 400, 26) + loadArrow(150, 100, 250, 100) + dimText(200, 88, 'flow', 'middle') + verticalDimension({ x: 460, ys: [50, b - 8], labels: [`${m(y)} m`] }) });
}

export function figMixBasin({ Q, t }) {
  return svgFigure({ height: 230, label: `Mixing basin with paddles. ${Q} m³ of water pass through it each day and stay ${t} minutes.`,
    body: rect('fig-water', 120, 70, 240, 120) + line('fig-ink', 120, 46, 120, 190) + line('fig-ink', 120, 190, 360, 190) + line('fig-ink', 360, 190, 360, 46) + line('fig-ink', 120, 70, 360, 70) + line('fig-ink', 240, 24, 240, 170) + [96, 126, 156].map((y) => rect('fig-ink-fill', 190, y, 100, 8)).join('') + rect('fig-member', 222, 14, 36, 22) + dimText(270, 30, 'motor') + loadArrow(40, 100, 116, 100) + loadArrow(364, 100, 440, 100) + dimText(8, 88, `${Q} m³/day`) + dimText(240, 216, `${t} minutes`, 'middle') });
}

export function figTwoSands({ H1, H2, g1, q1, g2, q2 }) {
  const k = 200 / (H1 + H2); const y = 40 + H1 * k;
  return svgFigure({ height: 280, label: `Smooth vertical wall that holds ${m(H1)} m of sand with ${g1} kN/m³ and ${q1} degrees over ${m(H2)} m of sand with ${g2} kN/m³ and ${q2} degrees.`,
    body: rect('fig-soil', 150, 40, 300, 200) + line('fig-ink', 150, 40, 450, 40) + line('fig-ink', 150, n(y), 450, n(y)) + rect('fig-wall', 124, 34, 26, 206) + ground(40, 450, 240) + verticalDimension({ x: 104, ys: [40, R(y), 240], labels: [`${m(H1)} m`, `${m(H2)} m`], side: 'left' }) + inkText(300, n((40 + y) / 2 + 5), `${g1} kN/m³, φ = ${q1}°`, 'middle') + inkText(300, n((240 + y) / 2 + 5), `${g2} kN/m³, φ = ${q2}°`, 'middle') });
}

export function figCraneBarge({ B, w, x, z }) {
  const k = Math.min(150 / B, 190 / (z + 1)); const [cx, b] = [190, 236]; const W = B * k; const tx = cx + x * k; const ty = b - z * k; const deck = b - Math.max(34, 0.18 * W);
  return svgFigure({ height: 290, label: `Barge ${m(B)} m wide with a crane that holds ${w} kN. The tip of the boom is ${m(x)} m from the center line and ${m(z)} m above the bottom of the barge.`,
    body: rect('fig-water', 30, n(b - 24), 420, 44) + rect('fig-member', n(cx - W / 2), n(deck), n(W), n(b - deck)) + rect('fig-ink-fill', cx - 12, n(deck - 20), 24, 20) + line('fig-ink', cx, n(deck - 20), n(tx), n(ty)) + line('fig-ink', n(tx), n(ty), n(tx), n(ty + 50)) + rect('fig-member', n(tx - 14), n(ty + 50), 28, 24) + inkText(n(tx + 20), n(ty + 67), `${w} kN`) + line('fig-guide', cx, 20, cx, 270) + dimensionLine({ y: 26, xs: [cx, R(tx)], above: [''], below: '' }) + dimText(n(tx + 10), 32, `${m(x)} m`) + verticalDimension({ x: 380, ys: [R(ty), b], labels: [`${m(z)} m`] }) + dimensionLine({ y: 262, xs: [R(cx - W / 2), R(cx + W / 2)], above: [''], below: '' }) + dimText(n(cx + W / 2 + 12), 268, `${m(B)} m`) });
}

export function figToeBerm({ r, a, W, d }) {
  const [ox, oy, k] = [230, 40, 190]; const A = (a * Math.PI) / 360; const c = Math.PI / 2 - 0.28; const P = (t) => [ox + k * Math.cos(t), oy + k * Math.sin(t)]; const p0 = P(c - A); const p1 = P(c + A); const top = p0[1]; const toe = p1[1]; const wx = ox + 46;
  return svgFigure({ height: 290, label: `Slip circle with a radius of ${m(r)} m and an angle of ${a} degrees at its center. The soil above it weighs ${W} kN per meter and acts ${m(d)} m from the center. A berm is planned at the toe.`,
    body: poly('fig-soil', [...many(40, (t) => P(c - A + 2 * A * t)), [p1[0] + 24, toe], [p0[0] - 60, top]]) + curve('fig-ink', many(40, (t) => P(c - A + 2 * A * t))) + line('fig-ink', n(p1[0] + 24), n(toe), n(p0[0] - 60), n(top)) + line('fig-ink', n(p0[0] - 60), n(top), 470, n(top)) + line('fig-ink', 20, n(toe), n(p1[0] + 24), n(toe)) + poly('fig-member', [[p1[0], toe], [p1[0] + 8, toe - 22], [p1[0] + 24 + 22 * ((p0[0] - 60 - p1[0] - 24) / (toe - top)), toe - 22], [p1[0] + 24, toe]]) + circle('fig-ink-fill', ox, oy, 4) + line('fig-guide', ox, oy, n(p0[0]), n(p0[1])) + line('fig-guide', ox, oy, n(p1[0]), n(p1[1])) + dimText(ox + 4, oy + 44, `${a}°`, 'middle') + dimText(n((ox + p0[0]) / 2 + 12), n((oy + p0[1]) / 2 - 8), `r = ${m(r)} m`) + loadArrow(wx, 170, wx, 212) + inkText(wx + 8, 196, 'W') + dimText(n(p1[0] - 4), n(toe - 12), 'berm', 'end') });
}
