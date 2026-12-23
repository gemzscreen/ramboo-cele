// Exam figures: soil sizes, a roller on a fill, a footing with its strain influence diagram, a ring lifted from a liquid, a diving bell,
// a wall with water behind it, a grouted anchor, a closed drum, a triaxial test and a town that grows. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const oval = (cls, x, y, a, b) => `<ellipse class="${cls}" cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}"/>`;
const water = (x1, x2, y) => line('fig-shear', n(x1), n(y), n(x2), n(y)) + line('fig-shear', n((x1 + x2) / 2 - 9), n(y + 6), n((x1 + x2) / 2 + 9), n(y + 6));
const arrow = (cls, x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1); const u = (x2 - x1) / L; const v = (y2 - y1) / L; return line(cls, n(x1), n(y1), n(x2), n(y2)) + line(cls, n(x2), n(y2), n(x2 - 9 * u + 5 * v), n(y2 - 9 * v - 5 * u)) + line(cls, n(x2), n(y2), n(x2 - 9 * u - 5 * v), n(y2 - 9 * v + 5 * u)); };

export function figSoilTexture({ p2, p05, p002 }) {
  const x = 60; const k = 4.6; const bar = (y, p, name) => rect('fig-hole', x, y, 100 * k, 26) + rect('fig-wall', x, y, n(p * k), 26) + dimText(x, y - 8, name) + inkText(x + 100 * k + 12, y + 19, `${p}%`);
  return svgFigure({ height: 232, label: `Bars for the percent of the soil finer than three sizes: ${p2} percent finer than 2 mm, ${p05} percent finer than 0.05 mm, ${p002} percent finer than 0.002 mm.`,
    body: bar(36, p2, 'finer than 2 mm') + bar(104, p05, 'finer than 0.05 mm') + bar(172, p002, 'finer than 0.002 mm') });
}

export function figAirInFill({ y, w, G }) {
  const g = 176;
  return svgFigure({ height: 236, label: `A roller on a compacted fill. The moist fill weighs ${y} kilonewtons per cubic meter and holds ${w} percent water. The grains have a specific gravity of ${G}.`,
    body: rect('fig-soil', 30, g, 540, 34) + ground(30, 570, g) + ring('fig-member', 150, g - 42, 42) + ring('fig-ink-fill', 150, g - 42, 4) + line('fig-ink', 150, g - 42, 232, g - 52) + rect('fig-member', 228, g - 96, 92, 62, 6) + rect('fig-hole', 262, g - 134, 48, 38, 4) + ring('fig-wall', 288, g - 26, 26)
      + inkText(376, 72, `γ = ${y} kN/m³`) + inkText(376, 98, `w = ${w}%`) + inkText(376, 124, `Gs = ${G}`) + dimText(300, g + 54, 'compacted clay', 'middle') });
}

export function figStrainInfluence({ B, D, q, E1, E2 }) {
  const k = 200 / (2 * B); const x = 190; const w = B * k; const b = 40 + D * k; const y1 = b + (B / 2) * k; const y2 = b + 2 * B * k; const X = 410;
  return svgFigure({ height: Math.round(y2 + 46), label: `Square footing ${m(B)} m wide with its base ${m(D)} m deep. Beside it the influence diagram goes from zero at the base to 0.6 at half the width and back to zero at two widths.`,
    body: rect('fig-soil', 30, 40, 540, n(y2 + 14 - 40)) + rect('fig-hole', n(x - w / 2), 40, n(w), n(b - 40)) + ground(30, x - w / 2, 40) + ground(x + w / 2, 570, 40) + rect('fig-wall', n(x - w / 2), n(b - 12), n(w), 12) + rect('fig-wall', n(x - 9), 22, 18, n(b - 34)) + inkText(x + 18, 24, `q = ${q} kPa`)
      + poly('fig-member', [[X, b], [X + 110, y1], [X, y2]]) + line('fig-guide', n(x - w / 2), n(y1), n(X + 110), n(y1)) + line('fig-guide', n(x - w / 2), n(y2), n(X), n(y2)) + inkText(X + 120, n(y1 + 5), '0.6') + inkText(X + 14, n(b - 8), 'Iz')
      + inkText(x, n((b + y1) / 2 + 5), `E = ${E1} MPa`, 'middle') + inkText(x, n((y1 + y2) / 2 + 5), `E = ${E2} MPa`, 'middle') + verticalDimension({ x: 66, ys: [40, b], labels: [`${m(D)} m`] }) + dimensionLine({ y: y2 + 26, xs: [x - w / 2, x + w / 2], above: [], below: '' }) + dimText(n(x + w / 2 + 14), n(y2 + 31), `B = ${m(B)} m`) });
}

