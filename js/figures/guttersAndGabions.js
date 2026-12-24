// Exam figures: settling basin, street gutter, block lifted by an air bag, settlement readings, bored pile pulled up, gabion wall, pipe in a trench, two wells. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const R = Math.round;
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const circle = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const arrow = ([x1, y1], [x2, y2]) => { const L = Math.hypot(x2 - x1, y2 - y1); const [ux, uy] = [(x2 - x1) / L, (y2 - y1) / L]; return line('fig-ink', n(x1), n(y1), n(x2 - 8 * ux), n(y2 - 8 * uy)) + poly('fig-ink-fill', [[x2, y2], [x2 - 11 * ux - 5 * uy, y2 - 11 * uy + 5 * ux], [x2 - 11 * ux + 5 * uy, y2 - 11 * uy - 5 * ux]]); };

export function figBasin({ L, W, y }) {
  const [x1, x2, top, low] = [90, 450, 80, 180];
  return svgFigure({ height: 270, label: `Settling basin ${m(L)} m long and ${m(W)} m wide with water ${m(y)} m deep, seen from the side.`,
    body: rect('fig-water', x1, top, x2 - x1, low - top) + line('fig-line-ink', x1, top - 20, x1, low) + line('fig-line-ink', x1, low, x2, low) + line('fig-line-ink', x2, top - 20, x2, low) + arrow([30, top + 30], [84, top + 30]) + arrow([456, top + 30], [510, top + 30]) + line('fig-guide', x1, top, x2, low) + circle('fig-ink-fill', 180, top + 25, 4) + dimText(194, top + 22, 'grain') + verticalDimension({ x: 400, ys: [top, low], labels: [''] }) + dimText(390, 116, `${m(y)} m`, 'end') + dimensionLine({ y: 206, xs: [x1, x2], above: [''], below: '' }) + dimText(270, 230, `${m(L)} m long, ${m(W)} m wide`, 'middle') });
}

export function figGutter({ T, x, s, W }) {
  const [x0, y0] = [90, 160]; const w = 210; const d = 40;
  return svgFigure({ height: 240, label: `Street gutter with a cross slope of ${x}% and a slope along the street of ${s}%. The water spreads ${m(T)} m from the curb. The strip that drains to it is ${m(W)} m wide.`,
    body: poly('fig-soil', [[40, y0 - 60], [x0, y0 - 60], [x0, y0], [510, y0 - (420 * d) / w], [510, 196], [40, 196]]) + poly('fig-water', [[x0, y0 - d], [x0 + w, y0 - d], [x0, y0]]) + line('fig-line-ink', 40, y0 - 60, x0, y0 - 60) + line('fig-line-ink', x0, y0 - 60, x0, y0) + line('fig-line-ink', x0, y0, 510, n(y0 - (420 * d) / w)) + dimensionLine({ y: 84, xs: [x0, x0 + w], above: [`${m(T)} m`], below: '' }) + dimText(x0 - 8, 88, 'curb', 'end') + dimText(396, 140, `${x}%`) + dimText(40, 224, `${s}% along the street, drained strip ${m(W)} m wide, not to scale`) });
}

export function figLiftBag({ M, h }) {
  const [x, top, low] = [200, 50, 270];
  return svgFigure({ height: 320, label: `Concrete block with a mass of ${M} kg on the bottom of the sea. A bag tied to it is open at the bottom, and the water surface in it is ${m(h)} m below the sea surface.`,
    body: rect('fig-water', 40, top, 380, low - top) + ground(40, 420, low) + rect('fig-member', x - 42, low - 44, 84, 44) + `<path class="fig-member" d="M ${x - 30} 150 C ${x - 44} 88 ${x + 44} 88 ${x + 30} 150 Z"/>` + line('fig-ink', x - 30, 150, x, low - 44) + line('fig-ink', x + 30, 150, x, low - 44) + verticalDimension({ x: 320, ys: [top, 150], labels: [`${m(h)} m`] }) + line('fig-guide', x + 40, 150, 326, 150) + dimText(x, 134, 'air', 'middle') + dimText(x + 54, low - 16, `block ${M} kg`) + dimText(44, 38, 'sea water') });
}

export function figReadings({ s1, s2, s3, dt }) {
  const [x0, y0] = [80, 60]; const X = (i) => x0 + 100 + i * 110; const Y = (s) => y0 + (130 * s) / s3; const pts = [[0, s1], [1, s2], [2, s3]];
  return svgFigure({ height: 260, label: `Settlement of a fill read three times, ${dt} months apart: ${s1}, ${s2} and ${s3} mm.`,
    body: line('fig-line-ink', x0, y0, 500, y0) + line('fig-line-ink', x0, y0, x0, 220) + dimText(500, 48, 'time', 'end') + dimText(40, 244, 'settlement') + pts.map(([i, s]) => line('fig-guide', X(i), y0, X(i), n(Y(s))) + circle('fig-ink-fill', X(i), Y(s), 5) + dimText(X(i) + 10, n(Y(s) + 18), `${s} mm`)).join('') + dimText((X(0) + X(1)) / 2, 48, `${dt} months`, 'middle') + dimText((X(1) + X(2)) / 2, 48, `${dt} months`, 'middle') });
}

