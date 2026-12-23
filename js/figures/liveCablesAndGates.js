// Cable with two loads, block hauled up an incline, sluice gate with a jump, settling jar, trapezoidal footing and tilted cylinder, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { metres as m, svgFigure, dimText, inkText, line, rect } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const poly = (cls, list) => `<polyline class="${cls}" points="${pts(list)}"/>`;
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;

// ---------- Cable with two loads ----------
const CB = { x: 60, y: 76, k: 26, L: 20 };
export const cablePlace = (px) => (px - CB.x) / CB.k;
export const cableSag = (py) => (py - CB.y) / CB.k;
export function figLiveCable(v, r) {
  const { x, y, k, L } = CB; const X = (a) => x + a * k; const Y = (s) => y + s * k; const len = (P) => 14 + P * 0.7; const pull = (T) => clamp((T / r.Tmax) * 5, 2, 5); const part = (a, b, T) => `<line class="fig-line-shear" stroke-width="${pull(T).toFixed(1)}" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;
  const A = [X(0), y]; const B = [X(v.b), Y(r.yb)]; const C = [X(v.c), Y(r.yc)]; const D = [X(L), y]; const near = C[0] - B[0] < 90;
  const out = [rect('fig-soil', x - 22, y - 26, 22, 60), rect('fig-soil', X(L), y - 26, 22, 60), line('fig-line-ink', x, y - 26, x, y + 34), line('fig-line-ink', X(L), y - 26, X(L), y + 34), line('fig-guide', x, y, X(L), y),
    part(A, B, r.TA), part(B, C, r.TM), part(C, D, r.TD), arrowTo('fig-arrow-m', B[0], B[1] + 8, B[0], B[1] + 14 + len(v.P1)), arrowTo('fig-arrow-m', C[0], C[1] + 8, C[0], C[1] + 14 + len(v.P2)),
    tag('fig-moment-text', B[0] - (near ? 10 : 0), B[1] + 34 + len(v.P1), `${v.P1} kN`, near ? 'end' : 'middle'), tag('fig-moment-text', C[0] + (near ? 10 : 0), C[1] + 34 + len(v.P2), `${v.P2} kN`, near ? 'start' : 'middle'),
    tag('fig-shear-text', x, 34, `${n3(r.TA)} kN`, 'start'), tag('fig-shear-text', X(L), 34, `${n3(r.TD)} kN`, 'end'), dimText(X(L / 2), 34, `level pull ${n3(r.H)} kN everywhere`, 'middle'), handle('B', ...B), handle('C', ...C)];
  return svgFigure({ height: 352, label: `Cable over 20 m with ${v.P1} kN at ${m(v.b)} m and ${v.P2} kN at ${m(v.c)} m. The largest pull is ${n3(r.Tmax)} kN.`, body: out.join('') });
}

// ---------- Block hauled up an incline ----------
const HB = { x: 36, y: 296, k: 75, len: 4.2, from: 1.2, gx: 420, gw: 190, gy: 250, gk: 62, t1: 2.5 };
export const HAUL_ROOM = 2.6;
export const haulTime = (px) => ((px - HB.gx) / HB.gw) * HB.t1;
export const haulSlope = (px, py) => (Math.atan2(HB.y - py, px - HB.x) * 180) / Math.PI;
export function figLiveHaul(v, r, solve) {
  const { x, y, k, len, from, gx, gw, gy, gk, t1 } = HB; const q = (v.th * Math.PI) / 180; const at = (s, up = 0) => [x + s * k * Math.cos(q) - up * Math.sin(q), y - s * k * Math.sin(q) - up * Math.cos(q)]; const go = clamp(r.x, -from + 0.35, HAUL_ROOM); const floor = y + 40;
  const p = at(len, 20); const R = 13; const hx = p[0] + R; const drop = clamp(v.h - clamp(r.x, -1, v.h), 0, 2.6); const by = floor - drop * k - 34; const s = from + go; const slack = r.state === 'up' && v.t > r.tL; const rope = [at(s + 0.32, 20), [p[0] - R * Math.sin(q), p[1] - R * Math.cos(q)]];
  const X = (t) => gx + (t / t1) * gw; const Y = (d) => gy - clamp(d, -1, HAUL_ROOM) * gk; const end = at(len); const curve = steps(80, (f) => [X(f * t1), Y(solve({ ...v, t: f * t1 }).x)]);
  const out = [area('fig-soil', [[x, y], end, [end[0], floor], [x, floor]]), poly('fig-line-ink', [[x, y], end]), line('fig-line-ink', end[0], end[1], end[0], floor), line('fig-ink', end[0], floor, 400, floor), slack ? '' : line('fig-ink', ...rope[0], ...rope[1]), line('fig-ink', hx, p[1], hx, by), dot('fig-member', ...p, R), dot('fig-ink-fill', ...p, 3), line('fig-ink', ...end, ...p),
    `<g transform="translate(${at(s)[0].toFixed(1)} ${at(s)[1].toFixed(1)}) rotate(${(-v.th).toFixed(2)})">${rect('fig-member', -24, -40, 48, 40, 3)}</g>`, rect('fig-member', hx - 4, by, 38, 34, 3), inkText(hx + 15, by + 23, 'B', 'middle'), inkText(...at(s, 14), 'A', 'middle'),
    line('fig-guide', ...at(from, 0), ...at(from, 58)),
    line('fig-dim', gx, Y(0), gx + gw, Y(0)), line('fig-dim', gx, Y(-1), gx, Y(HAUL_ROOM)), poly('fig-line-shear', curve), r.tL !== null && r.tL < t1 ? line('fig-guide', X(r.tL), Y(-0.6), X(r.tL), Y(2.2)) + dimText(X(r.tL), Y(-0.6) + 24, 'B lands', 'middle') : '', dimText(gx, 40, 'travel of A up the slope, m'), dimText(gx - 8, Y(2) + 6, '2', 'end'), dimText(gx - 8, Y(1) + 6, '1', 'end'), dimText(gx - 8, Y(0) + 6, '0', 'end'), dimText(gx + gw, Y(0) + 26, `${t1} s`, 'end'), handle('time', X(v.t), Y(r.x)), handle('slope', ...at(0.5 * len, 0))];
  return svgFigure({ height: floor + 20, label: `Block A of ${v.m1} kg on a slope of ${v.th} degrees, tied over a pulley to block B of ${v.m2} kg. After ${v.t} s it has moved ${n3(Math.abs(r.x))} m ${r.state === 'down' ? 'down' : 'up'} the slope.`, body: out.join('') });
}

// ---------- Sluice gate and jump ----------
const SG = { x: 20, gate: 230, jet: 290, j1: 400, j2: 480, end: 620, y: 290, k: 52 };
export const sluiceLevel = (py) => (SG.y - py) / SG.k;
export function figLiveSluice(v, r) {
  const { x, gate, jet, j1, j2, end, y, k } = SG; const Y = (d) => y - d * k; const E = v.y1 + r.V1 ** 2 / 19.62; const smooth = (a, b, x1, x2) => steps(12, (t) => [x1 + (x2 - x1) * t, Y(a + (b - a) * t * t * (3 - 2 * t))]);
  const down = [...smooth(v.w, r.y2, gate + 10, jet), ...smooth(r.y2, r.y3, j1, j2), [end, Y(r.y3)]]; const push = clamp(r.F * 1.3, 8, 150); const swirl = r.y3 - r.y2 > 0.25;
  const out = [area('fig-water', [[x, y], [x, Y(v.y1)], [gate, Y(v.y1)], [gate, Y(v.w)], ...down, [end, y]]), line('fig-line-shear', x, Y(v.y1), gate, Y(v.y1)), poly('fig-line-shear', down), rect('fig-soil', x, y, end - x, 18), line('fig-line-ink', x, y, end, y), rect('fig-wall', gate, Math.min(Y(v.y1) - 34, Y(v.w) - 40), 10, Y(v.w) - Math.min(Y(v.y1) - 34, Y(v.w) - 40)),
    poly('fig-guide-arc', [[x, Y(E)], [j1, Y(E)], [j2, Y(E - r.loss)], [end, Y(E - r.loss)]]), dimText(end, Y(E - r.loss) - 10, 'energy line', 'end'), swirl ? `<path class="fig-thin" fill="none" d="M${j2 - 44},${Y(r.y2 + (r.y3 - r.y2) * 0.35).toFixed(1)} a12,9 0 1 1 20,6"/>` : '',
    arrowTo('fig-arrow-m', gate - 4 - push, Y((v.y1 + v.w) / 2.6), gate - 4, Y((v.y1 + v.w) / 2.6)), tag('fig-moment-text', gate - 14, Y((v.y1 + v.w) / 2.6) - 12, `${n3(r.F)} kN/m`, 'end'), dimText(jet + 46, y + 42, `jet ${m(r.y2)} m`, 'middle'), dimText(j2 + 60, y + 42, `after ${m(r.y3)} m`, 'middle'), dimText(x + 60, y + 42, `${m(v.y1)} m`, 'middle'), handle('level', x + 60, Y(v.y1)), handle('gate', gate + 5, Y(v.w))];
  return svgFigure({ height: y + 56, label: `Sluice gate open ${m(v.w)} m with water ${m(v.y1)} m deep upstream. ${n3(r.q)} cubic meters a second pass for each meter, and the jump raises the jet to ${n3(r.y3)} m.`, body: out.join('') });
}

// ---------- Settling jar ----------
const SJ = { x: 130, y: 40, k: 1.2, H: 200, w: 62, step: 76, sizes: [0.04, 0.02, 0.01, 0.005, 0.002], by: 358, bw: 442, t1: 60 };
const GRAINS = Array.from({ length: 26 }, (_, i) => [((i * 37) % 53) / 53, (i + 0.5) / 26]);
export const sampleDepth = (py) => (py - SJ.y) / SJ.k;
export const jarTime = (px) => ((px - SJ.x) / SJ.bw) * SJ.t1;
export function figLiveJar(v, r) {
  const { x, y, k, H, w, step, sizes, by, bw, t1 } = SJ; const bottom = y + H * k;
  const jars = sizes.map((d, i) => { const x0 = x + i * step; const fall = r.fall[i]; const left = GRAINS.filter(([, f]) => f * H + fall < H); const down = GRAINS.length - left.length; const size = 2 + 2.4 * Math.sqrt(d / 0.04);
    return rect('fig-water', x0, y, w, H * k) + left.map(([a, f]) => dot('fig-ink-fill', x0 + 6 + a * (w - 12), y + (f * H + fall) * k, size.toFixed(1))).join('') + (down ? rect('fig-wall', x0, bottom - down * 0.7, w, down * 0.7) : '') + `<path class="fig-ink-line" d="M${x0},${y - 12} V${bottom} H${x0 + w} V${y - 12}"/>` + dimText(x0 + w / 2, bottom + 26, `${d}`, 'middle'); }).join('');
  const Y = y + v.L * k; const last = x + 4 * step + w;
  const out = [jars, line('fig-line-moment', x - 30, Y, last + 12, Y), dimText(x - 46, bottom + 26, 'mm', 'end'), handle('sample', x - 30, Y), tag('fig-moment-text', last + 14, Y - 10, 'sample', 'start'), tag('fig-moment-text', last + 14, Y + 18, `${v.L} mm`, 'start'), line('fig-dim', x, by, x + bw, by), dimText(x, by - 20, `${v.t} minutes`), dimText(x + bw, by + 30, `${t1}`, 'end'), dimText(x, by + 30, '0'), handle('time', x + (v.t / t1) * bw, by)];
  return svgFigure({ height: by + 42, label: `Five jars with grains of 0.04 to 0.002 mm after ${v.t} minutes. ${r.d === null ? 'Nothing has settled yet.' : `At a depth of ${v.L} mm the largest grain left is ${n3(r.d)} thousandths of a millimeter.`}`, body: out.join('') });
}

// ---------- Trapezoidal footing ----------
const TF = { x: 60, y: 190, k: 36 };
export const planPlace = (px) => (px - TF.x) / TF.k;
export function figLivePlan(v, r) {
  const { x, y, k } = TF; const X = (a) => x + a * k; const half = (b) => (clamp(b, 0, 9) * k) / 2; const c2 = 0.4 + v.S; const col = (a) => rect('fig-ink-fill', X(a) - 9, y - 9, 18, 18); const size = (P) => 26 + P * 0.03; const ok = r.fits;
  const plan = [[X(0), y - half(r.B1)], [X(r.L), y - half(r.B2)], [X(r.L), y + half(r.B2)], [X(0), y + half(r.B1)]];
  const out = [ok ? area('fig-shear', plan) : area('fig-moment', [[X(0), y - 40], [X(r.L), y - 40], [X(r.L), y + 40], [X(0), y + 40]]), ok ? `<polygon class="fig-ink-line" points="${pts(plan)}"/>` : '', line('fig-line-ink', X(0), 40, X(0), 352), line('fig-guide', X(0) - 20, y, X(r.L) + 16, y), line('fig-guide', X(r.L / 2), y - 26, X(r.L / 2), y + 26), col(0.4), col(c2),
    dot('fig-ink-line', X(0.4), y, (size(v.P1) / 2).toFixed(1)), dot('fig-ink-line', X(c2), y, (size(v.P2) / 2).toFixed(1)), arrowTo('fig-arrow-m', X(r.x), 26, X(r.x), y - 4), tag('fig-moment-text', X(r.x) + 12, 26, `${n3(r.P)} kN at ${n3(r.x)} m`, 'start'),
    ok ? tag('fig-shear-text', X(0), 376, `${n3(r.B1)} m`, 'middle') : tag('fig-moment-text', X(0), 376, 'no trapezoid of this length works', 'start'), ok ? tag('fig-shear-text', X(r.L), 376, `${n3(r.B2)} m`) : '', handle('column', X(c2), y), handle('end', X(r.L), y + 58)];
  return svgFigure({ height: 392, label: `Plan of a footing ${m(r.L)} m long under columns of ${v.P1} and ${v.P2} kN. ${ok ? `It is ${n3(r.B1)} m wide at the left end and ${n3(r.B2)} m at the right end.` : 'No trapezoid of this length gives a uniform pressure.'}`, body: out.join('') });
}

// ---------- Tilted cylinder ----------
const TL = { x: 230, y: 200, k: 190 };
export const tiltAt = (px, py) => (Math.atan2(px - TL.x, TL.y - py) * 180) / Math.PI;
export function figLiveLog(v, r) {
  const { x, y, k } = TL; const a = (v.q * Math.PI) / 180; const at = (dx, up) => [x + (dx * Math.cos(a) + up * Math.sin(a)) * k, y + (dx * Math.sin(a) - up * Math.cos(a)) * k]; const G = at(0, v.h / 2 - r.draft); const lift = r.BM * Math.tan(a); const B = at(lift, -r.draft / 2 + (lift * Math.tan(a)) / 2); const M = at(0, r.BM - r.draft / 2);
  const body = [[-v.D / 2, v.h - r.draft], [v.D / 2, v.h - r.draft], [v.D / 2, -r.draft], [-v.D / 2, -r.draft]].map(([p, q]) => at(p, q)); const good = r.GM > 0; const low = 392; const shown = M[1] > 14 && M[1] < low;
  const out = [rect('fig-water', 10, y, 440, low - y), area('fig-member', body), `<polygon class="fig-ink-line" points="${pts(body)}"/>`, line('fig-line-shear', 10, y, 450, y), line('fig-guide', ...at(0, -r.draft - 0.08), ...at(0, v.h - r.draft + 0.2)),
    arrowTo('fig-arrow-m', G[0], G[1] - 80, G[0], G[1] - 4), arrowTo('fig-arrow-v', B[0], Math.min(low - 4, B[1] + 84), B[0], B[1] + 4), dot('fig-ink-fill', ...G, 5), dot('fig-ink-fill', ...B, 5), inkText(G[0] - 12, G[1] - 6, 'G', 'end'), inkText(B[0] + 12, B[1] + 6, 'B'), shown ? dot('fig-ink-fill', ...M, 6) + inkText(M[0] + 14, Math.abs(M[1] - B[1]) < 36 ? Math.min(M[1] - 8, B[1] - 18) : M[1] - 8, 'M') : '',
    tag(good ? 'fig-shear-text' : 'fig-moment-text', 470, 70, good ? 'it comes back' : 'it tips over', 'start'), dimText(470, 104, `GM ${n3(1000 * r.GM)} mm`.replace('-', '−')), dimText(470, 138, `draft ${n3(1000 * r.draft)} mm`), handle('tilt', ...at(0, v.h - r.draft + 0.2))];
  return svgFigure({ height: low + 8, label: `Wooden cylinder ${m(v.D)} m wide and ${m(v.h)} m high floating, tilted ${v.q} degrees. The metacenter is ${n3(Math.abs(1000 * r.GM))} mm ${good ? 'above' : 'below'} the center of gravity.`, body: out.join('') });
}