export function figRingPull({ D, m: mass, F, d }) {
  const s = 168; const x = 170;
  return svgFigure({ height: 262, label: `A wire ring ${D} mm in diameter hangs from a balance and pulls a film out of a dish of liquid. Beside it a glass tube ${d} mm in bore stands in the second liquid.`,
    body: rect('fig-water', 60, s, 220, 50) + line('fig-ink', 60, s - 16, 60, s + 50) + line('fig-ink', 280, s - 16, 280, s + 50) + line('fig-ink', 60, s + 50, 280, s + 50) + poly('fig-water', [[x - 66, s], [x - 58, 132], [x - 54, 132], [x - 48, s]]) + poly('fig-water', [[x + 48, s], [x + 54, 132], [x + 58, 132], [x + 66, s]]) + oval('fig-hole', x, 130, 60, 11) + oval('fig-hole', x, 130, 52, 7) + line('fig-ink', x - 56, 128, x, 78) + line('fig-ink', x + 56, 128, x, 78) + rect('fig-member', x - 30, 34, 60, 26, 4) + line('fig-ink', x, 60, x, 78) + inkText(x + 40, 53, `${F} mN`)
      + dimText(x, 244, `ring ${D} mm, ${mass} g`, 'middle') + rect('fig-water', 390, s, 150, 50) + line('fig-ink', 390, s - 16, 390, s + 50) + line('fig-ink', 540, s - 16, 540, s + 50) + line('fig-ink', 390, s + 50, 540, s + 50) + rect('fig-water', 459, 104, 12, 90) + line('fig-ink', 459, 60, 459, 196) + line('fig-ink', 471, 60, 471, 196) + dimText(484, 74, `bore ${d} mm`) + dimText(465, 244, 'second liquid', 'middle') });
}

export function figDivingBell({ H, d, A }) {
  const s = 44; const rim = 232; const k = Math.min(130, Math.max(70, (H / d) * 188)); const t = rim - k; const x = 230; const w = 150;
  return svgFigure({ height: 282, label: `A bell open below, ${m(H)} m high inside, hangs in the sea with its lower rim ${m(d)} m below the surface. Not to scale.`,
    body: rect('fig-water', 30, s, 540, 212) + water(30, 200, s) + rect('fig-hole', x, n(t), w, n(k - 24)) + line('fig-member', x, n(t), x, rim) + line('fig-member', x + w, n(t), x + w, rim) + line('fig-member', x, n(t), x + w, n(t)) + line('fig-shear', x, rim - 24, x + w, rim - 24) + line('fig-ink', x + w / 2, 16, x + w / 2, n(t)) + inkText(x + w / 2, n(t + (k - 24) / 2 + 5), 'air', 'middle')
      + verticalDimension({ x: x + w + 40, ys: [t, rim], labels: [`${m(H)} m`] }) + verticalDimension({ x: 500, ys: [s, rim], labels: [`${m(d)} m`] }) + line('fig-guide', x + w, rim, 508, rim) + dimText(40, 240, `plan area ${m(A)} m²`) + dimText(40, 274, 'not to scale') });
}

export function figFloodedWall({ H, y, ys, q, z }) {
  const t = 40; const k = 196 / H; const b = t + 196; const w = t + z * k; const x = 200;
  return svgFigure({ height: 278, label: `Wall ${m(H)} m high with level sand behind it. In the third case the water stands ${m(z)} m below the top.`,
    body: rect('fig-soil', x, t, 370, 196) + rect('fig-water', x, n(w), 370, n(b - w)) + ground(x, 570, t) + rect('fig-wall', x - 26, t - 8, 26, 204) + ground(30, x - 26, b) + water(x + 200, x + 370, w) + verticalDimension({ x: 90, ys: [t, b], labels: [`${m(H)} m`] }) + verticalDimension({ x: 340, ys: [t, w], labels: [`${m(z)} m`] })
      + (w - t > 44 ? inkText(x + 20, n((t + w) / 2 + 5), `${y} kN/m³`) : inkText(x + 20, 26, `moist ${y} kN/m³`)) + inkText(x + 20, n((w + b) / 2 + 5), `saturated ${ys} kN/m³`) + dimText(x + 20, b + 26, `φ = ${q}°`) });
}

export function figGroundAnchor({ h, a, Lf, Lb, d }) {
  const A = (a * Math.PI) / 180; const L = Lf + Lb; const k = Math.min(400 / (L * Math.cos(A)), 210 / (h + L * Math.sin(A))); const t = 40; const x = 110; const y = t + h * k; const P = (s) => [x + s * k * Math.cos(A), y + s * k * Math.sin(A)]; const [fx, fy] = P(Lf); const [ex, ey] = P(L); const u = [-7 * Math.sin(A), 7 * Math.cos(A)]; const b = Math.max(ey + 26, y + 60);
  return svgFigure({ height: Math.round(b + 22), label: `Anchor from a point ${m(h)} m below the top of a wall, ${a} degrees below the level, ${m(Lf)} m free and ${m(Lb)} m grouted. The hole is ${d} mm in diameter.`,
    body: rect('fig-soil', x, t, 460, n(b - t)) + ground(x, 570, t) + rect('fig-wall', x - 14, t - 6, 14, n(b - t + 6)) + line('fig-ink', x, n(y), n(fx), n(fy)) + poly('fig-wall', [[fx + u[0], fy + u[1]], [ex + u[0], ey + u[1]], [ex - u[0], ey - u[1]], [fx - u[0], fy - u[1]]]) + line('fig-guide', x, n(y), n(x + 120), n(y)) + dimText(n(x + 126), n(y + 5), `${a}°`) + rect('fig-member', x - 26, n(y - 10), 12, 20)
      + verticalDimension({ x: 22, ys: [t, y], labels: [`${m(h)} m`] }) + inkText(n((x + fx) / 2 - 8), n((y + fy) / 2 + 30), `${m(Lf)} m`, 'end') + inkText(n((fx + ex) / 2 - 8), n((fy + ey) / 2 + 34), `${m(Lb)} m`, 'end') });
}

