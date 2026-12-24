// Concrete section, truss and steel column of the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, inkText, line, rect, verticalDimension, ground } from './parts.js';
import { steelColumnAxial } from '../models/steelColumnAxial.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
export const handle = (name, x, y) => `<g class="fig-load" data-drag="${name}"><circle class="fig-grab" cx="${x}" cy="${y}" r="30"/><circle class="fig-handle" cx="${x}" cy="${y}" r="10"/></g>`;
export const tag = (cls, x, y, text, anchor = 'middle') => `<text class="fig-text ${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
export const arrowTo = (cls, x1, y1, x2, y2) => {
  const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return '';
  const ux = (x2 - x1) / L; const uy = (y2 - y1) / L; const t = Math.min(13, L);
  return `<g class="${cls}">${line('', x1, y1, x2 - ux * t, y2 - uy * t)}<polygon points="${x2},${y2} ${x2 - ux * t - uy * 6},${y2 - uy * t + ux * 6} ${x2 - ux * t + uy * 6},${y2 - uy * t - ux * 6}"/></g>`;
};

// ---------- Singly reinforced beam: section, strains, forces ----------
const SEC = { x: 100, y: 52, k: 0.4, cover: 65 };
export const barDepth = (py) => (py - SEC.y) / SEC.k;
export function figLiveSection(v, r) {
  const { x, y, k, cover } = SEC; const w = v.b * k; const yd = y + v.d * k; const yb = y + (v.d + cover) * k; const yc = y + r.c * k; const ya = y + r.a * k;
  const sx = 370; const fx = 510; const top = (110 * r.c) / v.d; const bot = 110 - top; const bars = Math.max(2, Math.min(6, Math.round(v.As / 500)));
  const out = [rect('fig-member', x, y, w, yb - y), rect('fig-moment', x, y, w, ya - y), line('fig-guide', x - 6, yc, 610, yc), dimText(x + w + 8, yc - 6, 'N.A.')];
  for (let i = 0; i < bars; i++) out.push(`<circle class="fig-ink-fill" cx="${x + 20 + (i * (w - 40)) / (bars - 1)}" cy="${yd}" r="7"/>`);
  out.push(verticalDimension({ x: x - 22, ys: [y, yd], labels: [`d = ${v.d}`], side: 'left' }), dimText(x + w / 2, yb + 26, `b = ${v.b} mm`, 'middle'),
    line('fig-ink', sx, y, sx, yd), `<polygon class="fig-moment" points="${sx},${y} ${sx - top},${y} ${sx},${yc}"/>`, `<polygon class="fig-shear" points="${sx},${yc} ${sx + bot},${yd} ${sx},${yd}"/>`,
    tag('fig-moment-text', sx - 6, y - 12, '0.003'), tag('fig-shear-text', sx + 20, yd + 28, `ε = ${r.epsT.toFixed(4)}`),
    rect('fig-moment', fx, y, 44, ya - y), line('fig-thin', fx, y, fx, yd),
    arrowTo('fig-arrow-m', fx + 104, (y + ya) / 2, fx + 46, (y + ya) / 2), tag('fig-moment-text', fx + 76, y - 12, 'C'),
    arrowTo('fig-arrow-v', fx, yd, fx + 88, yd), tag('fig-shear-text', fx + 50, yd + 28, `T = ${n3(r.T)} kN`), handle('bars', x + w / 2, yd));
  return svgFigure({ height: yb + 44, label: `Concrete beam section ${v.b} mm wide with ${v.As} square millimeters of steel at a depth of ${v.d} mm. Neutral axis at ${n3(r.c)} mm, steel strain ${r.epsT.toFixed(4)}.`, body: out.join('') });
}

// ---------- Truss with a truck: two wheel loads at a fixed distance ----------
const TR = { x: 120, p: 96, y: 212 };
export const deckX = (px, v) => ((px - TR.x) / TR.p) * v.s;
export function figLiveTruss(v, r) {
  const { x, p, y } = TR; const top = y - (p * v.h) / v.s;
  const at = (j) => [x + p * Number(j[1]), j[0] === 'L' ? y : top]; const big = Math.max(...Object.values(r.members).map(Math.abs), 1);
  const out = [ground(x - 26, x + 26, y + 24), ground(x + 4 * p - 26, x + 4 * p + 26, y + 24), `<polygon class="fig-member" points="${x},${y} ${x - 14},${y + 24} ${x + 14},${y + 24}"/>`, `<circle class="fig-member" cx="${x + 4 * p}" cy="${y + 12}" r="11"/>`];
  const words = [];
  for (const [name, F] of Object.entries(r.members)) {
    const [a, b] = [at(name.slice(0, 2)), at(name.slice(2))]; const zero = Math.abs(F) < 0.05;
    out.push(`<line class="${zero ? 'fig-thin' : F > 0 ? 'fig-tension' : 'fig-compression'}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"${zero ? '' : ` stroke-width="${(2 + (7 * Math.abs(F)) / big).toFixed(1)}"`}/>`);
    if (zero || ['L1L2', 'L2L3'].includes(name)) continue;
    const mx = (a[0] + b[0]) / 2; const my = (a[1] + b[1]) / 2; const cls = F > 0 ? 'fig-shear-text' : 'fig-moment-text'; const t = n3(F);
    const post = { L0U1: [-12, 0, 'end'], L4U3: [12, 0, 'start'], U1L2: [6, 27, 'end'], U3L2: [-6, 27, 'start'], U1U2: [0, -12, 'middle'], U2U3: [0, -12, 'middle'], U1L1: [-8, 40, 'end'], U3L3: [8, 40, 'start'], L0L1: [8, -10, 'middle'], L3L4: [-8, -10, 'middle'] }[name];
    if (['U1L1', 'U3L3'].includes(name)) continue;
    words.push(tag(cls, mx + post[0], my + post[1], t, post[2]));
  }
  for (const j of ['L0', 'L1', 'L2', 'L3', 'L4', 'U1', 'U2', 'U3']) out.push(`<circle class="fig-hole" cx="${at(j)[0]}" cy="${at(j)[1]}" r="5"/>`);
  const X = (m) => x + (m / v.s) * p; const front = X(v.x); const rear = X(v.x - r.d); const yw = y + 62; const deck = [x, x + 4 * p];
  // The arrows hang below the deck, joined by the truck, so that the member forces stay readable.
  const wheel = (px, P, side) => { const off = px < deck[0] - 0.5 || px > deck[1] + 0.5; return `<g class="fig-load${off ? ' is-off' : ''}">${line('', px, y + 8, px, y + 30).replace(' class=""', '')}<polygon points="${px},${y + 46} ${px - 7},${y + 30} ${px + 7},${y + 30}"/><text x="${px + side * 16}" y="${y + 38}" text-anchor="${side < 0 ? 'end' : 'start'}">${P} kN</text></g>`; };
  out.push(line('fig-thin', 8, y + 1, x, y + 1), line('fig-thin', x + 4 * p, y + 1, 632, y + 1), ...words, wheel(rear, v.P2, -1), wheel(front, v.P1, 1),
    line('fig-dim', rear, yw, front, yw), line('fig-dim', rear, yw - 6, rear, yw + 6), line('fig-dim', front, yw - 6, front, yw + 6), dimText((rear + front) / 2, yw + 24, `${r.d} m`, 'middle'),
    line('fig-dim', x, y + 112, x + 4 * p, y + 112), dimText(x + 2 * p, y + 138, `4 panels of ${v.s.toFixed(1)} m`, 'middle'), handle('load', front, y + 8));
  return svgFigure({ height: y + 150, label: `Pratt truss of four panels under a truck. The front wheel load of ${v.P1} kN is ${v.x.toFixed(1)} m from the left support and the rear one of ${v.P2} kN is ${r.d} m behind it. Largest member force ${n3(big)} kN.`, body: out.join('') });
}

// ---------- Column curve ----------
const COL = { x: 84, y: 300, kx: 2.55, ky: 0.72 };
export const slenderFrom = (px) => (px - COL.x) / COL.kx;
export function figLiveColumn(v, r) {
  const { x, y, kx, ky } = COL; const X = (s) => x + s * kx; const Y = (f) => y - f * ky;
  const F = (s) => steelColumnAxial({ A: v.A, rx: 1000, ry: 1000, Lx: 0.001, Ly: s, Fy: v.Fy }).Fcr;
  const pts = Array.from({ length: 100 }, (_, i) => 1 + (i * 199) / 99); const euler = pts.filter((s) => (Math.PI ** 2 * 2e5) / s ** 2 <= v.Fy);
  const out = [line('fig-dim', x, y, X(204), y), line('fig-dim', x, y, x, 30)];
  for (const s of [50, 100, 150, 200]) out.push(line('fig-dim', X(s), y, X(s), y + 6), dimText(X(s), y + 28, `${s}`, 'middle'));
  for (const f of [100, 200, 300]) out.push(line('fig-dim', x - 6, Y(f), x, Y(f)), dimText(x - 12, Y(f) + 6, `${f}`, 'end'));
  out.push(dimText(X(100), y + 56, 'slenderness KL/r', 'middle'), dimText(x + 10, 24, 'critical stress, MPa'),
    line('fig-guide', x, Y(v.Fy), X(r.limit), Y(v.Fy)), `<polyline class="fig-path" points="${euler.map((s) => `${X(s).toFixed(1)},${Y((Math.PI ** 2 * 2e5) / s ** 2).toFixed(1)}`).join(' ')}"/>`,
    `<polyline class="fig-curve" points="${pts.map((s) => `${X(s).toFixed(1)},${Y(F(s)).toFixed(1)}`).join(' ')}"/>`,
    line('fig-guide', X(r.limit), y, X(r.limit), 50), dimText(X(r.limit) - 10, y - 14, 'inelastic', 'end'), dimText(X(r.limit) + 10, y - 14, 'elastic'),
    line('fig-guide', x, Y(r.Fcr), X(r.sl), Y(r.Fcr)), tag('fig-moment-text', X(r.sl) + (X(r.sl) < 200 ? 0 : -10), Y(r.Fcr) + 38, `${n3(r.Fcr)} MPa`, X(r.sl) < 200 ? 'start' : 'end'), handle('point', X(r.sl), Y(r.Fcr)));
  return svgFigure({ height: y + 70, label: `Column curve of steel with a yield stress of ${v.Fy} MPa. At a slenderness of ${n3(r.sl)} the critical stress is ${n3(r.Fcr)} MPa.`, body: out.join('') });
}
