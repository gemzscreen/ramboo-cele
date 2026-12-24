// Lifting tongs, thick pipe, frame on two hinges, oxygen in a river, canal bend, plate that hangs in a jet, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { riverSag } from '../models/riverSag.js';
import { svgFigure, dimText, inkText, line, rect, ground, verticalDimension } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const many = (n, f) => [...Array(n + 1)].map((_, i) => f(i / n));
const f1 = (x) => x.toFixed(1);

// ---------- Lifting tongs ----------
const TG = { x: 210, y: 262, k: 170 };
export const tongsHook = (py) => (Math.atan2(0.3, Math.max(0.01, (TG.y - 0.4 * TG.k - py) / TG.k)) * 180) / Math.PI;
export const tongsJaw = (py) => (py - TG.y) / TG.k;
export function figLiveTongs(v, r) {
  const { x, y, k } = TG; const ya = y - 0.4 * k; const top = ya - (0.3 * k) / Math.tan((v.q * Math.PI) / 180); const yj = y + v.d * k; const slip = +r.FS.toPrecision(3) < 1; const [a, c] = [0.3 * k, 0.2 * k]; const out = [];
  out.push(rect(slip ? 'fig-moment' : 'fig-member', x - c, yj - 12, 2 * c, 56), line('fig-line-ink', x, top - 22, x, f1(top)), line('fig-line-shear', x, f1(top), x - a, ya), line('fig-line-shear', x, f1(top), x + a, ya), ...[-1, 1].flatMap((s) => [line('fig-line-ink', x + s * a, ya, x, y), line('fig-line-ink', x, y, x - s * c, f1(yj))]), ...[[x - a, ya], [x + a, ya], [x, y], [x - c, yj]].map((p) => dot('fig-ink-fill', ...p, 5)));
  out.push(arrowTo('fig-arrow-m', x - c - 18 - 5 * r.N, yj, x - c - 6, yj), tag('fig-moment-text', x - c - 14, yj - 14, `${n3(r.N)} kN`, 'end'), inkText(x, yj + 28, '10 kN', 'middle'));
  const [b, H] = [386, 220]; const bar = (cls, bx, m, s) => rect(cls, bx, b - H * m, 50, H * m) + inkText(bx + 25, b - H * m - 10, n3(m), 'middle') + dimText(bx + 25, b + 24, s, 'middle');
  out.push(bar(slip ? 'fig-moment' : 'fig-shear', 400, r.mu, 'needed'), bar('fig-wall', 490, v.m, 'present'), line('fig-dim', 380, b, 560, b), dimText(470, b + 50, 'friction', 'middle'), dimText(24, 28, `chains at ${v.q}°`), tag(slip ? 'fig-moment-text' : 'fig-shear-text', 578, 28, slip ? 'the block slips' : `safety ${n3(r.FS)}`, 'end'), handle('hook', x, f1(top)), handle('jaw', x + c, f1(yj)));
  return svgFigure({ height: 448, label: `Tongs that hold a block of 10 kN. The chains stand ${v.q} degrees from the vertical, and the jaws are ${v.d} m below the pin. The friction needed is ${n3(r.mu)}, and ${v.m} is present.`, body: out.join('') });
}

// ---------- Thick pipe ----------
const TP = { x: 160, y: 190, k: 1.06 };
export const thickInside = (px) => (2 * (TP.x - px)) / TP.k;
export const thickWall = (px, v) => (px - TP.x) / TP.k - v.di / 2;
export function figLiveThick(v, r) {
  const { x, y, k } = TP; const [gx, w, gy, H] = [350, 210, 300, 190]; const top = Math.max(r.si, r.mean); const X = (s) => gx + (w * (s - r.a)) / v.t; const Y = (s) => gy - (H * s) / top; const C = many(60, (t) => { const s = r.a + v.t * t; return [X(s), Y(((v.p * r.a * r.a) / r.k) * (1 + (r.b * r.b) / (s * s)))]; }); const out = [];
  out.push(dot(+r.Y.toPrecision(3) > 250 ? 'fig-moment' : 'fig-member', x, y, f1(r.b * k)), dot('fig-water', x, y, f1(r.a * k)));
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; const e = r.a * k - 4; out.push(arrowTo('fig-load', x + (e - 14) * Math.cos(a), y + (e - 14) * Math.sin(a), x + e * Math.cos(a), y + e * Math.sin(a))); }
  out.push(area('fig-moment', [[gx, gy], ...C, [gx + w, gy]]), path('fig-line-moment', C), line('fig-guide', gx, f1(Y(r.mean)), gx + w, f1(Y(r.mean))), line('fig-dim', gx, gy, gx + w, gy), tag('fig-moment-text', gx + 6, f1(Y(r.si) - 12), n3(r.si), 'start'), tag('fig-shear-text', gx + w - 6, f1(Y(r.so) + (gy - Y(r.so) > 44 ? 26 : -12)), n3(r.so), 'end'), dimText(gx, gy + 24, 'inside'), dimText(gx + w, gy + 24, 'outside', 'end'), dimText(gx + w / 2, gy + 50, 'hoop stress in the wall, MPa', 'middle'));
  out.push(dimText(24, 28, `bore ${v.di} mm, wall ${v.t} mm`), dimText(578, 28, `pressure ${v.p} MPa`, 'end'), handle('bore', f1(x - r.a * k), y), handle('wall', f1(x + r.b * k), y));
  return svgFigure({ height: 366, label: `Pipe with a bore of ${v.di} mm and a wall of ${v.t} mm under ${v.p} MPa. The hoop stress falls from ${n3(r.si)} MPa at the inside to ${n3(r.so)} MPa at the outside.`, body: out.join('') });
}

