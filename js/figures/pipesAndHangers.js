// Exam figures: thick pipe, frame on two hinges, lifting tongs, deep beam with struts and a tie, tee hanger, floor as a diaphragm, plain concrete footing, web of a prestressed beam. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const curve = (cls, pts) => `<polyline class="${cls}" fill="none" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const pin = (x, y) => poly('fig-member', [[x, y], [x - 12, y + 20], [x + 12, y + 20]]) + ground(x - 22, x + 22, y + 20);
const many = (k, f) => [...Array(k + 1)].map((_, i) => f(i / k));

export function figThickPipe({ di, t, p }) {
  const k = 170 / (di + 2 * t); const [cx, cy] = [170, 116]; const [a, b] = [(di * k) / 2, (di / 2 + t) * k]; const arrow = (q) => loadArrow(R(cx + (a - 30) * Math.cos(q)), R(cy + (a - 30) * Math.sin(q)), R(cx + (a - 4) * Math.cos(q)), R(cy + (a - 4) * Math.sin(q)));
  return svgFigure({ height: 258, label: `Cross-section of a pipe with an inside diameter of ${di} mm and a wall ${t} mm thick, under an inside pressure of ${p} MPa.`,
    body: circle('fig-member', cx, cy, b) + circle('fig-soil', cx, cy, a) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => arrow((i * Math.PI) / 4)).join('') + dimText(300, 100, `inside pressure ${p} MPa`) + dimText(300, 130, `wall ${t} mm`) + dimensionLine({ y: 222, xs: [R(cx - a), R(cx + a)], above: [''], below: '' }) + dimText(cx, 248, `${di} mm`, 'middle') });
}

export function figPinnedFrame({ L, h, w, q }) {
  const k = Math.min(300 / L, 150 / h); const [x1, x2, y1, y2] = [130, 130 + L * k, 74, 74 + h * k];
  return svgFigure({ height: R(y2 + 78), label: `Frame of one bay on two hinges. The beam is ${m(L)} m long and the columns are ${m(h)} m high. The beam carries ${w} kN/m.`,
    body: many(8, (t) => loadArrow(R(x1 + 4 + (x2 - x1 - 8) * t), 36, R(x1 + 4 + (x2 - x1 - 8) * t), 64)).join('') + inkText(n((x1 + x2) / 2), 24, `${w} kN/m`, 'middle') + rect('fig-member', n(x1 - 5), 68, n(x2 - x1 + 10), 12) + rect('fig-member', n(x1 - 5), 80, 10, n(y2 - 80)) + rect('fig-member', n(x2 - 5), 80, 10, n(y2 - 80)) + pin(x1, y2) + pin(x2, y2) + dimText(n((x1 + x2) / 2), 102, `${q} I`, 'middle') + dimText(n(x1 + 12), n((y1 + y2) / 2 + 10), 'I') + dimText(n(x2 - 12), n((y1 + y2) / 2 + 10), 'I', 'end') + verticalDimension({ x: R(x1 - 36), ys: [y1, R(y2)], labels: [`${m(h)} m`], side: 'left' }) + dimensionLine({ y: R(y2 + 40), xs: [x1, R(x2)], above: [''], below: '' }) + dimText(n((x1 + x2) / 2), n(y2 + 66), `${m(L)} m`, 'middle') });
}

