// Exam figures: three-hinged frame, strain gauges, bolted bracket, column on a footing, block and spring, floating box, pump at two speeds,
// plain gravity wall, roof with a rain tank, long strip load. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const level = (x1, x2, y) => line('fig-thin', x1, y, x2, y) + poly('fig-ink-fill', [[(x1 + x2) / 2 - 6, y - 10], [(x1 + x2) / 2 + 6, y - 10], [(x1 + x2) / 2, y - 1]]);
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const flow = (x1, x2, y) => line('fig-ink', x1, y, x2 - 8, y) + poly('fig-ink-fill', [[x2 - 9, y - 5], [x2 - 9, y + 5], [x2, y]]);


export function figHingedFrame({ L, h, w, P }) {
  const x1 = 170; const x2 = 430; const t = 90; const g = 230; const c = (x1 + x2) / 2;
  return svgFigure({ height: 296, label: `Rectangular frame of ${m(L)} m span and ${m(h)} m height with hinges at both feet and in the middle of the beam. The beam carries ${w} kN/m and ${P} kN pushes at the top of the left column.`,
    body: line('fig-line-ink', x1, g, x1, t) + line('fig-line-ink', x1, t, x2, t) + line('fig-line-ink', x2, t, x2, g) + [[x1, g], [x2, g], [c, t]].map(([x, y]) => `<circle class="fig-hole" cx="${x}" cy="${y}" r="6"/>`).join('') + ground(x1 - 30, x1 + 30, g + 7) + ground(x2 - 30, x2 + 30, g + 7) + [0, 1, 2, 3, 4, 5, 6].map((i) => loadArrow(x1 + (i * (x2 - x1)) / 6, 50, x1 + (i * (x2 - x1)) / 6, 82)).join('') + line('fig-ink', x1, 50, x2, 50) + inkText(c, 38, `${w} kN/m`, 'middle') + loadArrow(86, t, x1 - 6, t) + inkText(84, t - 14, `${P} kN`) + dimText(x1 - 14, g - 4, 'A', 'end') + dimText(x2 + 14, g - 4, 'B') + dimText(c, t + 26, 'C', 'middle') + verticalDimension({ x: 490, ys: [t, g], labels: [`${m(h)} m`] }) + dimensionLine({ y: 264, xs: [x1, c, x2], above: [], below: '' }) + dimText(c, 288, `${m(L)} m, C in the middle`, 'middle') });
}

export function figRosette({ a, b, c }) {
  const x = 230; const y = 190; const s = Math.SQRT1_2; const strip = (q, r1, r2) => { const [u, v] = [Math.cos(q), -Math.sin(q)]; const [p, w] = [-v * 9, u * 9]; return poly('fig-wall', [[x + u * r1 + p, y + v * r1 + w], [x + u * r2 + p, y + v * r2 + w], [x + u * r2 - p, y + v * r2 - w], [x + u * r1 - p, y + v * r1 - w]]); }; const f = (e) => String(e).replace('-', '−');
  return svgFigure({ height: 250, label: `Three strain gauges on a steel surface: along x ${a}, at 45 degrees ${b} and along y ${c} millionths.`,
    body: rect('fig-member', 150, 24, 230, 206) + line('fig-guide', x, y, x + 140, y) + line('fig-guide', x, y, x, 34) + line('fig-guide', x, y, x + 110, y - 110) + strip(0, 40, 116) + strip(Math.PI / 4, 40, 116) + strip(Math.PI / 2, 40, 116) + dimText(x + 128, y + 24, 'x', 'middle') + dimText(x - 16, 46, 'y', 'middle') + dimText(x + 92, y - 34, '45°') + inkText(400, y + 5, `${f(a)} × 10⁻⁶`) + inkText(400, 110, `${f(b)} × 10⁻⁶`) + line('fig-guide', 316, 105, 394, 105) + inkText(140, 104, `${f(c)} × 10⁻⁶`, 'end') });
}

export function figBracketBolts({ P, N }) {
  return svgFigure({ height: 260, label: `Bracket bolted to the flange of a column. A factored force of ${P} kN acts down along the flange and ${N} kN pulls away from the column.`,
    body: rect('fig-member', 190, 20, 18, 220) + rect('fig-member', 208, 20, 60, 220) + rect('fig-member', 268, 20, 18, 220) + rect('fig-member', 286, 70, 16, 120) + poly('fig-member', [[302, 80], [390, 80], [390, 130], [302, 180]]) + [92, 128, 164].map((y) => rect('fig-ink-fill', 258, y - 4, 54, 8)).join('') + loadArrow(346, 20, 346, 76) + inkText(358, 40, `${P} kN`) + loadArrow(394, 105, 466, 105) + inkText(430, 92, `${N} kN`, 'middle') + dimText(238, 254, 'column', 'middle') + dimText(320, 214, 'one slip plane') + line('fig-guide', 287, 178, 318, 206) });
}

