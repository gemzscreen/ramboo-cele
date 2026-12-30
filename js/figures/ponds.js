// Exam figures: gauge above a pipe, closed box with a thin riser, dam with a line of drains, boards on a dam crest, conical tank that drains, pipe that widens suddenly, pond that empties through a pipe, tide gate. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;

export function figHighGauge({ z, p, c }) {
  return svgFigure({ height: 246, label: `Water pipe with a thin line that leads up to a pressure gauge ${m(z)} m above the axis of the pipe. The gauge shows ${p} kPa. Later air fills the upper ${m(c)} m of the line.`,
    body: rect('fig-water', 40, 176, 400, 40) + line('fig-line-ink', 40, 176, 440, 176) + line('fig-line-ink', 40, 216, 440, 216) + rect('fig-water', 206, 74, 8, 102) + line('fig-ink', 206, 74, 206, 176) + line('fig-ink', 214, 74, 214, 176) + `<circle class="fig-member" cx="210" cy="52" r="24"/>` + line('fig-ink', 210, 52, 224, 38) + dimText(248, 44, `${p} kPa`) + line('fig-guide', 240, 56, 372, 56) + line('fig-guide', 60, 196, 430, 196) + verticalDimension({ x: 360, ys: [56, 196], labels: [`${m(z)} m`] }) + dimText(120, 236, 'pipe', 'middle') });
}

export function figRiserBox({ L, B, c, h, G }) {
  const [x, w, t, f] = [90, 230, 150, 210];
  return svgFigure({ height: 282, label: `Closed steel box, ${m(L)} m by ${m(B)} m and ${m(c)} m high, full of water. A thin open pipe on its roof holds water up to ${m(h)} m above the roof. The box itself weighs ${G} kN.`,
    body: rect('fig-water', x, t, w, f - t) + rect('fig-hole-open', x, t, w, f - t) + rect('fig-water', 198, 44, 8, t - 44) + line('fig-line-ink', 197, 30, 197, t) + line('fig-line-ink', 207, 30, 207, t) + rect('fig-wall', 60, f, 290, 12) + line('fig-guide', 210, 44, 400, 44) + line('fig-guide', x + w, t, 400, t) + verticalDimension({ x: 390, ys: [44, t, f], labels: [`${m(h)} m`, `${m(c)} m`] }) + dimensionLine({ y: f + 34, xs: [x, x + w], above: [], below: `${m(L)} m (and ${m(B)} m wide)` }) + dimText(150, 186, 'water', 'middle') + dimText(90, 132, `box ${G} kN`) });
}

export function figDrainedDam({ H, B, d, W }) {
  const [x, f, t] = [170, 200, 40]; const w = 190; const q = R(x + (w * d) / B);
  return svgFigure({ height: 292, label: `Concrete dam with a base of ${m(B)} m and water ${m(H)} m deep on its left side. A line of drains lies ${m(d)} m from the heel. One meter of the dam weighs ${W} kN.`,
    body: rect('fig-water', 40, t, x - 40, f - t) + line('fig-line-ink', 40, t, x, t) + poly('fig-member', [[x, t - 10], [x + 40, t - 10], [x + 40, t + 30], [x + w, f], [x, f]]) + rect('fig-soil', 30, f, 440, 40) + line('fig-ink', 30, f, 470, f) + line('fig-tendon', q, f - 26, q, f + 38) + `<circle class="fig-hole" cx="${q}" cy="${f - 30}" r="7"/>` + dimText(q + 14, f - 14, 'drains') + verticalDimension({ x: 78, ys: [t, f], labels: [`${m(H)} m`] }) + dimText(x + 90, t + 24, `${W} kN per meter`) + dimensionLine({ y: f + 74, xs: [x, q, x + w], above: [`${m(d)} m`], below: '' }) + dimText(x + w + 12, f + 79, `base ${m(B)} m`) });
}

export function figCrestBoards({ y, s }) {
  return svgFigure({ height: 252, label: `Boards ${m(y)} m high on the crest of a dam, held by upright steel pipes ${m(s)} m apart. The water stands at the top of the boards.`,
    body: poly('fig-member', [[130, 150], [230, 150], [270, 230], [130, 230]]) + rect('fig-water', 30, 60, 100, 170) + poly('fig-water', [[130, 60], [170, 60], [170, 150], [130, 150]]) + line('fig-line-ink', 30, 60, 170, 60) + rect('fig-wall', 170, 60, 7, 90) + rect('fig-ink-fill', 177, 54, 6, 130) + verticalDimension({ x: 216, ys: [60, 150], labels: [''] }) + dimText(224, 100, `${m(y)} m`) + dimText(190, 212, 'dam', 'middle') + rect('fig-wall', 320, 60, 150, 90) + [335, 395, 455].map((x) => rect('fig-ink-fill', x - 3, 54, 6, 120)).join('') + rect('fig-member', 310, 150, 170, 50) + dimensionLine({ y: 222, xs: [335, 395], above: [], below: `${m(s)} m` }) + dimText(395, 40, 'from the dry side', 'middle') });
}