export function figTongs({ W, a, c, h, d, q }) {
  const k = 100 / Math.max(h, d); const [x, y] = [250, 180]; const s = (a * k) / Math.tan((q * Math.PI) / 180); const top = y - h * k - s; const [A, B, J, K] = [[x - a * k, y - h * k], [x + a * k, y - h * k], [x + c * k, y + d * k], [x - c * k, y + d * k]]; const up = Math.min(0, top - 34);
  const Y = (v) => v - up; const l = (p, r) => line('fig-ink', n(p[0]), n(Y(p[1])), n(r[0]), n(Y(r[1])));
  return svgFigure({ height: R(Y(y + d * k) + 88), label: `Lifting tongs that hold a block of ${W} kN. Two chains, each ${q} degrees from the vertical, pull on the upper ends of two arms that cross at a pin.`,
    body: rect('fig-member', n(K[0]), n(Y(y + d * k - 12)), n(2 * c * k), 56) + l([x, top], [x, top - 26]) + l([x, top], A) + l([x, top], B) + line('fig-guide', x, n(Y(top)), x, n(Y(top + Math.min(s, 60)))) + [[A, J], [B, K]].map(([p, r]) => l(p, [x, y]) + l([x, y], r)).join('') + [A, B, J, K, [x, y]].map((p) => circle('fig-ink-fill', p[0], Y(p[1]), 5)).join('') + inkText(x, n(Y(y + d * k + 22)), `${W} kN`, 'middle') + dimText(n(x + 12), n(Y(top - 8)), `${q}° from the vertical`)
      + verticalDimension({ x: R(x + Math.max(a, c) * k + 34), ys: [R(Y(A[1])), R(Y(y)), R(Y(J[1]))], labels: [`${m(h)} m`, `${m(d)} m`] }) + dimensionLine({ y: R(Y(y + d * k + 52)), xs: [R(K[0]), x], above: [''], below: '' }) + dimText(n(x - (c * k) / 2), n(Y(y + d * k + 72)), `${m(c)} m`, 'middle') + dimensionLine({ y: R(Y(A[1] + 18)), xs: [R(A[0]), x], above: [''], below: '' }) + dimText(n(A[0] - 10), n(Y(A[1] + 24)), `${m(a)} m`, 'end') });
}

export function figDeepBeam({ P, l, z }) {
  const k = 300 / l; const [x1, x2, y] = [90, 390, 60]; const yb = y + z * k; const c = (x1 + x2) / 2;
  return svgFigure({ height: R(yb + 100), label: `Deep beam with a load of ${P} kN in the middle and supports ${l} mm apart. The tie is ${z} mm below the point where the struts meet.`,
    body: rect('fig-member', x1 - 34, y - 14, 368, n(z * k + 32)) + loadArrow(c, 10, c, y - 16) + inkText(c + 12, 26, `${P} kN`) + line('fig-guide', c, y, x1, n(yb)) + line('fig-guide', c, y, x2, n(yb)) + line('fig-ink', x1, n(yb), x2, n(yb)) + [[c, y], [x1, yb], [x2, yb]].map((p) => circle('fig-ink-fill', p[0], p[1], 5)).join('') + rect('fig-ink-fill', c - 22, y - 18, 44, 4) + [x1, x2].map((x) => rect('fig-wall', x - 18, n(yb + 18), 36, 26)).join('') + dimText(n(c - 90), n((y + yb) / 2 - 12), 'strut', 'middle') + dimText(c, n(yb - 10), 'tie', 'middle') + verticalDimension({ x: 440, ys: [y, R(yb)], labels: [`${z}`] }) + dimensionLine({ y: R(yb + 64), xs: [x1, x2], above: [''], below: '' }) + dimText(c, n(yb + 90), `${l} mm`, 'middle') });
}

export function figTeeHanger({ P, b, a, t }) {
  const k = 150 / (a + b); const [x, y] = [250, 74]; const T = Math.max(14, t * k);
  return svgFigure({ height: 236, label: `Tee hanger bolted to the bottom of a beam. It pulls down with ${P} kN. The bolt lines are ${b} mm from the face of the stem and ${a} mm from the edges of the flange, which is ${t} mm thick.`,
    body: rect('fig-wall', x - 176, y - 26, 352, 26) + rect('fig-member', n(x - 7 - (a + b) * k), y, n(14 + 2 * (a + b) * k), n(T)) + rect('fig-member', x - 7, n(y + T), 14, 84) + [-1, 1].map((s) => rect('fig-ink-fill', n(x + s * (7 + b * k) - 4), y - 40, 8, n(56 + T))).join('') + loadArrow(x, 186, x, 220) + inkText(x + 14, 212, `${P} kN`) + dimensionLine({ y: R(y + T + 32), xs: [x + 7, R(x + 7 + b * k), R(x + 7 + (a + b) * k)], above: ['', ''], below: '' }) + dimText(n(x + 7 + (b * k) / 2), n(y + T + 58), `${b}`, 'middle') + dimText(n(x + 7 + (b + a / 2) * k), n(y + T + 58), `${a} mm`, 'middle') + dimText(n(x - 24), n(y + T + 62), `flange ${t} mm`, 'end') });
}