export function figColumnFooting({ c, B, h, fc, ff, P }) {
  const k = 300 / B; const w = B * k; const x = 290; const t = 110; const d = h * k; const e = (c * k) / 2;
  return svgFigure({ height: Math.round(t + d + 62), label: `Square column of ${c} mm with ${fc} MPa concrete on a square footing of ${B} mm, ${h} mm deep, with ${ff} MPa concrete, under a factored load of ${P} kN.`,
    body: rect('fig-member', n(x - w / 2), t, n(w), n(d)) + rect('fig-member', n(x - e), 40, n(2 * e), t - 40) + loadArrow(x, 2, x, 38) + inkText(x + 14, 24, `${P.toLocaleString('en-US')} kN`) + dimText(n(x - e - 12), 74, `${c} mm, ${fc} MPa`, 'end') + dimText(n(x + e + 12), 100, `footing ${ff} MPa`) + verticalDimension({ x: 460, ys: [t, t + d], labels: [`${h} mm`] }) + dimensionLine({ y: Math.round(t + d + 26), xs: [x - w / 2, x + w / 2], above: [], below: `${B.toLocaleString('en-US')} mm` }) });
}

export function figSpringStop({ m: M, a, d }) {
  const q = (a * Math.PI) / 180; const C = Math.cos(q); const S = Math.sin(q); const g = 60 + 330 * S; const x0 = 110; const P = (s, up) => [x0 + s * C - up * S, g - s * S - up * C]; const at = (s, up) => P(s, up).map(n); const zig = Array.from({ length: 9 }, (_, i) => P(16 + i * 9, i % 2 ? 24 : 8));
  const box = [[250, 0], [306, 0], [306, 34], [250, 34]].map(([s, u]) => P(s, u));
  return svgFigure({ height: Math.round(g + 34), label: `Block of ${M} kg at rest on an incline of ${a} degrees, ${m(d)} m from the free end of a spring.`,
    body: poly('fig-wall', [P(0, 0), P(370, 0), [P(370, 0)[0], g]]) + `<polyline class="fig-line-ink fig-open" points="${zig.map((p) => p.map(n).join(',')).join(' ')}"/>` + line('fig-line-ink', ...at(10, 0), ...at(10, 36)) + line('fig-line-ink', ...at(90, 2), ...at(90, 32)) + poly('fig-member', box) + line('fig-dim', ...at(90, 50), ...at(250, 50)) + line('fig-dim', ...at(90, 42), ...at(90, 58)) + line('fig-dim', ...at(250, 42), ...at(250, 58)) + dimText(...at(176, 66), `${m(d)} m`, 'end') + inkText(...at(285, 52), `${M} kg`, 'end') + inkText(n(x0 + 64), n(g - 8), `${a}°`) });
}

export function figBoxCaisson({ L, B, H, t, s, D }) {
  const k = 160 / H; const w = Math.min(300, B * k); const x = 290; const g = 230; const top = g - H * k; const lv = g - D * k; const q = w / B;
  return svgFigure({ height: 290, label: `Open concrete box ${m(L)} m long, ${m(B)} m wide and ${m(H)} m high outside, with walls of ${m(t)} m and a bottom of ${m(s)} m, set on the sea bed in ${m(D)} m of water.`,
    body: rect('fig-water', 60, n(lv), 460, n(g - lv)) + level(80, 130, n(lv) * 1) + rect('fig-member', n(x - w / 2), n(top), n(w), n(H * k)) + rect('fig-hole', n(x - w / 2 + t * q), n(top), n(w - 2 * t * q), n((H - s) * k)) + line('fig-line-ink', 60, g, 520, g) + verticalDimension({ x: n(x + w / 2 + 26) * 1, ys: [top, g], labels: [`${m(H)} m`] }) + verticalDimension({ x: 90, ys: [lv, g], labels: [`${m(D)} m`] }) + dimensionLine({ y: 252, xs: [x - w / 2, x + w / 2], above: [], below: `${m(B)} m` }) + dimText(x, n(top + 40), `${m(L)} m long`, 'middle') });
}

