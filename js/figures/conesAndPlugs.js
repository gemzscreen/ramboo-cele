// Exam figures: tank with a conical bottom, sloping flap, plug in a tunnel, buttress dam, pipe between two tanks, riser that narrows, sample with its drain closed, wet clay with dry sand. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;

export function figConeTank({ D, d, H, h }) {
  const [x, y] = [230, 62]; const k = Math.min(190 / (H + h), 260 / D); const p = (D * k) / 2; const q = Math.max(7, (d * k) / 2); const [a, b] = [y + H * k, y + (H + h) * k];
  return svgFigure({ height: R(b + 66), label: `Round tank with a conical bottom. The upright part has a diameter of ${m(D)} m and holds ${m(H)} m of water. The cone below it is ${m(h)} m high and narrows to an outlet of ${m(d)} m.`,
    body: poly('fig-water', [[x - p, y], [x + p, y], [x + p, a], [x + q, b], [x - q, b], [x - p, a]]) + curve('fig-line-ink', [[x - p, y - 16], [x - p, a], [x - q, b]]) + curve('fig-line-ink', [[x + p, y - 16], [x + p, a], [x + q, b]]) + line('fig-line-ink', n(x - q), n(b), n(x + q), n(b)) + line('fig-ink', n(x - p), y, n(x + p), y) + dimensionLine({ y: y - 28, xs: [R(x - p), R(x + p)], above: [`${m(D)} m`], below: '' }) + verticalDimension({ x: R(x + p + 28), ys: [y, R(a), R(b)], labels: [`${m(H)} m`, `${m(h)} m`] }) + dimText(x + 24, n(b + 24), `outlet ${m(d)} m`) + dimText(x, n(a - 10), 'water', 'middle') });
}

export function figWeightFlap({ L, t, y }) {
  const [x, f] = [170, 220]; const a = (t * Math.PI) / 180; const k = 160 / L; const [hx, hy] = [x + L * k * Math.cos(a), f - L * k * Math.sin(a)]; const s = f - y * k; const sx = x + (f - s) / Math.tan(a);
  return svgFigure({ height: 268, label: `Flat gate ${m(L)} m long that slopes at ${t}° and hangs from a hinge at its upper edge. Water stands ${m(y)} m deep on its right side, under the sloping face.`,
    body: poly('fig-water', [[450, s], [sx, s], [x, f], [450, f]]) + line('fig-ink', n(sx), n(s), 450, n(s)) + rect('fig-wall', 30, f, 440, 14) + `<line class="fig-line-ink" x1="${x}" y1="${f}" x2="${n(hx)}" y2="${n(hy)}" stroke-width="7"/>` + `<circle class="fig-hole" cx="${n(hx)}" cy="${n(hy)}" r="7"/>` + inkText(n(hx + 14), n(hy + 4), 'hinge') + dimText(n((x + hx) / 2 - 14), n((f + hy) / 2 - 4), `${m(L)} m`, 'end') + dimText(x + 34, f - 8, `${t}°`) + verticalDimension({ x: 400, ys: [R(s), f], labels: [`${m(y)} m`] }) + dimText(x, f + 34, 'seat', 'middle') });
}

export function figTunnelPlug({ D, H }) {
  const [x, c] = [250, 176]; const r = 44;
  return svgFigure({ height: 256, label: `Round tunnel with a diameter of ${m(D)} m, closed by a concrete plug. The water in a shaft stands ${m(H)} m above the axis of the tunnel.`,
    body: rect('fig-soil', 20, 60, 460, 184) + rect('fig-water', 60, 34, 40, c - r - 34) + rect('fig-water', 60, c - r, x - 60, 2 * r) + rect('fig-hole', x, c - r, 230, 2 * r) + rect('fig-member', x, c - r, 90, 2 * r) + line('fig-line-ink', 60, 34, 100, 34) + line('fig-guide', 60, c, 470, c) + inkText(x + 45, c - 16, 'plug', 'middle') + dimText(x + 124, c - 16, 'dry', 'middle') + verticalDimension({ x: 140, ys: [34, c], labels: [`${m(H)} m`] }) + verticalDimension({ x: 416, ys: [c - r, c + r], labels: [''] }) + dimText(424, c + 26, `${m(D)} m`) + dimText(300, 52, 'not to scale', 'middle') });
}

export function figButtressDam({ H, t, s }) {
  const [x, f] = [150, 220]; const h = 160; const a = (t * Math.PI) / 180; const w = h / Math.tan(a); const top = f - h;
  return svgFigure({ height: 292, label: `Side of a dam with a slab that slopes at ${t}° and rests on buttresses ${m(s)} m apart. The water is ${m(H)} m deep and stands on the slab.`,
    body: poly('fig-water', [[30, top], [x + w, top], [x, f], [30, f]]) + line('fig-line-ink', 30, top, n(x + w), top) + poly('fig-member', [[x, f], [x + w, top], [x + w + 34, top], [x + w + 130, f]]) + `<line class="fig-line-ink" x1="${x}" y1="${f}" x2="${n(x + w)}" y2="${top}" stroke-width="7"/>` + rect('fig-wall', 24, f, 460, 16) + dimText(n(x + w / 2 + 70), f - 40, 'buttress', 'middle') + dimText(x + 36, f - 8, `${t}°`) + verticalDimension({ x: 70, ys: [top, f], labels: [`${m(H)} m`] }) + dimText(250, f + 46, `buttresses ${m(s)} m apart`, 'middle') });
}