export function figDiaphragm({ L, D, F2, F3, w2, w3 }) {
  const k = Math.min(230 / L, 120 / D); const [x, y] = [280, 70];
  return svgFigure({ height: 250, label: `Two upper floors of a building with seismic forces of ${F2} kN on the second floor and ${F3} kN on the roof, and the plan of the floor, ${m(L)} m long and ${m(D)} m deep.`,
    body: [[60, 'roof', F3, w3], [120, '2nd floor', F2, w2]].map(([Y, s, F, w]) => rect('fig-member', 96, Y, 110, 10) + loadArrow(52, Y + 5, 92, Y + 5) + inkText(48, Y - 4, `${F} kN`, 'middle') + dimText(151, Y - 8, s, 'middle') + dimText(151, Y + 28, `${w} kN`, 'middle')).join('') + [98, 198].map((X) => rect('fig-member', X, 70, 6, 50) + rect('fig-member', X, 130, 6, 56)).join('') + ground(70, 232, 186) + dimText(151, 214, 'weights below each floor', 'middle')
      + rect('fig-member', x, y, n(L * k), n(D * k)) + rect('fig-ink-fill', x, y, 5, n(D * k)) + rect('fig-ink-fill', n(x + L * k - 5), y, 5, n(D * k)) + many(6, (t) => loadArrow(R(x + 8 + (L * k - 16) * t), y - 30, R(x + 8 + (L * k - 16) * t), y - 4)).join('') + dimText(n(x + (L * k) / 2), y - 38, 'force on the floor', 'middle') + dimText(n(x + (L * k) / 2), n(y + D * k - 8), `${m(D)} m deep`, 'middle') + dimensionLine({ y: R(y + D * k + 18), xs: [x, R(x + L * k)], above: [''], below: '' }) + dimText(n(x + (L * k) / 2), n(y + D * k + 44), `${m(L)} m`, 'middle') });
}

export function figPlainFooting({ B, c }) {
  const k = 200 / B; const cw = (c / 1000) * k; const [x, y] = [150, 110];
  return svgFigure({ height: 246, label: `Square plain concrete footing ${m(B)} m wide under a square column ${c} mm wide.`,
    body: rect('fig-soil', 60, y + 60, 380, 24) + rect('fig-member', x, y, 200, 60) + rect('fig-member', n(x + 100 - cw / 2), 40, n(cw), 70) + loadArrow(x + 100, 6, x + 100, 38) + dimText(n(x + 112 + cw / 2), 72, `column ${c} mm square`) + verticalDimension({ x: 378, ys: [y, y + 60], labels: ['h'] }) + dimensionLine({ y: 206, xs: [x, x + 200], above: [''], below: '' }) + dimText(x + 100, 232, `${m(B)} m square`, 'middle') });
}

export function figWebShear({ L, a, x: s, bw, dp }) {
  const [x, w, y, d] = [40, 340, 60, 60]; const f = (t) => y + 28 + 104 * t * (1 - t);
  return svgFigure({ height: 218, label: `Prestressed I-beam with a span of ${m(L)} m. The parabolic tendon sags ${a} mm. The section is ${m(s)} m from the support. The web is ${bw} mm wide.`,
    body: rect('fig-member', x, y, w, d) + curve('fig-ink', many(40, (t) => [x + w * t, f(t)])) + pin(x + 4, y + d) + circle('fig-member', x + w - 4, y + d + 10, 10) + ground(x + w - 26, x + w + 18, y + d + 20) + line('fig-guide', n(x + (w * s) / L), y - 16, n(x + (w * s) / L), y + d + 34) + dimText(n(x + (w * s) / L), y - 24, `${m(s)} m`, 'middle') + dimText(x + w / 2, y + d + 22, `sag ${a} mm`, 'middle') + dimensionLine({ y: 172, xs: [x, x + w], above: [''], below: '' }) + dimText(x + w / 2, 200, `${m(L)} m`, 'middle') + rect('fig-member', 430, 56, 70, 14) + rect('fig-member', 458, 70, 14, 50) + rect('fig-member', 440, 120, 50, 18) + dimText(480, 98, `${bw} mm`) + dimText(465, 164, `shear depth ${dp} mm`, 'middle') });
}
