// Drawing parts of the plumbing Live Figures: pipes with water that moves, pumps, taps.
import { line } from './parts.js';

export const f1 = (x) => Number(x).toFixed(1);
export const pts = (list) => list.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
export const poly = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
export const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
export const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"/>`;
export const steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

// Beads that run along a line in the order of its points. speed is in drawing units per second; 0 gives nothing.
// The motion itself is in css/figures.css; one gap is 16 units.
export function flow(list, speed, waste = false) {
  if (!(Math.abs(speed) > 0.5)) return '';
  return `<polyline class="fig-flow${waste ? ' is-waste' : ''}" points="${pts(speed > 0 ? list : [...list].reverse())}" style="--pace:${(16 / clamp(Math.abs(speed), 8, 220)).toFixed(2)}s"/>`;
}
// A pipe along a line: wall, inside, water, beads.
export function pipe(list, { w = 12, wet = true, speed = 0, waste = false } = {}) {
  const p = pts(list); const layer = (cls, width) => `<polyline class="${cls}" points="${p}" stroke-width="${width}"/>`;
  return layer('fig-pipe-wall', w + 4) + layer('fig-pipe-in', w) + (wet ? layer(waste ? 'fig-pipe-waste' : 'fig-pipe-wet', w) : '') + flow(list, speed, waste);
}
export function pump(x, y, on, r = 17) {
  return `${dot(on ? 'fig-shear' : 'fig-member', x, y, r)}<g transform="translate(${f1(x)} ${f1(y)})"><g class="${on ? 'fig-spin' : ''}">${[0, 60, 120].map((a) => `<line class="fig-ink" x1="${-r + 5}" y1="0" x2="${r - 5}" y2="0" transform="rotate(${a})"/>`).join('')}</g></g>`;
}
// A tap at the end of a branch, with a drip of water when it runs.
export const tap = (x, y, on = true) => `${line('fig-line-ink', x - 12, y, x, y)}${line('fig-line-ink', x, y, x, y + 7)}${line('fig-ink', x - 9, y - 6, x - 1, y - 6)}${on ? flow([[x, y + 8], [x, y + 26]], 50) : ''}`;
