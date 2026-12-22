// Column with different unbraced lengths about its two axes, seen from the two
// sides. Exam figure: givens only.
import { metres as m, sub, svgFigure, verticalDimension, inkText, line, rect } from './parts.js';

const pinAt = (x, y, up) => `<polygon class="fig-member" points="${x},${y} ${x - 12},${y + (up ? -18 : 18)} ${x + 12},${y + (up ? -18 : 18)}"/>`
  + line('fig-ink', x - 22, y + (up ? -18 : 18), x + 22, y + (up ? -18 : 18));

export function figSteelColumnBraced({ L, A, rx, ry, Fy }) {
  const top = 62; const bot = 282; const mid = (top + bot) / 2;
  const a = 110; const b = 290;
  const out = [];
  out.push(rect('fig-member', a - 11, top, 22, bot - top), rect('fig-member', b - 6, top, 12, bot - top));
  for (const x of [a, b]) out.push(pinAt(x, top, true), pinAt(x, bot, false));
  out.push(rect('fig-wall', b + 6, mid - 6, 60, 12), rect('fig-wall', b - 66, mid - 6, 60, 12));
  out.push(inkText(b + 12, mid - 16, 'girt'));
  out.push(verticalDimension({ x: 62, ys: [top, bot], labels: [''] }), `<text class="fig-dim-text" x="46" y="${mid}" text-anchor="middle" transform="rotate(-90 46 ${mid})">L = ${m(L)} m</text>`);
  out.push(verticalDimension({ x: b + 76, ys: [top, mid, bot], labels: ['L/2', 'L/2'] }));
  out.push(inkText(a, 24, 'strong axis', 'middle'), inkText(b, 24, 'weak axis', 'middle'));
  const t = 440;
  [`A = ${A} mm²`, `${sub('r', 'x')}= ${rx} mm`, `${sub('r', 'y')}= ${ry} mm`, `${sub('F', 'y')}= ${Fy} MPa`].forEach((s, i) => out.push(inkText(t, 116 + i * 32, s)));
  return svgFigure({
    height: 312,
    label: `Steel column ${m(L)} m long, pinned at both ends. For buckling about the strong axis it is unbraced over its full length; for buckling about the weak axis a girt braces it at mid-height. A ${A} mm², rx ${rx} mm, ry ${ry} mm, Fy ${Fy} MPa.`,
    body: out.join(''),
  });
}
