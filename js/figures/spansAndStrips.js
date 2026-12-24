// Exam figures: beam over three spans, strip of two metals, crank of a compressor, column tie shear, stiffened girder web, two buildings side by side, ring footing, prestressed beam over two spans. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const pin = (x, y) => poly('fig-member', [[x, y], [x - 12, y + 20], [x + 12, y + 20]]) + ground(x - 22, x + 22, y + 20);
const roller = (x, y) => circle('fig-member', x, y + 10, 10) + ground(x - 22, x + 22, y + 20);
const many = (k, f) => [...Array(k + 1)].map((_, i) => f(i / k));

export function figThreeSpans({ L1, L2, D, W }) {
  const k = 440 / (2 * L1 + L2); const xs = [40, 40 + L1 * k, 40 + (L1 + L2) * k, 480].map(R); const y = 110;
  return svgFigure({ height: 238, label: `Beam over three spans of ${m(L1)}, ${m(L2)} and ${m(L1)} m with a dead load of ${D} kN/m and a live load of ${W} kN/m.`,
    body: rect('fig-member', 40, y, 440, 12) + many(11, (t) => loadArrow(R(44 + 432 * t), y - 40, R(44 + 432 * t), y - 4)).join('') + inkText(260, y - 54, `dead ${D} kN/m, live ${W} kN/m`, 'middle') + pin(xs[0], y + 12) + xs.slice(1).map((x) => roller(x, y + 12)).join('') + xs.map((x, i) => inkText(x, y + 58, 'ABCD'[i], 'middle')).join('') + dimensionLine({ y: 192, xs, above: ['', '', ''], below: '' }) + [L1, L2, L1].map((d, i) => dimText((xs[i] + xs[i + 1]) / 2, 220, `${m(d)} m`, 'middle')).join('') });
}

export function figBimetal({ t, L }) {
  return svgFigure({ height: 210, label: `Strip of two metals, each ${t} mm thick, held at one end. Its free length is ${L} mm.`,
    body: rect('fig-wall', 60, 40, 22, 110) + rect('fig-member', 82, 78, 320, 14) + rect('fig-ink-fill', 82, 92, 320, 14) + dimText(414, 84, `other metal, ${t} mm`) + dimText(414, 112, `steel, ${t} mm`) + dimensionLine({ y: 164, xs: [82, 402], above: [''], below: '' }) + dimText(242, 192, `${L} mm`, 'middle') });
}

export function figCompressor({ r, l, q }) {
  const k = 250 / (r + l); const [cx, cy] = [130, 130]; const a = (q * Math.PI) / 180; const p = [cx + r * k * Math.cos(a), cy - r * k * Math.sin(a)]; const s = cx + r * k * Math.cos(a) + Math.sqrt((l * k) ** 2 - (r * k * Math.sin(a)) ** 2);
  return svgFigure({ height: 260, label: `Crank with a radius of ${r} mm that drives a piston through a rod ${l} mm long. The crank stands ${q} degrees from the line of the cylinder.`,
    body: curve('fig-guide', many(60, (t) => [cx + r * k * Math.cos(2 * Math.PI * t), cy + r * k * Math.sin(2 * Math.PI * t)])) + line('fig-guide', cx, cy, 500, cy) + line('fig-ink', cx, cy, n(p[0]), n(p[1])) + line('fig-ink', n(p[0]), n(p[1]), n(s), cy) + rect('fig-member', n(s), cy - 32, 44, 64) + line('fig-ink', 260, cy - 34, 470, cy - 34) + line('fig-ink', 260, cy + 34, 470, cy + 34) + line('fig-ink', 470, cy - 34, 470, cy + 34) + circle('fig-ink-fill', cx, cy, 5) + circle('fig-ink-fill', p[0], p[1], 5) + circle('fig-ink-fill', s, cy, 5) + dimText(cx + 26, cy + 22, `θ = ${q}°`) + dimText(cx - 8, n(cy - r * k - 14), `crank, ${r} mm`, 'middle') + dimText(n((p[0] + s) / 2 + 6), n((p[1] + cy) / 2 - 16), `rod, ${l} mm`, 'middle') + dimText(365, cy + 62, 'cylinder', 'middle') });
}

export function figColumnShear({ b, h, d }) {
  const k = 170 / Math.max(b, h); const [w, H] = [b * k, h * k]; const [x, y] = [70, 40]; const e = (h - d) * k;
  return svgFigure({ height: 280, label: `Column section ${b} mm wide and ${h} mm deep in the direction of the shear, with an effective depth of ${d} mm and ties with three legs.`,
    body: rect('fig-member', x, y, n(w), n(H)) + `<rect class="fig-ink" fill="none" x="${n(x + e * 0.6)}" y="${n(y + e * 0.6)}" width="${n(w - 1.2 * e)}" height="${n(H - 1.2 * e)}"/>` + line('fig-ink', n(x + w / 2), n(y + e * 0.6), n(x + w / 2), n(y + H - e * 0.6)) + [0, 0.5, 1].flatMap((i) => [0, 0.5, 1].filter((j) => i !== 0.5 || j !== 0.5).map((j) => circle('fig-ink-fill', x + e + (w - 2 * e) * i, y + e + (H - 2 * e) * j, 5))).join('') + dimText(n(x + w / 2), n(y + H + 26), `${b} mm`, 'middle') + verticalDimension({ x: R(x + w + 24), ys: [y, R(y + H)], labels: [`${h} mm`] }) + loadArrow(330, y + 20, 330, y + 100) + inkText(344, y + 66, 'shear') });
}