// ---------- Frame on two hinges ----------
const PF = { x: 116, y: 330, k: 26 };
export const portalKnee = (px, py) => ({ L: (px - PF.x) / PF.k, h: (PF.y - py) / PF.k });
export function figLivePortal(v, r) {
  const { x, y, k } = PF; const x2 = x + v.L * k; const t = y - v.h * k; const c = 52 / Math.max(r.Mk, r.Mm); const M = (s) => (20 * v.L * s) / 2 - (20 * s * s) / 2 - r.Mk; const B = many(80, (u) => [v.L * u, M(v.L * u)]); const out = [];
  out.push(rect('fig-shear', x, t - 92, v.L * k, 14), dimText((x + x2) / 2, t - 100, '20 kN/m', 'middle'));
  out.push(area('fig-moment', [[x, y], [x, t], [x - r.Mk * c, t]]), area('fig-moment', [[x2, y], [x2, t], [x2 + r.Mk * c, t]]), area('fig-moment', [[x, t], ...B.map(([s, q]) => [x + s * k, t + Math.min(q, 0) * c]), [x2, t]]), area('fig-shear', [[x, t], ...B.map(([s, q]) => [x + s * k, t + Math.max(q, 0) * c]), [x2, t]]));
  out.push(path('fig-line-ink', [[x, y], [x, t], [x2, t], [x2, y]]), ...[x, x2].map((a) => area('fig-member', [[a, y], [a - 11, y + 18], [a + 11, y + 18]]) + ground(a - 20, a + 20, y + 18)), arrowTo('fig-load', x - 50, y, x - 12, y), arrowTo('fig-load', x2 + 50, y, x2 + 12, y));
  out.push(dot('fig-ink-fill', x + r.x * k, t, 4), dot('fig-ink-fill', x2 - r.x * k, t, 4), tag('fig-moment-text', x - 8, t - r.Mk * c - 10, n3(r.Mk)), tag('fig-shear-text', (x + x2) / 2, t + r.Mm * c + 24, n3(r.Mm)), dimText(x - 14, y + 44, `${n3(r.H)} kN`, 'end'), dimText((x + x2) / 2, y + 68, `span ${v.L.toFixed(1)} m, height ${v.h.toFixed(1)} m`, 'middle'), dimText(24, 28, `beam ${v.q.toFixed(1)} times as stiff as a column`), dimText(578, 28, 'moments in kN·m', 'end'), handle('knee', x2, t));
  return svgFigure({ height: y + 82, label: `Frame on two hinges, span ${v.L} m, height ${v.h} m, with 20 kN/m on the beam. The knees carry ${n3(r.Mk)} and the middle ${n3(r.Mm)} kN·m.`, body: out.join('') });
}

// ---------- Oxygen in a river ----------
const OX = { x: 74, k: 40, y: 290, s: 24 };
export const oxygenTime = (px) => (px - OX.x) / OX.k;
export function figLiveOxygen(v, r) {
  const { x, k, y, s } = OX; const X = (t) => x + t * k; const Y = (o) => y - Math.max(0, o) * s; const C = (L0) => many(120, (u) => [X(12 * u), Y(8 - riverSag({ k1: 0.3, k2: v.k2, L0, D0: 1, t: 12 * u }).D)]); const out = [];
  out.push(rect('fig-water', x, Y(8), 12 * k, 8 * s));
  for (const o of [0, 2, 4, 6, 8]) out.push(line('fig-dim', x, Y(o), X(12), Y(o)), dimText(x - 8, Y(o) + 5, `${o}`, 'end'));
  for (const t of [0, 2, 4, 6, 8, 10, 12]) out.push(dimText(X(t), y + 24, `${t}`, 'middle'));
  out.push(line('fig-line-moment', x, Y(5), X(12), Y(5)), path('fig-guide', C(1e-9)), path('fig-line-shear', C(v.L0)), dot('fig-moment', X(r.tc), Y(r.Oc), 6), line('fig-guide', X(v.t), 62, X(v.t), y), dot('fig-shear', X(v.t), Y(r.O), 6));
  out.push(dimText(X(12), y + 48, 'days of travel', 'end'), dimText(24, 28, 'oxygen, mg/L (red: 5 for fish)'), tag(r.O < 5 ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `${r.O > 0 ? n3(r.O) : 'no oxygen'}${r.O > 0 ? ' mg/L' : ''} after ${v.t.toFixed(1)} days`, 'end'), handle('point', f1(X(v.t)), 62));
  return svgFigure({ height: y + 62, label: `Oxygen in a river below a sewer outlet with a demand of ${v.L0} mg/L. After ${v.t} days it is ${n3(Math.max(0, r.O))} mg/L. The lowest value, ${n3(Math.max(0, r.Oc))} mg/L, comes after ${n3(r.tc)} days.`, body: out.join('') });
}

