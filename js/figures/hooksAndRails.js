// Exam figures: test load on a footbridge, half ring that is pulled, elevator with a counterweight, bearing wall, concrete-filled pipe, post of a railing, mat under three rows of columns, beam with a curved tendon. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const pin = (x, y) => poly('fig-member', [[x, y], [x - 12, y + 20], [x + 12, y + 20]]) + ground(x - 22, x + 22, y + 20);
const roller = (x, y) => circle('fig-member', x, y + 10, 10) + ground(x - 22, x + 22, y + 20);
const many = (k, f) => [...Array(k + 1)].map((_, i) => f(i / k));

export function figTestLoad({ P0, a, b, c }) {
  const one = (y, at, pts) => rect('fig-member', 60, y, 400, 12) + pin(60, y + 12) + roller(460, y + 12) + curve('fig-guide', many(40, (t) => [60 + 400 * t, y + 6 + 40 * Math.sin(Math.PI * t)])) + loadArrow(at, y - 46, at, y - 4) + inkText(at + 10, y - 28, `${P0} kN`) + pts.map(([x, s]) => circle('fig-ink-fill', x, y + 6, 4) + dimText(x, y + 72, s, 'middle')).join('');
  return svgFigure({ height: 340, label: `Two load tests of a footbridge with ${P0} kN: at A it goes down ${m(a)} mm at A and ${m(c)} mm at B; at B it goes down ${m(b)} mm at B.`,
    body: one(70, 260, [[260, `A: ${m(a)} mm`], [360, `B: ${m(c)} mm`]]) + one(230, 360, [[260, 'A'], [360, `B: ${m(b)} mm`]]) });
}

export function figHalfRing({ P, ri, h, b }) {
  const k = 116 / (ri + h); const [cx, cy] = [220, 176]; const [i, o] = [ri * k, (ri + h) * k]; const arc = (r, up) => many(40, (t) => { const q = Math.PI / 2 + Math.PI * (up ? t : 1 - t); return [cx + r * Math.cos(q), cy + r * Math.sin(q)]; }); const top = cy - (i + o) / 2; const low = cy + (i + o) / 2; const w = Math.max(20, b * k);
  return svgFigure({ height: 356, label: `Half ring with an inner radius of ${ri} mm and a rectangular section ${h} mm deep and ${b} mm wide, pulled by ${P} kN at each end along the line through its center.`,
    body: poly('fig-member', [...arc(o, true), ...arc(i, false)]) + line('fig-guide', cx, 24, cx, 330) + circle('fig-ink-fill', cx, cy, 3) + loadArrow(cx, R(top), cx, R(top - 62)) + loadArrow(cx, R(low), cx, R(low + 62)) + inkText(cx + 14, 42, `${P} kN`) + inkText(cx + 14, 326, `${P} kN`) + line('fig-dim', cx, cy, n(cx - i), cy) + dimText(n(cx - i / 2), cy - 8, `${ri}`, 'middle') + inkText(n(cx - o - 10), cy + 5, 'section', 'end') + rect('fig-member', 400, n(cy - w / 2), n(h * k), n(w)) + dimText(n(400 + (h * k) / 2), n(cy + w / 2 + 24), `${h} mm`, 'middle') + dimText(n(410 + h * k), cy + 5, `${b} mm`) + dimText(400, n(cy - w / 2 - 12), 'section') });
}

export function figElevator({ m1, m2, D }) {
  const [x, y, r] = [220, 74, 44];
  return svgFigure({ height: 330, label: `Elevator car of ${m1} kg and counterweight of ${m2} kg on a rope over a drive wheel with a diameter of ${m(D)} m.`,
    body: ground(150, 290, 18) + line('fig-ink', x, 20, x, y) + circle('fig-member', x, y, r) + circle('fig-ink-fill', x, y, 5) + line('fig-ink', x - r, y, x - r, 190) + line('fig-ink', x + r, y, x + r, 150) + rect('fig-member', x - r - 42, 190, 84, 100) + rect('fig-ink-fill', x + r - 14, 150, 28, 70) + dimText(x - r - 54, 246, `car ${m1} kg`, 'end') + dimText(x + r + 26, 190, `counterweight ${m2} kg`) + dimText(x + r + 16, y + 5, `wheel, ${m(D)} m in diameter`) + loadArrow(x - r - 60, 210, x - r - 60, 150) + dimText(x - r - 70, 180, 'up', 'end') });
}

export function figBearingWall({ h, H }) {
  const [x, y] = [240, 270]; const w = 34;
  return svgFigure({ height: 330, label: `Concrete wall ${h} mm thick and ${m(H)} m high between a floor and a slab.`,
    body: rect('fig-wall', 120, 44, 300, 24) + rect('fig-member', x, 68, w, y - 68) + rect('fig-wall', 150, y, 220, 26) + ground(120, 420, y + 26) + [0].map((i) => loadArrow(x + w / 2 + i * 26, 8, x + w / 2 + i * 26, 42)).join('') + verticalDimension({ x: 330, ys: [68, y], labels: [`${m(H)} m`] }) + dimText(x - 12, 170, `${h} mm thick`, 'end') });
}