export function figFullDrumSpin({ D, H, N }) {
  const k = Math.min(210 / D, 170 / H); const w = D * k; const h = H * k; const x = 290; const t = 66; const b = t + h;
  return svgFigure({ height: Math.round(b + 52), label: `A closed round tank ${m(D)} m in diameter and ${m(H)} m high, full of water, turns about its upright axis at ${N} rpm.`,
    body: rect('fig-water', n(x - w / 2), t, n(w), n(h)) + line('fig-ink', n(x - w / 2), t, n(x + w / 2), t) + line('fig-ink', n(x - w / 2), n(b), n(x + w / 2), n(b)) + line('fig-ink', n(x - w / 2), t, n(x - w / 2), n(b)) + line('fig-ink', n(x + w / 2), t, n(x + w / 2), n(b)) + line('fig-guide', x, 24, x, n(b + 14)) + ring('fig-ink-fill', x, t, 4) + inkText(x + 12, 36, `${N} rpm`) + dimText(x - 12, 52, 'p = 0', 'end')
      + verticalDimension({ x: Math.round(x + w / 2 + 36), ys: [t, b], labels: [`${m(H)} m`] }) + dimensionLine({ y: b + 26, xs: [x - w / 2, x + w / 2], above: [], below: '' }) + dimText(n(x + w / 2 + 14), n(b + 31), `${m(D)} m`) });
}

export function figPoreAtFailure({ s3, q, A }) {
  const x = 210; const t = 78;
  return svgFigure({ height: 262, label: `Clay specimen in a triaxial cell with a cell pressure of ${s3} kPa. The drain is closed and the piston pushes until it fails.`,
    body: rect('fig-hole', x, t, 90, 140) + arrow('fig-ink', x + 45, 22, x + 45, t - 4) + rect('fig-wall', x - 6, t, 102, 10) + rect('fig-wall', x - 6, t + 130, 102, 10) + [30, 65, 100].map((y) => arrow('fig-ink', x - 66, t + y, x - 8, t + y) + arrow('fig-ink', x + 156, t + y, x + 98, t + y)).join('') + inkText(x - 74, t + 70, `${s3} kPa`, 'end') + inkText(x + 60, 36, 'added stress') + inkText(x + 45, t + 76, 'clay', 'middle') + line('fig-ink', x + 45, t + 140, x + 45, t + 160) + dimText(x + 45, t + 178, 'drain closed, pore pressure measured', 'middle')
      + inkText(410, t + 60, `φ′ = ${q}°`) + inkText(410, t + 86, `A at failure = ${A}`) });
}

export function figChlorineTown({ P1, P2, n: gap, m: more }) {
  const X = (y) => 90 + (430 * y) / (gap + more); const k = 120 / (P2 + ((P2 - P1) * more) / gap); const Y = (p) => 196 - p * k; const c = (p) => String(p).replace(/\B(?=(\d{3})+$)/g, ','); const x2 = X(gap);
  return svgFigure({ height: 258, label: `Line of population against time: ${c(P1)} at the first census, ${c(P2)} after ${gap} years, and the forecast ${more} years later.`,
    body: line('fig-ink', 90, 40, 90, 196) + line('fig-ink', 90, 196, 550, 196) + line('fig-shear', 90, n(Y(P1)), n(x2), n(Y(P2))) + line('fig-guide', n(x2), n(Y(P2)), 520, n(Y(P2 + ((P2 - P1) * more) / gap))) + line('fig-guide', n(x2), n(Y(P2)), n(x2), 196) + line('fig-guide', 520, n(Y(P2 + ((P2 - P1) * more) / gap)), 520, 196) + ring('fig-ink-fill', 90, Y(P1), 5) + ring('fig-ink-fill', x2, Y(P2), 5) + inkText(102, n(Y(P1) + 24), c(P1)) + inkText(n(x2 + 8), n(Y(P2) + 24), c(P2)) + inkText(520, n(Y(P2 + ((P2 - P1) * more) / gap) - 12), '?', 'middle')
      + dimensionLine({ y: 216, xs: [90, x2, 520], above: [], below: '' }) + dimText(n((90 + x2) / 2), 242, `${gap} years`, 'middle') + dimText(n((x2 + 520) / 2), 242, `${more} years`, 'middle') });
}
