// Exam figures: K-truss, hinge in a beam, propped beam with one load, cable with uneven supports, stiffeners under a load, ring of anchor bolts, weld on three sides, concrete hanger. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const pin = (x, y) => poly('fig-member', [[x, y], [x - 10, y + 16], [x + 10, y + 16]]) + line('fig-line-ink', x - 16, y + 16, x + 16, y + 16);
const roller = (x, y) => `<circle class="fig-hole-open" cx="${x}" cy="${y + 8}" r="8"/>` + line('fig-line-ink', x - 16, y + 17, x + 16, y + 17);
const wall = (x, y) => rect('fig-wall', x - 14, y - 34, 14, 68);

export function figKTruss({ p, H, P }) {
  const [x, w, t, b] = [40, 70, 50, 140]; const c = (t + b) / 2; const X = (i) => x + i * w; let s = '';
  const bar = (a, d, e, f) => { s += `<line class="fig-line-ink" x1="${a}" y1="${d}" x2="${e}" y2="${f}" stroke-width="2.4"/>`; };
  bar(X(0), b, X(6), b); bar(X(1), t, X(5), t); bar(X(0), b, X(1), t); bar(X(6), b, X(5), t);
  for (let i = 1; i < 6; i++) bar(X(i), t, X(i), b);
  for (const [i, j] of [[1, 2], [2, 3], [4, 3], [5, 4]]) { bar(X(i), c, X(j), t); bar(X(i), c, X(j), b); }
  for (let i = 1; i < 6; i++) s += loadArrow(X(i), b + 4, X(i), b + 36);
  return svgFigure({ height: 252, label: `K-truss with six panels of ${m(p)} m and a height of ${m(H)} m. A load of ${P} kN hangs at each of the five inner lower joints. In panel 2 two diagonals run from the middle of the left post to the top and the bottom of the right post.`,
    body: s + pin(X(0), b) + roller(X(6), b) + inkText(X(1.5), t - 12, 'panel 2', 'middle') + dimText(X(1) + 6, b + 54, `${P} kN at each inner joint`) + verticalDimension({ x: 474, ys: [t, b], labels: [''] }) + dimText(480, t - 12, `${m(H)} m`, 'end') + dimensionLine({ y: b + 72, xs: [X(0), X(6)], above: [], below: '' }) + dimText(X(3), b + 94, `6 panels of ${m(p)} m`, 'middle') });
}

const spread = (a, b, y0, y1) => line('fig-ink', a, y0, b, y0) + Array.from({ length: Math.round((b - a) / 30) + 1 }, (_, i, z) => loadArrow(R(a + ((b - a) * i) / Math.round((b - a) / 30)), y0, R(a + ((b - a) * i) / Math.round((b - a) / 30)), y1)).join('');

export function figHingeDrop({ a, L, w }) {
  const [x, y] = [60, 96]; const k = 380 / (L + a); const [B, C] = [R(x + a * k), x + 380];
  return svgFigure({ height: 192, label: `Beam fixed at A, with a hinge at B, ${m(a)} m from A, and a roller at C, ${m(L)} m from B. A uniform load of ${w} kN/m acts on BC.`,
    body: wall(x, y) + rect('fig-member', x, y - 6, C - x, 12) + `<circle class="fig-hole" cx="${B}" cy="${y}" r="7"/>` + roller(C - 2, y + 6) + spread(B, C, 44, y - 8) + dimText((B + C) / 2, 32, `${w} kN/m`, 'middle') + inkText(x + 14, y - 16, 'A', 'middle') + inkText(B - 16, y - 16, 'B', 'middle') + inkText(C + 14, y + 5, 'C') + dimensionLine({ y: y + 58, xs: [x, B, C], above: [`${m(a)} m`, `${m(L)} m`], below: '' }) });
}

export function figProppedPoint({ L, a, P }) {
  const [x, y, w] = [60, 90, 380]; const c = R(x + (w * a) / L);
  return svgFigure({ height: 184, label: `Beam ${m(L)} m long, fixed at A and on a roller at B. A load of ${P} kN acts ${m(a)} m from A.`,
    body: wall(x, y) + rect('fig-member', x, y - 6, w, 12) + roller(x + w - 2, y + 6) + loadArrow(c, 30, c, y - 7, `${P} kN`, c + 10, 42) + inkText(x + 14, y - 16, 'A', 'middle') + inkText(x + w, y - 16, 'B', 'middle') + dimensionLine({ y: y + 58, xs: [x, c, x + w], above: [`${m(a)} m`, `${m(L - a)} m`], below: '' }) });
}

export function figUnevenCable({ L, c, s, w }) {
  const [x0, W, top] = [70, 330, 60]; const k = 100 / (s + c); const q = 0.36; const u = x0 + W * (1 - q); const low = top + (s + c) * k; const pts = [];
  for (let i = 0; i <= 40; i++) { const X = x0 + (W * i) / 40; const e = X < u ? (u - X) / (u - x0) : (X - u) / (x0 + W - u); pts.push([X, low - (X < u ? s + c : s) * k * e * e]); }
  const yb = top + c * k;
  return svgFigure({ height: 250, label: `Cable over a span of ${m(L)} m. The left support A is ${m(c)} m higher than the right support B, and the lowest point of the cable is ${m(s)} m below B. The load is ${w} kN per horizontal meter.`,
    body: spread(x0, x0 + W, 16, 40) + dimText(x0 + W + 12, 32, `${w} kN/m`) + curve('fig-line-ink', pts) + rect('fig-wall', x0 - 14, top - 4, 14, low - top + 22) + rect('fig-wall', x0 + W, n(yb - 4), 14, n(low - yb + 22)) + inkText(x0 - 22, top + 6, 'A', 'end') + inkText(x0 + W + 20, n(yb - 8), 'B') + line('fig-guide', x0, top, 454, top) + line('fig-guide', x0 + W + 14, n(yb), 454, n(yb)) + line('fig-guide', n(u), n(low), 454, n(low)) + verticalDimension({ x: 444, ys: [top, R(yb), R(low)], labels: ['', ''] }) + dimText(450, n((top + yb) / 2 + 4), `${m(c)}`) + dimText(450, n((yb + low) / 2 + 4), `${m(s)}`) + dimensionLine({ y: 206, xs: [x0, x0 + W], above: [], below: `${m(L)} m (not to scale)` }) });
}