export function figGirderWeb({ h, tw, tf, a }) {
  const k = 150 / h; const s = Math.min(a * k, 140); const y = 50;
  return svgFigure({ height: 270, label: `Plate girder with a clear web of ${h} by ${tw} mm between flanges ${tf} mm thick and stiffeners ${a} mm apart.`,
    body: rect('fig-ink-fill', 40, y - 7, 330, 7) + rect('fig-ink-fill', 40, y + 150, 330, 7) + rect('fig-member', 40, y, 330, 150) + [60, 60 + s, 60 + 2 * s].map((x) => rect('fig-ink-fill', n(x - 2), y, 4, 150)).join('') + dimensionLine({ y: 228, xs: [60, R(60 + s)], above: [''], below: '' }) + dimText(60 + s / 2, 254, `${a} mm`, 'middle') + rect('fig-ink-fill', 440, y - 7, 70, 7) + rect('fig-ink-fill', 440, y + 150, 70, 7) + rect('fig-ink-fill', 473, y, 4, 150) + verticalDimension({ x: 392, ys: [y, y + 150], labels: [`${h}`] }) + dimText(486, y + 80, `${tw} mm`) + dimText(475, 228, `flanges ${tf} mm`, 'middle') });
}

export function figTwoBuildings({ s1, s2, H }) {
  const b = (x, w, k) => rect('fig-member', x, 50, w, 170) + [1, 2, 3].map((i) => line('fig-ink', x, 50 + i * 42.5, x + w, 50 + i * 42.5)).join('') + inkText(x + w / 2, 40, k, 'middle');
  return svgFigure({ height: 262, label: `Two buildings of the same height side by side. In the analysis the roof of A moves ${s1} mm and the roof of B moves ${s2} mm. The storeys of A are ${m(H)} m high.`,
    body: b(120, 110, 'A') + b(256, 90, 'B') + ground(40, 440, 220) + line('fig-guide', 243, 30, 243, 220) + dimText(243, 248, 'gap', 'middle') + verticalDimension({ x: 104, ys: [135, 178], labels: [`${m(H)} m`], side: 'left' }) + loadArrow(400, 62, 350, 62) + dimText(408, 67, `${s2} mm`) + loadArrow(66, 62, 116, 62) + dimText(58, 67, `${s1} mm`, 'end') });
}

export function figRingFooting({ Do, Di }) {
  const k = 170 / Do; const [cx, cy] = [120, 116]; const [o, i] = [(Do * k) / 2, (Di * k) / 2];
  return svgFigure({ height: 256, label: `Ring footing with an outside diameter of ${m(Do)} m and an inside diameter of ${m(Di)} m.`,
    body: circle('fig-member', cx, cy, o) + circle('fig-soil', cx, cy, i) + dimText(cx, 236, 'from above', 'middle') + ground(270, 500, 190) + rect('fig-ink-fill', 300, 172, n(o - i), 18) + rect('fig-ink-fill', n(300 + o + i), 172, n(o - i), 18) + poly('fig-member', [[300 + (o - i) / 2, 172], [300 + (3 * o + i) / 2, 172], [375 + o / 3, 96], [395 - o / 3, 96]].map(([x, y], j) => [j > 1 ? (j === 2 ? 415 : 355) : x, y])) + rect('fig-water', 340, 40, 90, 56) + dimensionLine({ y: 214, xs: [300, R(300 + 2 * o)], above: [''], below: '' }) + dimText(300 + o, 240, `${m(Do)} m`, 'middle') + dimText(cx, cy + 5, `${m(Di)} m`, 'middle') });
}

export function figPrestressTwoSpans({ L, e1, e2 }) {
  const [x, w, y, d] = [50, 210, 70, 60]; const s = 20 / Math.max(e1, e2); const f = (t) => { const a = e2 + e1 / 2; return y + d / 2 + s * (4 * a * t * (1 - t) - e1 * t); };
  return svgFigure({ height: 220, label: `Prestressed beam over two spans of ${m(L)} m. The tendon lies at mid-depth at the ends, ${e1} mm above it over the middle support and ${e2} mm below it at the middle of each span.`,
    body: rect('fig-member', x, y, 2 * w, d) + line('fig-guide', x, y + d / 2, x + 2 * w, y + d / 2) + curve('fig-ink', [...many(30, (t) => [x + w * t, f(t)]), ...many(30, (t) => [x + w * (1 + t), f(1 - t)])]) + pin(x + 4, y + d) + roller(x + w, y + d) + roller(x + 2 * w - 4, y + d) + dimText(x + w, y - 14, `${e1} mm above`, 'middle') + dimText(x + w / 2, y + d + 24, `${e2} mm below`, 'middle') + dimText(x + 1.5 * w, y + d + 24, `${e2} mm below`, 'middle') + dimensionLine({ y: 178, xs: [x, x + w, x + 2 * w], above: ['', ''], below: '' }) + dimText(x + w / 2, 204, `${m(L)} m`, 'middle') + dimText(x + 1.5 * w, 204, `${m(L)} m`, 'middle') });
}