export function figFilledPipe({ D, t, KL }) {
  const [cx, cy] = [130, 150]; const T = Math.max(6, (t * 76) / (D / 2));
  return svgFigure({ height: 300, label: `Steel pipe with an outside diameter of ${D} mm and a wall of ${t} mm, filled with concrete, as a column with an effective length of ${m(KL)} m.`,
    body: circle('fig-ink-fill', cx, cy, 76) + circle('fig-wall', cx, cy, 76 - T) + dimText(cx, cy + 5, 'concrete', 'middle') + dimensionLine({ y: 250, xs: [cx - 76, cx + 76], above: [''], below: '' }) + dimText(cx, 278, `${D} mm`, 'middle') + dimText(cx, 52, `steel, ${t} mm`, 'middle') + rect('fig-member', 350, 70, 24, 180) + loadArrow(362, 22, 362, 66) + ground(320, 404, 250) + verticalDimension({ x: 420, ys: [70, 250], labels: [`KL = ${m(KL)} m`] }) });
}

export function figRailing({ q, H, s, z }) {
  const [y, t] = [236, 70];
  return svgFigure({ height: 316, label: `Railing with a level load of ${q} kN/m along the top rail, ${m(H)} m above the base plates, and posts ${m(s)} m apart. The bolts are ${z} mm from the edge of the plate.`,
    body: rect('fig-ink-fill', 40, t, 240, 7) + [60, 160, 260].map((x) => rect('fig-member', x - 4, t + 7, 8, y - t - 7) + rect('fig-ink-fill', x - 14, y - 6, 28, 6)).join('') + ground(24, 300, y) + dimensionLine({ y: 268, xs: [160, 260], above: [''], below: '' }) + dimText(210, 294, `${m(s)} m`, 'middle') + dimText(40, t - 14, 'view from the front') + ground(350, 540, y) + rect('fig-member', 424, t + 7, 10, y - t - 7) + circle('fig-ink-fill', 429, t + 2, 7) + loadArrow(362, t + 2, 418, t + 2) + inkText(350, t - 14, `${q} kN/m`) + rect('fig-ink-fill', 394, y - 6, 70, 6) + line('fig-ink', 404, y - 14, 404, y + 32) + dimensionLine({ y: 268, xs: [404, 464], above: [''], below: '' }) + dimText(434, 294, `${z} mm`, 'middle') + verticalDimension({ x: 484, ys: [t + 2, y], labels: [`${m(H)} m`] }) });
}

export function figMatRows({ P1, P2, P3, a, b, c }) {
  const L = 2 * c + a + b; const k = 420 / L; const x0 = 50; const xs = [x0, x0 + c * k, x0 + (c + a) * k, x0 + (c + a + b) * k, x0 + 420].map(R); const y = 130;
  return svgFigure({ height: 250, label: `Mat under three rows of columns with ${P1}, ${P2} and ${P3} kN, ${m(a)} m and ${m(b)} m apart, and ${m(c)} m of mat beyond the outer rows.`,
    body: rect('fig-soil', 24, y + 26, 472, 26) + rect('fig-member', x0, y, 420, 26) + [P1, P2, P3].map((P, i) => rect('fig-member', xs[i + 1] - 9, y - 34, 18, 34) + loadArrow(xs[i + 1], y - 82, xs[i + 1], y - 38) + inkText(xs[i + 1], y - 92, `${P} kN`, 'middle')).join('') + dimensionLine({ y: 206, xs, above: ['', '', '', ''], below: '' }) + [c, a, b, c].map((d, i) => dimText((xs[i] + xs[i + 1]) / 2, 232, `${m(d)} m`, 'middle')).join('') });
}

export function figCamber({ L, b, h, e }) {
  const [x, y, w, d] = [50, 80, 330, 56]; const s = (d * e) / h;
  return svgFigure({ height: 220, label: `Beam ${m(L)} m long, ${b} mm wide and ${h} mm deep, with a parabolic tendon that lies at mid-depth at the ends and ${e} mm lower at midspan.`,
    body: rect('fig-member', x, y, w, d) + line('fig-guide', x, y + d / 2, x + w, y + d / 2) + curve('fig-ink', many(40, (t) => [x + w * t, y + d / 2 + 4 * s * t * (1 - t)])) + pin(x + 4, y + d) + roller(x + w - 4, y + d) + dimensionLine({ y: 178, xs: [x, x + w], above: [''], below: '' }) + dimText(x + w / 2, 204, `${m(L)} m`, 'middle') + dimText(x + w / 2, y - 16, `tendon ${e} mm below mid-depth here`, 'middle') + rect('fig-member', 430, y, n((d * b) / h), d) + dimText(n(440 + (d * b) / h), y + 34, `${h}`) + dimText(n(430 + (d * b) / h / 2), y + d + 24, `${b}`, 'middle') });
}