export function figLoadStiffeners({ b, t, w, h }) {
  return svgFigure({ height: 262, label: `Left: side of a girder with a web ${h} mm high and a pair of stiffeners under a load. Right: section through the web of ${w} mm and the two stiffeners, each ${b} by ${t} mm.`,
    body: rect('fig-member', 30, 56, 200, 10) + rect('fig-member', 30, 196, 200, 10) + rect('fig-hole-open', 30, 66, 200, 130) + rect('fig-member', 125, 66, 10, 130) + loadArrow(130, 16, 130, 54, 'load', 142, 32) + verticalDimension({ x: 246, ys: [66, 196], labels: [`${h}`] }) + rect('fig-member', 320, 127, 150, 8) + rect('fig-member', 390, 71, 10, 56) + rect('fig-member', 390, 135, 10, 56) + dimText(412, 90, `${b} × ${t}`) + dimText(412, 180, `${b} × ${t}`) + dimText(322, 118, `web ${w}`) + dimText(130, 232, 'side', 'middle') + dimText(395, 232, 'section, mm', 'middle') });
}

export function figBoltRing({ N, D, M, W }) {
  const [x, y, r] = [360, 116, 62]; const b = []; for (let i = 0; i < N; i++) { const a = (2 * Math.PI * i) / N; b.push(`<circle class="fig-ink-fill" cx="${n(x + r * Math.cos(a))}" cy="${n(y + r * Math.sin(a))}" r="6"/>`); }
  return svgFigure({ height: 252, label: `Pole on a round base plate with ${N} anchor bolts on a circle of ${D} mm. The base carries a moment of ${M} kN m and an upright load of ${W} kN.`,
    body: rect('fig-member', 116, 30, 28, 128) + rect('fig-member', 64, 158, 132, 10) + rect('fig-wall', 44, 184, 172, 34) + rect('fig-ink-fill', 78, 146, 5, 60) + rect('fig-ink-fill', 177, 146, 5, 60) + [74, 173].map((e) => rect('fig-ink-fill', e, 151, 13, 6) + rect('fig-ink-fill', e, 169, 13, 6)).join('') + loadArrow(130, 60, 130, 104) + dimText(154, 84, `${W} kN`) + dimText(154, 112, `M = ${M} kN·m`) + `<circle class="fig-hole-open" cx="${x}" cy="${y}" r="84"/><circle class="fig-hole-open" cx="${x}" cy="${y}" r="24"/>` + b.join('') + line('fig-guide', x - 100, y, x + 100, y) + dimText(x, 224, `${N} bolts, circle ${D} mm`, 'middle') + dimText(x, 244, 'dotted: direction of bending', 'middle') });
}

export function figWeldThreeSides({ b, l, z, F }) {
  const [x, y] = [110, 60]; const h = 84; const w = R((h * l) / b);
  return svgFigure({ height: 238, label: `Flat bar ${b} mm wide that laps ${l} mm over a gusset plate. Fillet welds of ${z} mm run along both sides and across the end. The factored pull is ${F} kN.`,
    body: rect('fig-soil', 30, y - 26, 80 + w, h + 52) + rect('fig-member', x, y, 290, h) + `<path class="fig-line-shear" d="M${x + w} ${y}H${x}V${y + h}H${x + w}" fill="none" stroke-width="5"/>` + loadArrow(402, y + h / 2, 446, y + h / 2) + dimText(424, y + h / 2 - 14, `${F} kN`, 'middle') + verticalDimension({ x: 344, ys: [y, y + h], labels: [`${b}`] }) + dimensionLine({ y: y + h + 44, xs: [x, x + w], above: [], below: `${l}` }) + dimText(x + 14, y + h / 2 + 4, `fillet welds, leg ${z}`) + inkText(40, y - 32, 'gusset') + dimText(400, y + h + 60, 'mm', 'middle') });
}

export function figConcreteHanger({ a, N, d }) {
  const [x, y, s] = [330, 62, 110]; const k = N / 4; const pos = []; for (let i = 0; i < k; i++) { const e = 16 + ((s - 32) * i) / k; pos.push([x + e, y + 16], [x + s - 16, y + e], [x + s - e, y + s - 16], [x + 16, y + s - e]); }
  return svgFigure({ height: 244, label: `Square concrete hanger of ${a} by ${a} mm in pure tension, with ${N} bars of ${d} mm along its length.`,
    body: rect('fig-wall', 60, 24, 140, 16) + rect('fig-member', 112, 40, 36, 130) + loadArrow(130, 172, 130, 214, 'pull', 142, 200) + rect('fig-member', x, y, s, s) + pos.map(([p, q]) => `<circle class="fig-ink-fill" cx="${n(p)}" cy="${n(q)}" r="5"/>`).join('') + dimensionLine({ y: y + s + 14, xs: [x, x + s], above: [], below: `${a}` }) + dimText(x + s / 2, 48, `${N} bars of ${d} mm`, 'middle') + dimText(x + s / 2, 236, 'section, mm', 'middle') });
}
