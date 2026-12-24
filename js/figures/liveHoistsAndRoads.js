// Camera on a hoist, two loads over a pulley, two roads to the city, skid before a crash, chords toward a root and t test of two means, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, line, rect, ground } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const poly = (cls, list) => `<polyline class="${cls}" points="${pts(list)}"/>`;
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const ring = (cls, x, y, r) => `<circle class="${cls}" style="fill:none" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;

// ---------- Camera on a hoist ----------
const CM = { x: 300, g: 310, k: 4.4, cx: 390, cw: 190 };
export const hoistHeight = (py) => (CM.g - py) / CM.k;
export function figLiveCamera(v, r) {
  const { x, g, k, cx, cw } = CM; const c = x - v.d * k; const y = g - v.h * k; const q = (r.th * Math.PI) / 180;
  const out = [ground(30, x + 40, g), line('fig-thin', x - 12, g, x - 12, g - 60 * k - 14), line('fig-thin', x + 12, g, x + 12, g - 60 * k - 14), ...steps(12, (t) => line('fig-thin', x - 12, g - t * 60 * k, x + 12, g - t * 60 * k)), line('fig-line-shear', c, g, x, y), rect('fig-ink-fill', c - 12, g - 8, 24, 16)];
  if (r.th > 4) { const R = 44; out.push(poly('fig-ink fig-open', steps(16, (t) => [c + R * Math.cos(t * q), g - R * Math.sin(t * q)]))); } out.push(arrowTo('fig-arrow-v', x + 32, y, x + 32, y - 14 - 9 * v.v));
  const top = ((v.v / v.d) * 180) / Math.PI; const Y = (w) => g - (w / top) * 190; const X = (h) => cx + (h / 60) * cw; out.push(line('fig-ink', cx, g, cx + cw, g), line('fig-ink', cx, g, cx, g - 200), poly('fig-line-moment', steps(40, (t) => { const h = 60 * t; return [X(h), Y((((v.v * v.d) / (v.d * v.d + h * h)) * 180) / Math.PI)]; })), line('fig-guide', X(v.d), g, X(v.d), Y(top / 2)), line('fig-guide', cx, Y(top / 2), X(v.d), Y(top / 2)), dot('fig-dot-moment', X(v.h), Y(r.w), 6));
  out.push(dimText(cx, g + 22, 'height 0'), dimText(cx + cw, g + 22, '60 m', 'end'), tag('fig-moment-text', cx, g - 214, `turns ${n3(r.w)}°/s`, 'start'), dimText((c + x) / 2, g + 28, `${v.d} m`, 'middle'), tag('fig-shear-text', 30, 30, `${n3(r.th)}° above the ground`, 'start'), handle('hoist', x, y));
  return svgFigure({ height: g + 42, label: `Hoist ${v.h} m up, watched by a camera ${v.d} m away. The camera looks up at ${n3(r.th)} degrees and turns at ${n3(r.w)} degrees per second.`, body: out.join('') });
}

// ---------- Two loads over a pulley ----------
const PU = { x: 200, y: 66, r: 44, top: 130, k: 32, bar: 440, g: 330 };
export const loadPlace = (py, v) => (py - PU.top - 12 - v.A / 8) / PU.k; // the handle is in the middle of the load
export function figLivePulley(v, r) {
  const { x, y, r: R, top, k, bar, g } = PU; const ya = top + v.h * k; const yb = top + (5 - v.h) * k; const turn = (v.h * k) / R; const sa = 24 + v.A * 0.25; const sb = 24 + v.B * 0.25;
  const out = [rect('fig-wall', x - 80, 4, 160, 12), line('fig-line-ink', x, 16, x, y), `<circle class="fig-member" cx="${x}" cy="${y}" r="${R}"/>`, ...[0, 1, 2].map((i) => { const q = -turn + (i * 2 * Math.PI) / 3; return line('fig-ink', x, y, x + (R - 6) * Math.cos(q), y + (R - 6) * Math.sin(q)); }), dot('fig-ink-fill', x, y, 5)];
  out.push(line('fig-line-ink', x - R, y, x - R, ya), line('fig-line-ink', x + R, y, x + R, yb), rect('fig-moment', x - R - sa / 2, ya, sa, sa), rect('fig-shear', x + R - sb / 2, yb, sb, sb), tag('fig-moment-text', x - R - sa / 2 - 10, ya + sa / 2 + 5, `${v.A} kg`, 'end'), tag('fig-shear-text', x + R + sb / 2 + 10, yb + sb / 2 + 5, `${v.B} kg`, 'start'), tag('', x + R + 12, y + 5, `${v.M} kg`, 'start'));
  const all = (v.A - v.B) * 9.81 * v.h; const H = (all / (110 * 9.81 * 5)) * 240; const sum = v.A + v.B + v.M / 2; let q = g; out.push(line('fig-ink', bar - 14, g, bar + 60, g)); for (const [cls, z, text, tc] of [['fig-moment', v.A, 'heavier load', 'fig-moment-text'], ['fig-shear', v.B, 'lighter load', 'fig-shear-text'], ['fig-wall', v.M / 2, 'pulley', '']]) { const hh = (z / sum) * H; if (hh > 0.5) out.push(rect(cls, bar, q - hh, 44, hh)); if (hh > 15) out.push(tag(tc, bar + 52, q - hh / 2 + 5, text, 'start')); q -= hh; }
  out.push(dimText(bar + 22, g + 22, `${n3(all)} J`, 'middle'), tag('fig-moment-text', x, g + 46, `${n3(r.v)} m/s after ${n3(r.time)} s`), handle('load', x - R, ya + sa / 2));
  return svgFigure({ height: g + 58, label: `Loads of ${v.A} and ${v.B} kg on one rope over a pulley of ${v.M} kg. After a drop of ${n3(v.h)} m they move at ${n3(r.v)} m/s.`, body: out.join('') });
}

// ---------- Two roads to the city ----------
const RO = { x: 90, w: 420, g: 312, y: 80 };
export const splitPlace = (px, v) => ((px - RO.x) / RO.w) * v.q;
export function figLiveRoads(v, r) {
  const { x, w, g, y } = RO; const X = (q) => x + (q / v.q) * w; const high = Math.max(r.a + v.b * v.q, r.c + v.d * v.q); const Y = (t) => g - (t / high) * 170; const P = X(v.x);
  const A = steps(24, (t) => [x + t * w, y - 40 * Math.sin(Math.PI * t)]); const B = steps(24, (t) => [x + t * w, y + 34 * Math.sin(Math.PI * t)]); const out = [poly('fig-line-moment fig-open', A), poly('fig-line-shear fig-open', B)];
  const cars = (list, n, cls) => { for (let i = 0; i < n; i++) { const [a, b] = list[clamp(Math.round(((i + 0.5) / n) * 24), 1, 23)]; out.push(dot(cls, a, b, 4)); } }; cars(A, Math.min(22, Math.round(v.x / 2)), 'fig-dot-moment'); cars(B, Math.min(22, Math.round((v.q - v.x) / 2)), 'fig-dot-shear');
  out.push(dot('fig-ink-fill', x, y, 7), dot('fig-ink-fill', x + w, y, 7), dimText(x - 12, y + 5, 'suburb', 'end'), dimText(x + w + 12, y + 5, 'city'), tag('fig-moment-text', 300, 28, `road A ${n3(r.ta)} min`), tag('fig-shear-text', 300, 100, `road B ${n3(r.tb)} min`));
  out.push(line('fig-ink', x, g, x + w, g), line('fig-ink', x, g, x, g - 176), line('fig-ink', x + w, g, x + w, g - 176), line('fig-line-moment', x, Y(r.a), x + w, Y(r.a + v.b * v.q)), line('fig-line-shear', x, Y(r.c + v.d * v.q), x + w, Y(r.c)), line('fig-guide', X(r.even), g, X(r.even), g - 170), line('fig-thin', P, g, P, Math.min(Y(r.ta), Y(r.tb))), dot('fig-dot-moment', P, Y(r.ta), 5), dot('fig-dot-shear', P, Y(r.tb), 5));
  out.push(dimText(x, g + 40, 'all on B'), dimText(x + w, g + 40, 'all on A', 'end'), tag('', 300, g + 40, `${Math.round(100 * v.x)} cars on A, ${Math.round(100 * (v.q - v.x))} on B`), handle('split', P, g));
  return svgFigure({ height: g + 54, label: `${n3(100 * v.x)} cars per hour use road A and need ${n3(r.ta)} minutes. ${n3(100 * (v.q - v.x))} use road B and need ${n3(r.tb)} minutes. The two times are equal with ${n3(100 * r.even)} cars on road A.`, body: out.join('') });
}

// ---------- Skid before a crash ----------
const SK = { x: 480, k: 6.6, g: 130, y: 330 };
export const skidStart = (px) => (SK.x - px) / SK.k;
export function figLiveSkid(v, r) {
  const { x, k, g, y } = SK; const X = (s) => x - s * k; const m = v.G / 100; const R = (px) => g - (px - x) * m; const x0 = X(v.s); const car = (cls, px) => { const b = R(px); return `<g>${area(cls, [[px, b - 6], [px, b - 18], [px - 12, b - 20], [px - 20, b - 32], [px - 40, b - 32], [px - 50, b - 19], [px - 58, b - 16], [px - 58, b - 6]])}${dot('fig-ink-fill', px - 14, b - 5, 5)}${dot('fig-ink-fill', px - 45, b - 5, 5)}</g>`; };
  const out = [area('fig-wall', [[10, R(10)], [590, R(590)], [590, g + 46], [10, g + 46]]), rect('fig-member', x + 2, R(x + 40) - 46, 84, 40), line('fig-line-moment', x0, R(x0) + 5, x, R(x) + 5), line('fig-line-moment', x0, R(x0) + 11, x, R(x) + 11), car('fig-shear', x)];
  const U = 150; const Y = (s) => y - (s / U) * 130; out.push(line('fig-ink', X(60), y, x, y), poly('fig-line-moment', steps(60, (t) => [x0 + t * (x - x0), Y(Math.sqrt(Math.max(0, r.U * r.U - r.lost * t)))])), line('fig-guide', x0, R(x0) + 11, x0, Y(r.U)), line('fig-ink', x, y, x, Y(v.V)), dot('fig-dot-moment', x0, Y(r.U), 6), dot('fig-dot-shear', x, Y(v.V), 6));
  out.push(tag('fig-shear-text', x + 14, Y(v.V) + (v.V < 20 ? -2 : 5), `${v.V} km/h`, 'start'), tag('fig-moment-text', X(60), y + 28, `${n3(r.U)} km/h at the start of ${v.s} m of marks`, 'start'), handle('start', x0, R(x0) + 8));
  return svgFigure({ height: y + 40, label: `Skid marks of ${v.s} m end at a truck that the car hits at ${v.V} km/h. The car went ${n3(r.U)} km/h when the skid began.`, body: out.join('') });
}

// ---------- Chords toward a root ----------
const CH = { x: 60, k: 125, y: 220, s: 3.4 };
export const chordEnd = (px) => (px - CH.x) / CH.k;
export function figLiveChord(v, r) {
  const { x, k, y, s } = CH; const f = (z) => z ** 3 + 2 * z - 20; const X = (z) => x + z * k; const Y = (z) => y - z * s; const out = [line('fig-ink', x - 20, y, X(4.1), y), ...[0, 1, 2, 3, 4].map((z) => line('fig-dim', X(z), y - 5, X(z), y + 5) + dimText(X(z), y + (z < 3 ? -12 : 24), z, 'middle')), poly('fig-line-ink fig-open', steps(80, (t) => [X(4 * t), Y(f(4 * t))]))];
  r.steps.forEach(([lo, z], i) => out.push(`<g opacity="${i === r.steps.length - 1 ? 1 : 0.45}">${line('fig-line-shear', X(lo), Y(f(lo)), X(v.b), Y(f(v.b)))}</g>`, line('fig-guide', X(z), y, X(z), Y(f(z))), dot('fig-dot-shear', X(z), y, 4)));
  out.push(dot('fig-dot-moment', X(r.root), y, 5), dot('fig-ink-fill', X(v.a), Y(f(v.a)), 4), dot('fig-ink-fill', X(v.b), Y(f(v.b)), 4), tag('fig-shear-text', x, 30, `estimate ${n3(r.x)}`, 'start'), tag('fig-moment-text', x, 54, `root ${r.root.toFixed(4)}`, 'start'), handle('lower', X(v.a), y + 88), handle('upper', X(v.b), y + 88), line('fig-guide', X(v.a), y + 78, X(v.a), Y(f(v.a))), line('fig-guide', X(v.b), y + 78, X(v.b), Y(f(v.b))));
  return svgFigure({ height: y + 108, label: `Curve x cubed plus 2x minus 20 between ${n3(v.a)} and ${n3(v.b)}. After ${v.k} ${v.k === 1 ? 'chord' : 'chords'} the estimate of the root is ${n3(r.x)}; the root is ${r.root.toFixed(4)}.`, body: out.join('') });
}

// ---------- t test of two means ----------
const TT = { x: 300, m: 32, k: 24, y: 270 };
export const meanPlace = (px) => TT.m + (px - TT.x) / TT.k;
export function figLiveTtest(v, r) {
  const { x, m, k, y } = TT; const X = (z) => x + (z - m) * k; const e = v.s / Math.sqrt(v.n); const bell = (mean, s, h) => steps(80, (t) => { const z = mean + (t * 8 - 4) * s; return [clamp(X(z), 4, 596), y - h * Math.exp(-((z - mean) ** 2) / (2 * s * s))]; }); const wide = 60; const tall = clamp(wide * Math.sqrt(v.n), wide, 190);
  const out = [line('fig-ink', 10, y, 590, y), ...[22, 27, 32, 37, 42].map((z) => line('fig-dim', X(z), y, X(z), y + 6) + dimText(X(z), y + 24, z, 'middle')), poly('fig-thin fig-open', bell(v.m1, v.s, wide)), poly('fig-thin fig-open', bell(v.m2, v.s, wide)), `<g opacity="0.8">${area('fig-moment', bell(v.m1, e, tall))}${area('fig-shear', bell(v.m2, e, tall))}</g>`];
  out.push(line('fig-guide', X(v.m1), y, X(v.m1), y - tall), line('fig-guide', X(v.m2), y, X(v.m2), y - tall), tag('fig-moment-text', 14, 24, `mix A ${n3(v.m1)} MPa`, 'start'), tag('fig-shear-text', 586, 24, `mix B ${n3(v.m2)} MPa`, 'end'), tag('', 300, y + 50, `t = ${n3(r.t)}: ${r.P <= 5 ? 'significant at the 5% level' : 'could be luck'}`), handle('second', X(v.m2), y - tall - 4), handle('first', X(v.m1), y - tall / 2));
  return svgFigure({ height: y + 64, label: `Two mixes with mean strengths of ${n3(v.m1)} and ${n3(v.m2)} MPa from ${v.n} cylinders each. The value of t is ${n3(r.t)}, and luck alone gives this in ${n3(r.P)} percent of such tests.`, body: out.join('') });
}