export function figPumpDial({ N1, N2, Q, H }) {
  return svgFigure({ height: 200, label: `Pump at ${N1} rpm that delivers ${Q} L/s against ${H} m of head, to be run at ${N2} rpm.`,
    body: line('fig-line-ink', 60, 140, 200, 140) + ring('fig-member', 240, 130, 42) + ring('fig-hole', 240, 130, 12) + poly('fig-member', [[240, 88], [282, 88], [282, 40], [252, 40], [252, 88]]) + flow(80, 150, 124) + rect('fig-member', 330, 106, 90, 50) + line('fig-line-ink', 282, 130, 330, 130) + inkText(375, 136, 'motor', 'middle') + dimText(300, 58, `${Q} L/s, ${H} m at ${N1.toLocaleString('en-US')} rpm`) + dimText(300, 82, `next: ${N2.toLocaleString('en-US')} rpm`) + ground(180, 440, 176) });
}

export function figPlainWall({ H, a, b, g: unit, f }) {
  const k = Math.min(170 / H, 60); const x = 220; const g = 230; const t = g - H * k;
  return svgFigure({ height: 290, label: `Concrete gravity wall ${m(H)} m high, ${m(a)} m wide at the top and ${m(b)} m at the base, with a vertical back. The backfill is dry sand of ${unit} kN/m³ with a friction angle of ${f} degrees.`,
    body: rect('fig-wall', n(x + b * k), n(t), n(540 - x - b * k), n(g - t)) + poly('fig-member', [[x, g], [x + (b - a) * k, t], [x + b * k, t], [x + b * k, g]]) + ground(80, x, g) + line('fig-line-ink', x, g, 540, g) + verticalDimension({ x: 130, ys: [t, g], labels: [`${m(H)} m`], side: 'left' }) + dimText(n(x + (b - a / 2) * k), n(t - 14), `${m(a)} m`, 'middle') + dimensionLine({ y: 254, xs: [x, x + b * k], above: [], below: `${m(b)} m` }) + inkText(n(x + b * k + 24), 150, `${m(unit)} kN/m³`) + inkText(n(x + b * k + 24), 176, `φ = ${f}°`) + dimText(x - 8, g - 10, 'toe', 'end') });
}

export function figRainRoof({ A, R, n: people }) {
  return svgFigure({ height: 230, label: `School roof of ${A} square meters, seen from above, that catches ${R} mm of rain for ${people} people and leads it to a tank.`,
    body: ground(90, 540, 200) + rect('fig-member', 130, 110, 230, 90) + poly('fig-wall', [[110, 110], [245, 50], [380, 110]]) + line('fig-line-ink', 380, 110, 420, 110) + line('fig-line-ink', 420, 110, 420, 140) + rect('fig-water', 400, 160, 90, 40) + line('fig-line-ink', 400, 134, 400, 200) + line('fig-line-ink', 490, 134, 490, 200) + [150, 200, 290, 340].map((x) => line('fig-dim', x, 20, x - 8, 42)).join('') + inkText(245, 34, `${R.toLocaleString('en-US')} mm`, 'middle') + dimText(245, 98, `${A} m²`, 'middle') + dimText(245, 160, `${people} people`, 'middle') + dimText(445, 124, 'tank') });
}

export function figLongStrip({ q, B, z }) {
  const x = 290; const k = Math.min(200 / B, 130 / z); const w = B * k; const g = 80; const y = g + z * k;
  return svgFigure({ height: Math.round(y + 82), label: `Long strip ${m(B)} m wide with a uniform pressure of ${q} kPa on the ground. Point M is ${m(z)} m below the center line and point E is ${m(z)} m below an edge.`,
    body: rect('fig-wall', 90, g, 400, n(z * k + 40)) + line('fig-line-ink', 90, g, 490, g) + [0, 1, 2, 3, 4, 5].map((i) => loadArrow(Math.round(x - w / 2 + (i * w) / 5), 42, Math.round(x - w / 2 + (i * w) / 5), g - 2)).join('') + line('fig-ink', n(x - w / 2), 42, n(x + w / 2), 42) + inkText(x, 30, `${q} kPa`, 'middle') + line('fig-guide', x, g, x, n(y)) + line('fig-guide', n(x + w / 2), g, n(x + w / 2), n(y)) + dot(x, y) + dot(x + w / 2, y) + inkText(x - 10, n(y + 5), 'M', 'end') + inkText(n(x + w / 2 + 10), n(y + 5), 'E') + verticalDimension({ x: 116, ys: [g, y], labels: [`${m(z)} m`] }) + line('fig-guide', 116, n(y), x - 28, n(y)) + dimensionLine({ y: Math.round(y + 24 > g + z * k + 44 ? y + 24 : y + 46), xs: [x - w / 2, x + w / 2], above: [], below: `${m(B)} m` }) });
}
