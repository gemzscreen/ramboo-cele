// Pratt truss, column loads and seismic building elevation. Exam figures:
// givens only.
import { metres as m, sub, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

export function figPrattTruss({ s, h, P1, P2, P3 }) {
  const x0 = 70; const k = 115; const X = (i) => x0 + i * k; const top = 56; const bot = top + Math.min(150, (k * h) / s);
  const bar = (i, a, j, b) => line('fig-ink', X(i), a, X(j), b);
  const out = [bar(0, bot, 4, bot), bar(1, top, 3, top), bar(0, bot, 1, top), bar(4, bot, 3, top), bar(1, top, 2, bot), bar(3, top, 2, bot), bar(1, top, 1, bot), bar(2, top, 2, bot), bar(3, top, 3, bot)];
  out.push(`<polygon class="fig-member" points="${X(0)},${bot} ${X(0) - 13},${bot + 22} ${X(0) + 13},${bot + 22}"/>`, ground(X(0) - 24, X(0) + 24, bot + 22));
  out.push(`<circle class="fig-member" cx="${X(4)}" cy="${bot + 11}" r="11"/>`, ground(X(4) - 24, X(4) + 24, bot + 22));
  [P1, P2, P3].forEach((P, i) => out.push(loadArrow(X(i + 1), bot + 5, X(i + 1), bot + 62, `${P} kN`, X(i + 1), bot + 88, 'middle')));
  for (const [i, y] of [[0, bot], [1, bot], [2, bot], [3, bot], [4, bot], [1, top], [2, top], [3, top]]) out.push(`<circle class="fig-hole" cx="${X(i)}" cy="${y}" r="4"/>`);
  [1, 2, 3].forEach((i) => out.push(inkText(X(i), top - 14, sub('U', i), 'middle')));
  out.push(inkText(X(0) - 16, bot - 10, sub('L', 0), 'end'), inkText(X(4) + 20, bot - 10, sub('L', 4)));
  [1, 2, 3].forEach((i) => out.push(inkText(X(i) + (i === 2 ? 0 : i === 1 ? -8 : 10), bot + (i === 2 ? -26 : -12), i === 2 ? '' : sub('L', i), i === 1 ? 'end' : 'start')));
  out.push(inkText(X(2) - 14, bot + 26, sub('L', 2), 'end'));
  out.push(dimensionLine({ y: bot + 116, xs: [0, 1, 2, 3, 4].map(X), above: [], below: `4 panels at ${m(s)} m` }), verticalDimension({ x: X(4) + 46, ys: [top, bot], labels: [''] }), dimText(X(4) + 40, (top + bot) / 2 + 2, `${m(h)} m`, 'end'));
  return svgFigure({ height: bot + 152, label: `Four-panel Pratt truss, panels ${m(s)} m long and ${m(h)} m high, pin at L0 and roller at L4. Loads of ${P1}, ${P2} and ${P3} kN hang from bottom joints L1, L2 and L3. Diagonals run from U1 and U3 down to L2.`, body: out.join('') });
}

export function figColumnLoads({ D, L, Lr, E }) {
  const cx = 170; const top = 150; const bot = 270;
  const out = [rect('fig-member', cx - 20, top, 40, bot - top), rect('fig-wall', cx - 70, bot, 140, 26), ground(cx - 110, cx + 110, bot + 26)];
  [[-54, 'D'], [0, 'L'], [54, sub('L', 'r')]].forEach(([dx, t]) => out.push(loadArrow(cx + dx, 60, cx + dx, 126, t, cx + dx, 48, 'middle')));
  out.push(line('fig-ink', cx - 74, 130, cx + 74, 130), line('fig-ink', cx - 74, 130, cx - 20, top), line('fig-ink', cx + 74, 130, cx + 20, top));
  out.push(loadArrow(cx + 76, 214, cx + 76, 158), loadArrow(cx + 76, 196, cx + 76, 250), `<g class="fig-load"><text x="${cx + 92}" y="211">E</text></g>`);
  const t = 330;
  [`dead, D = ${D} kN`, `floor live, L = ${L} kN`, `roof live, ${sub('L', 'r')}= ${Lr} kN`, `earthquake, E = ${E} kN,`, 'up or down'].forEach((s, i) => out.push(inkText(t, 96 + i * 32, s)));
  return svgFigure({ height: bot + 46, label: `Ground-floor column with axial loads: dead ${D} kN, floor live ${L} kN, roof live ${Lr} kN, all downward, and an earthquake effect of ${E} kN that may act up or down.`, body: out.join('') });
}

export function figSeismicBuilding({ n, h, W, Ca, Cv }) {
  const st = 46; const x = 130; const w = 210; const top = 30; const bot = top + n * st;
  const out = [];
  for (let i = 0; i < n; i++) out.push(rect('fig-member', x, top + i * st, w, 9));
  for (const cx of [x, x + 66, x + 134, x + w - 10]) out.push(rect('fig-member', cx, top + 9, 10, n * st - 9));
  out.push(ground(x - 30, x + w + 30, bot), verticalDimension({ x: x - 44, ys: [top, bot], labels: [`${n} × ${m(h)} m`].map(() => ''), side: 'left' }));
  out.push(`<text class="fig-dim-text" x="${x - 58}" y="${(top + bot) / 2}" text-anchor="middle" transform="rotate(-90 ${x - 58} ${(top + bot) / 2})">${n} × ${m(h)} m</text>`);
  const t = 400; const y = top + (n * st) / 2 - 40;
  [`W = ${W} kN in all`, `${sub('C', 'a')}= ${Ca}, ${sub('C', 'v')}= ${Cv}`, 'R = 8.5, I = 1.0', 'Zone 4'].forEach((s, i) => out.push(inkText(t, y + i * 32, s)));
  return svgFigure({ height: bot + 22, label: `Elevation of a ${n}-storey concrete frame building with storeys ${m(h)} m high. Total seismic weight ${W} kN, Ca ${Ca}, Cv ${Cv}, R 8.5, I 1.0, Seismic Zone 4.`, body: out.join('') });
}