export function figPulledPile({ d, L, T }) {
  const x = 220; const k = Math.min(16, 200 / L); const y = 90; const l = L * k;
  return svgFigure({ height: R(y + l + 40), label: `Bored pile ${m(d)} m in diameter and ${m(L)} m long in clay, pulled up at its top.`,
    body: rect('fig-soil', 50, y, 380, n(l + 26)) + ground(50, 430, y) + rect('fig-member', x - 16, y, 32, n(l)) + loadArrow(x, y - 4, x, 30) + verticalDimension({ x: 120, ys: [y, R(y + l)], labels: [''] }) + dimText(110, R(y + l / 2 + 5), `${m(L)} m`, 'end') + dimText(x + 30, y + 40, `pile ${m(d)} m in diameter`) + dimText(x + 30, R(y + l - 10), 'clay') });
}

export function figGabion({ b, q, g }) {
  const k = 62; const y = 256; const x = 280; const w = [b, b - 0.5, b - 1]; const out = [];
  w.forEach((a, i) => { out.push(rect('fig-member', n(x - a * k), y - (i + 1) * k, n(a * k), k), dimText(n(x - (a * k) / 2), y - i * k - 26, `${m(a)} m`, 'middle')); });
  return svgFigure({ height: 320, label: `Wall of three layers of gabions, each 1 m high, ${m(w[0])}, ${m(w[1])} and ${m(w[2])} m wide from the bottom up, with a straight back. The sand behind it is level.`,
    body: rect('fig-soil', x, y - 3 * k, 210, 3 * k) + ground(60, 500, y) + line('fig-line-ink', x, y - 3 * k, 490, y - 3 * k) + out.join('') + verticalDimension({ x: 74, ys: [y - 3 * k, y], labels: [''] }) + dimText(64, y - 1.5 * k + 5, '3 m', 'end') + line('fig-guide', 74, y - 3 * k, n(x - w[2] * k), y - 3 * k) + dimText(x + 20, y - 100, `sand ${g} kN/m³`) + dimText(x + 20, y - 76, `φ = ${q}°`) + dimText(x - b * k, 294, 'toe', 'middle') });
}

export function figTrenchPipe({ B, H, D }) {
  const k = Math.min(56, 170 / (H + D)); const x = 260; const top = 56; const w = (B * k) / 2; const r = (D * k) / 2; const y = top + (H + D) * k;
  return svgFigure({ height: R(y + 74), label: `Pipe with an outside diameter of ${m(D)} m in a trench ${m(B)} m wide, with ${m(H)} m of fill above the pipe.`,
    body: rect('fig-wall', 60, top, n(x - w - 60), n(y - top + 20)) + rect('fig-wall', n(x + w), top, n(460 - x - w), n(y - top + 20)) + rect('fig-wall', 60, n(y), 400, 20) + rect('fig-soil', n(x - w), top, n(2 * w), n(y - top)) + circle('fig-member', x, y - r, r) + circle('fig-hole', x, y - r, r * 0.8) + verticalDimension({ x: 136, ys: [top, R(top + H * k)], labels: [''] }) + dimText(126, R(top + (H * k) / 2 + 5), `${m(H)} m`, 'end') + line('fig-guide', 136, n(top + H * k), x, n(top + H * k)) + dimensionLine({ y: R(y + 36), xs: [R(x - w), R(x + w)], above: [''], below: '' }) + dimText(x, R(y + 60), `trench ${m(B)} m`, 'middle') + dimText(R(x + w + 14), R(y - r + 5), `pipe ${m(D)} m`) + dimText(x, 40, 'fill', 'middle') });
}

export function figTwoWells({ x, b, rw }) {
  const [a, c] = [150, 390]; const well = (p) => rect('fig-hole', p - 8, 60, 16, 180) + line('fig-ink', p - 8, 60, p - 8, 240) + line('fig-ink', p + 8, 60, p + 8, 240);
  return svgFigure({ height: 310, label: `Two wells ${x} m apart that reach through a water-bearing sand layer ${m(b)} m thick under clay. Each has a radius of ${rw} mm.`,
    body: rect('fig-wall', 40, 80, 460, 90) + rect('fig-soil', 40, 170, 460, 70) + rect('fig-wall', 40, 240, 460, 24) + ground(40, 500, 80) + well(a) + well(c) + arrow([a, 56], [a, 24]) + dimText(a + 16, 44, 'A') + dimText(c + 16, 44, 'B') + dimText(50, 130, 'clay') + dimText(50, 210, 'sand') + verticalDimension({ x: 270, ys: [170, 240], labels: [`${m(b)} m`] }) + dimensionLine({ y: 284, xs: [a, c], above: [''], below: '' }) + dimText(270, 304, `${x} m`, 'middle') });
}