// ---------- Canal bend ----------
const BF = { x: 40, y: 330, k: 7.6 };
export const bendRadius = (px) => (px - BF.x) / BF.k;
export function figLiveBendflow(v, r) {
  const { x, y, k } = BF; const arc = (q) => many(40, (t) => [x + q * k * Math.cos((t * Math.PI) / 2), y - q * k * Math.sin((t * Math.PI) / 2)]); const [i, o] = [arc(v.R - 2), arc(v.R + 2)]; const out = [];
  out.push(area('fig-water', [...o, ...[...i].reverse()]), path('fig-line-ink', i), path('fig-line-ink', o), path('fig-guide', arc(v.R)), dot('fig-ink-fill', x, y, 4), line('fig-dim', x, y, f1(x + v.R * k * 0.7071), f1(y - v.R * k * 0.7071)));
  const [a, b, g, s] = [350, 550, 290, 78]; const Y = (h) => g - h * s; const over = +r.out.toPrecision(3) > 2; const hi = Math.min(r.out, 2.2);
  out.push(area('fig-water', [[a, g], [a, Y(1.5 - r.d / 2)], [b, Y(hi)], [b, g]]), line('fig-guide', a, Y(1.5), b, Y(1.5)), rect('fig-wall', a - 14, Y(2), 14, 2 * s + 12), rect('fig-wall', b, Y(2), 14, 2 * s + 12), rect('fig-wall', a, g, b - a, 12), line(over ? 'fig-line-moment' : 'fig-line-shear', a, f1(Y(1.5 - r.d / 2)), b, f1(Y(hi))));
  out.push(tag('fig-shear-text', a + 8, f1(Y(1.5 - r.d / 2) + 24), n3(1.5 - r.d / 2), 'start'), tag(over ? 'fig-moment-text' : 'fig-shear-text', b - 8, f1(Y(1.5) + 26), `${n3(r.out)} m`, 'end'), dimText(a, Y(2) - 12, 'inside'), dimText(b, Y(2) - 12, 'outside', 'end'), dimText((a + b) / 2, g + 36, 'depths in m, 4 m wide', 'middle'), dimText(24, 28, `radius ${v.R.toFixed(1)} m, ${v.V.toFixed(1)} m/s`), tag('fig-moment-text', 578, 28, `${n3(1000 * r.d)} mm`, 'end'), handle('bend', f1(x + v.R * k), y));
  return svgFigure({ height: 372, label: `Canal bend with a radius of ${v.R} m at ${v.V} m/s. The water stands ${n3(1000 * r.d)} mm higher at the outside wall than at the inside wall.`, body: out.join('') });
}

// ---------- Plate in a jet ----------
const FL = { x: 270, y: 70, k: 220 };
export const flapJet = (py) => (py - FL.y) / FL.k;
export function figLiveFlap(v, r) {
  const { x, y, k } = FL; const q = (r.q * Math.PI) / 180; const E = [x + 1.2 * k * Math.sin(q), y + 1.2 * k * Math.cos(q)]; const G = [x + 0.6 * k * Math.sin(q), y + 0.6 * k * Math.cos(q)]; const j = y + v.y * k; const jx = x + v.y * k * Math.tan(q); const out = [];
  out.push(ground(x - 34, x + 34, y - 12), rect('fig-water', 110, j - 4, jx - 110, 8), rect('fig-member', 40, j - 14, 70, 28), line('fig-guide', x, y, x, y + 1.2 * k + 20), line('fig-line-ink', x, y, ...E.map(f1)), line('fig-line-ink', x + 5, y, f1(E[0] + 5), f1(E[1])), dot('fig-ink-fill', x + 2, y, 6), arrowTo('fig-load', ...G, G[0], G[1] + 30 + v.W * 0.05));
  const n = 24 + 0.7 * r.Fn; out.push(arrowTo('fig-arrow-m', jx + 8, j, jx + 8 + n * Math.cos(q), j - n * Math.sin(q)), tag('fig-moment-text', f1(jx + 18 + n * Math.cos(q)), f1(j - n * Math.sin(q) + 5), `${n3(r.Fn)} N`, 'start'), inkText(f1(E[0] + 16), f1(E[1] - 4), `${v.W} N`), verticalDimension({ x: 180, ys: [y, Math.round(j)], labels: [`${v.y.toFixed(2)} m`], side: 'left' }), dimText(24, 28, `jet 30 mm, ${v.V.toFixed(1)} m/s`), tag('fig-moment-text', 578, 28, `${n3(r.q)}° from the vertical`, 'end'), handle('jet', 75, f1(j)));
  return svgFigure({ height: 370, label: `Plate 1.2 m long and ${v.W} N in weight that hangs from a hinge in a jet of ${v.V} m/s. It rests at ${n3(r.q)} degrees from the vertical.`, body: out.join('') });
}
