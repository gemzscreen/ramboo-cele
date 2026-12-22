// Drawing parts shared by the section, footing, soil and ramp figures.
// Beam-specific parts are in beamParts.js.
export { metres, sub, svgFigure, dimensionLine } from './beamParts.js';

export const dimText = (x, y, text, anchor = 'start') => `<text class="fig-dim-text" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
export const inkText = (x, y, text, anchor = 'start') => `<text class="fig-text" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
export const line = (cls, x1, y1, x2, y2) => `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
export const rect = (cls, x, y, w, h, rx = 0) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''}/>`;

// Vertical dimension line at x with ticks at each y; labels sit beside the
// segments, on the right unless side is 'left'.
export function verticalDimension({ x, ys, labels, side = 'right' }) {
  let s = line('fig-dim', x, ys[0], x, ys[ys.length - 1]);
  for (const y of ys) s += line('fig-dim', x - 5, y + 5, x + 5, y - 5);
  labels.forEach((text, i) => {
    s += dimText(side === 'left' ? x - 11 : x + 11, (ys[i] + ys[i + 1]) / 2 + 6, text, side === 'left' ? 'end' : 'start');
  });
  return s;
}

// Ground surface: a line with hatching under it.
export function ground(x1, x2, y) {
  let s = line('fig-ink', x1, y, x2, y);
  for (let x = x1 + 12; x <= x2; x += 14) s += line('fig-thin', x, y, x - 7, y + 8);
  return s;
}

// Straight load arrow from (x1, y1) to its tip at (x2, y2), in the load colour.
export function loadArrow(x1, y1, x2, y2, label = '', lx = 0, ly = 0, anchor = 'start') {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len; const uy = (y2 - y1) / len;
  const bx = x2 - 14 * ux; const by = y2 - 14 * uy;
  return `<g class="fig-load">${line('', x1, y1, bx, by).replace(' class=""', '')}`
    + `<polygon points="${x2},${y2} ${bx - 7 * uy},${by + 7 * ux} ${bx + 7 * uy},${by - 7 * ux}"/>`
    + `${label ? `<text x="${lx}" y="${ly}" text-anchor="${anchor}">${label}</text>` : ''}</g>`;
}