export function figPipeToChoose({ L, h }) {
  return svgFigure({ height: 226, label: `Pipe ${L} m long between two tanks. The water levels differ by ${m(h)} m.`,
    body: rect('fig-water', 30, 60, 90, 90) + curve('fig-line-ink', [[30, 44], [30, 150], [120, 150], [120, 44]]) + rect('fig-water', 380, 120, 90, 76) + curve('fig-line-ink', [[380, 96], [380, 196], [470, 196], [470, 96]]) + line('fig-ink', 30, 60, 120, 60) + line('fig-ink', 380, 120, 470, 120) + poly('fig-member', [[120, 126], [380, 170], [380, 182], [120, 138]]) + line('fig-guide', 120, 60, 366, 60) + line('fig-guide', 330, 120, 380, 120) + verticalDimension({ x: 350, ys: [60, 120], labels: [`${m(h)} m`], side: 'left' }) + dimText(220, 190, `pipe ${L} m, diameter ?`, 'middle') });
}

export function figRiser({ D, d, z, p }) {
  const [x, a, b] = [210, 226, 50]; const [u, v] = [46, Math.max(14, (46 * d) / D)];
  return svgFigure({ height: 272, label: `Upright pipe in which water rises. The diameter is ${D} mm at section 1 and ${d} mm at section 2, which is ${m(z)} m higher. The gauge at section 1 shows ${p} kPa.`,
    body: poly('fig-water', [[x - u, a + 24], [x - u, a - 40], [x - v, b + 40], [x - v, b - 24], [x + v, b - 24], [x + v, b + 40], [x + u, a - 40], [x + u, a + 24]]) + curve('fig-line-ink', [[x - u, a + 24], [x - u, a - 40], [x - v, b + 40], [x - v, b - 24]]) + curve('fig-line-ink', [[x + u, a + 24], [x + u, a - 40], [x + v, b + 40], [x + v, b - 24]]) + line('fig-guide', x - 80, a, 330, a) + line('fig-guide', x - 80, b, 330, b) + loadArrow(x, 170, x, 110) + inkText(x - 88, a + 6, '1', 'end') + inkText(x - 88, b + 6, '2', 'end') + dimText(x - 108, a + 6, `${p} kPa`, 'end') + verticalDimension({ x: 320, ys: [b, a], labels: [`${m(z)} m`] }) + dimText(388, a + 6, `${D} mm`) + dimText(388, b + 6, `${d} mm`) });
}

export function figClosedDrain({ s }) {
  const [x, y, w, h] = [210, 76, 80, 130];
  return svgFigure({ height: 278, label: `Clay sample in a triaxial cell at a cell pressure of ${s} kPa. The piston adds the stress q. The drain at the bottom is closed.`,
    body: rect('fig-soil', x, y, w, h) + rect('fig-member', x - 6, y - 12, w + 12, 12) + rect('fig-member', x - 6, y + h, w + 12, 12) + loadArrow(x + w / 2, 20, x + w / 2, y - 13, '+ q', x + w / 2 + 14, 38) + [y + 30, y + 98].map((v) => loadArrow(x - 60, v, x - 2, v) + loadArrow(x + w + 60, v, x + w + 2, v)).join('') + dimText(x - 70, y + 60, 'cell', 'end') + dimText(x - 70, y + 82, `${s} kPa`, 'end') + curve('fig-line-ink', [[x + w / 2, y + h + 12], [x + w / 2, y + h + 34], [x + w + 40, y + h + 34]]) + line('fig-line-ink', x + w + 40, y + h + 24, x + w + 40, y + h + 44) + dimText(x + w + 54, y + h + 39, 'drain closed') });
}

export function figClayAndSand({ M, a, b, c }) {
  const f = 160; const heap = (x, w, h) => poly('fig-soil', [[x - w, f], [x - w * 0.4, f - h], [x + w * 0.4, f - h], [x + w, f]]) + poly('fig-hole-open', [[x - w, f], [x - w * 0.4, f - h], [x + w * 0.4, f - h], [x + w, f]]);
  return svgFigure({ height: 230, label: `Heap of ${m(M)} tonnes of wet clay with ${a}% of water, and a smaller heap of sand with ${b}% of water. Mixed, they shall have ${c}% of water.`,
    body: heap(100, 74, 90) + heap(270, 54, 62) + ground(16, 484, f) + inkText(188, 122, '+', 'middle') + loadArrow(334, 116, 386, 116) + dimText(100, f + 32, `clay ${m(M)} t`, 'middle') + dimText(100, f + 54, `w = ${a}%`, 'middle') + dimText(270, f + 32, 'sand ?', 'middle') + dimText(270, f + 54, `w = ${b}%`, 'middle') + dimText(396, 122, `mix: w = ${c}%`) });
}