export function figConeDrain({ R: r, H, d }) {
  const [x, t] = [200, 50]; const k = Math.min(160 / H, 130 / r); const b = t + H * k; const w = r * k;
  return svgFigure({ height: R(b + 48), label: `Conical tank with its point down, ${m(H)} m deep, with a radius of ${m(r)} m at the water surface. A round hole of ${d} mm is at the bottom.`,
    body: poly('fig-water', [[x - w, t], [x + w, t], [x, b]]) + curve('fig-line-ink', [[x - w * 1.08, t - 0.08 * H * k], [x - 4, b]]) + curve('fig-line-ink', [[x + w * 1.08, t - 0.08 * H * k], [x + 4, b]]) + line('fig-ink', n(x - w), t, n(x + w), t) + loadArrow(x, b + 6, x, b + 36) + dimText(x + 14, n(b + 24), `hole ${d} mm`) + dimensionLine({ y: 24, xs: [x, R(x + w)], above: [], below: '' }) + dimText(n(x + w + 12), 28, `${m(r)} m`) + verticalDimension({ x: 380, ys: [t, R(b)], labels: [`${m(H)} m`] }) + line('fig-guide', n(x + w), t, 390, t) });
}

export function figSuddenWide({ a, b, Q, p }) {
  const c = 100; const [u, v] = [Math.max(16, (60 * a) / b), 60];
  return svgFigure({ height: 224, label: `Level pipe that widens suddenly from ${a} mm to ${b} mm. The flow is ${Q} L/s. The pressure before the widening is ${p} kPa.`,
    body: rect('fig-water', 30, n(c - u), 190, n(2 * u)) + rect('fig-water', 220, c - v, 250, 2 * v) + curve('fig-line-ink', [[30, c - u], [220, c - u], [220, c - v], [470, c - v]]) + curve('fig-line-ink', [[30, c + u], [220, c + u], [220, c + v], [470, c + v]]) + loadArrow(60, c, 120, c) + inkText(170, c + 5, '1', 'middle') + inkText(420, c + 5, '2', 'middle') + dimText(120, 188, `${a} mm, ${p} kPa`, 'middle') + dimText(350, 188, `${b} mm`, 'middle') + dimText(250, 214, `flow ${Q} L/s`, 'middle') });
}

export function figPondPipe({ L, D, h, k }) {
  return svgFigure({ height: 256, label: `Pond that empties through a pipe of ${L} m and ${D} mm, which ends in the open air. The water stands ${m(h)} m above the end of the pipe at first and shall fall to ${m(k)} m above it.`,
    body: poly('fig-water', [[30, 60], [190, 60], [190, 140], [30, 140]]) + curve('fig-line-ink', [[30, 40], [30, 140], [190, 140], [190, 40]]) + poly('fig-member', [[190, 124], [400, 196], [400, 208], [190, 136]]) + loadArrow(404, 204, 432, 224) + line('fig-ink', 30, 60, 190, 60) + line('fig-guide', 36, 100, 340, 100) + line('fig-guide', 194, 60, 470, 60) + line('fig-guide', 410, 202, 470, 202) + verticalDimension({ x: 460, ys: [60, 202], labels: [''] }) + dimText(454, 112, `${m(h)} m`, 'end') + dimText(108, 88, 'pond', 'middle') + dimText(230, 212, `pipe ${L} m, ${D} mm`, 'middle') + verticalDimension({ x: 330, ys: [100, 202], labels: [''] }) + dimText(324, 138, `${m(k)} m`, 'end') });
}

export function figTideGate({ H, y, s }) {
  const [f, t] = [214, 44]; const k = (f - t) / H; const [a, b] = [R(f - y * k), R(f - s * k)];
  return svgFigure({ height: 280, label: `Upright gate ${m(H)} m high that hangs from a hinge at its top. Fresh water stands ${m(y)} m deep on the river side, salt water ${m(s)} m deep on the sea side.`,
    body: rect('fig-water', 50, a, 196, f - a) + rect('fig-pipe-fill', 254, b, 196, f - b) + line('fig-ink', 50, a, 246, a) + line('fig-ink', 254, b, 450, b) + rect('fig-ink-fill', 246, t, 8, f - t) + `<circle class="fig-hole" cx="250" cy="${t}" r="8"/>` + inkText(266, t + 2, 'hinge') + rect('fig-wall', 40, f, 420, 12) + rect('fig-ink-fill', 234, f - 12, 12, 12) + dimText(148, 246, 'river, fresh', 'middle') + dimText(350, 246, 'sea, salt', 'middle') + verticalDimension({ x: 84, ys: [a, f], labels: [`${m(y)} m`] }) + verticalDimension({ x: 408, ys: [b, f], labels: [''] }) + dimText(400, n((b + f) / 2), `${m(s)} m`, 'end') + dimText(250, 266, `gate ${m(H)} m high`, 'middle') });
}
