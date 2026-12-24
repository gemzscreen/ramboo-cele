// Post held by a spring, strut on timber, wall in an earthquake, creep below a dam, light under water, routes on a street grid, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, line, rect, ground, loadArrow } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>`;
const many = (n, f) => [...Array(n + 1)].map((_, i) => f(i / n));
const rad = (q) => (q * Math.PI) / 180;

// ---------- Post held by a spring ----------
const BR = { x: 160, y: 306, l: 196, gx: 340, gy: 290, ky: 2.05, kx: 0.78 };
export const braceLoad = (py) => (BR.gy - py) / BR.ky;
export function figLiveBrace(v, r) {
  const { x, y, l, gx, gy, kx, ky } = BR; const a = r.down ? 0.75 : Math.min((r.lean * 0.0022), 0.6); const tx = x + l * Math.sin(a); const ty = y - l * Math.cos(a); const out = [ground(60, 262, y)];
  const turns = 8; const sx = 40; const step = (tx - 10 - sx) / (turns + 1); const zig = [[sx, ty], [sx + step / 2, ty]]; for (let i = 0; i < turns; i++) zig.push([sx + step * (i + 1), ty + (i % 2 ? 9 : -9)]); zig.push([tx - step / 2 - 6, ty], [tx, ty]);
  if (!r.down) out.push(line('fig-line-ink', sx, ty - 26, sx, ty + 26), path('fig-line-shear', zig));
  out.push(line('fig-guide', x, y, x, y - l - 20), area(r.down ? 'fig-moment' : 'fig-member', [[x - 6 * Math.cos(a), y - 6 * Math.sin(a)], [tx - 6 * Math.cos(a), ty - 6 * Math.sin(a)], [tx + 6 * Math.cos(a), ty + 6 * Math.sin(a)], [x + 6 * Math.cos(a), y + 6 * Math.sin(a)]]), dot('fig-ink-fill', x, y, 5), loadArrow(tx, ty - 24 - v.P * 0.24, tx, ty - 6), dimText(24, 28, `${v.P} kN on the post`), dimText(24, y + 38, 'lean drawn larger'));
  const X = (d) => gx + d * kx; const Y = (p) => gy - p * ky; const last = r.Pc * (1 - v.d0 / 290);
  out.push(line('fig-dim', gx, gy, gx + 300 * kx, gy), line('fig-dim', gx, gy, gx, Y(108)), path('fig-line-moment', many(60, (t) => { const p = last * t; return [X((r.Pc * v.d0) / (r.Pc - p)), Y(p)]; }).filter((q) => q[1] >= Y(106))));
  if (r.Pc <= 104) out.push(line('fig-guide', gx, Y(r.Pc), gx + 300 * kx, Y(r.Pc)), dimText(gx + 300 * kx, Y(r.Pc) - 8, `limit ${n3(r.Pc)} kN`, 'end'));
  for (const d of [100, 200, 300]) out.push(line('fig-dim', X(d), gy, X(d), gy + 6), dimText(X(d), gy + 24, `${d}`, 'middle'));
  for (const p of [50, 100]) out.push(line('fig-dim', gx - 6, Y(p), gx, Y(p)), dimText(gx - 10, Y(p) + 5, `${p}`, 'end'));
  out.push(dimText(X(300), gy + 46, 'lean of the top, mm', 'end'), dimText(gx + 6, 60, 'kN'), tag('fig-moment-text', 578, 28, r.down ? 'it topples' : r.lean > 300 ? 'leans over 300 mm' : `leans ${n3(r.lean)} mm`, 'end'), handle('load', X(r.down ? 290 : Math.min(r.lean, 290)), Y(v.P)));
  return svgFigure({ height: gy + 62, label: `Post on a hinge, held at its top by a spring of ${v.k} kN/m, with ${v.P} kN on it. ${r.down ? 'It topples.' : `Its top leans ${n3(r.lean)} mm.`}`, body: out.join('') });
}

// ---------- Strut on timber ----------
const NO = { x: 230, y: 262, l: 200, gx: 356, gy: 290, kx: 2.4, ky: 21 };
export const notchAngle = (px, py) => (Math.atan2(NO.y - py, NO.x - px) * 180) / Math.PI;
export function figLiveNotch(v, r) {
  const { x, y, l, gx, gy, kx, ky } = NO; const a = rad(v.q); const [c, s] = [Math.cos(a), Math.sin(a)]; const w = 25; const P = (d, e) => [x - d * c + e * s, y - d * s - e * c]; const bad = v.N > r.Nm; const Fc = (q) => 25 / (10 * Math.sin(rad(q)) ** 2 + 2.5 * Math.cos(rad(q)) ** 2);
  const out = [rect('fig-wall', 34, y - 18, 266, 70)]; for (const e of [0, 14, 28, 42]) out.push(line('fig-thin', 40, y - 6 + e, 294, y - 6 + e));
  out.push(area('fig-member', [P(0, -w), P(l, -w), P(l, w), P(0, w)])); for (const e of [-13, 0, 13]) out.push(line('fig-thin', ...P(4, e), ...P(l - 4, e)));
  out.push(line(bad ? 'fig-line-moment' : 'fig-line-shear', ...P(0, -w), ...P(0, w)), dimText(24, 28, `${v.N} kN at ${v.q}°`), dimText(24, y + 80, 'the lines show the grain'));
  const X = (q) => gx + q * kx; const Y = (f) => gy - f * ky; const now = (1000 * v.N) / 22500;
  out.push(line('fig-dim', gx, gy, gx + 92 * kx, gy), line('fig-dim', gx, gy, gx, Y(10.6)), path('fig-line-moment', many(60, (t) => [X(90 * t), Y(Fc(90 * t))])), line('fig-line-shear', gx, Y(now), gx + 90 * kx, Y(now)));
  for (const q of [30, 60, 90]) out.push(line('fig-dim', X(q), gy, X(q), gy + 6), dimText(X(q), gy + 24, `${q}°`, 'middle'));
  for (const f of [5, 10]) out.push(line('fig-dim', gx - 6, Y(f), gx, Y(f)), dimText(gx - 10, Y(f) + 5, `${f}`, 'end'));
  out.push(dimText(X(90), gy + 46, 'angle to the grain', 'end'), dimText(gx + 8, 58, 'MPa'), tag('fig-moment-text', 578, 28, `allowed ${n3(r.Fq)} MPa`, 'end'), dot('fig-dot-moment', X(v.q), Y(r.Fq), 6), handle('strut', ...P(l, 0).map((z) => Number(z.toFixed(1)))));
  return svgFigure({ height: gy + 62, label: `Timber strut that presses on a level timber beam at ${v.q}° to its grain with ${v.N} kN. The allowable stress is ${n3(r.Fq)} MPa.`, body: out.join('') });
}

// ---------- Wall in an earthquake ----------
const QU = { x: 236, y: 286, k: 27, sx: 330, sk: 500 };
export const quakeHeight = (py) => (QU.y - py) / QU.k;
export const quakeShake = (px) => (px - QU.sx) / QU.sk;
export function figLiveQuake(v, r) {
  const { x, y, k, sx, sk } = QU; const top = y - v.H * k; const B = 0.6 * v.H * k; const right = 580; const t = Math.tan(rad(r.a)); const reach = Math.min(v.H * k / t, right - x); const t0 = Math.tan(rad(45 + v.f / 2)); const r0 = Math.min(v.H * k / t0, right - x); const bad = r.F < 1; const slip = bad ? 14 : 0; const z = y - r.z * k;
  const out = [rect('fig-soil', x, top, right - x, v.H * k), line('fig-guide', x, y, x + r0, y - r0 * t0), line('fig-line-moment', x, y, x + reach, y - reach * t), rect(bad ? 'fig-moment' : 'fig-wall', x - B - slip, top, B, v.H * k), ground(40, right, y)];
  out.push(arrowTo('fig-arrow-m', x + 14 + r.Pe * 0.36, z, x + 2, z), dimText(24, 28, `${v.H.toFixed(1)} m high`), tag('fig-shear-text', 330, 28, `still ${n3(r.Pa)}`, 'middle'), tag('fig-moment-text', 578, 28, `shaken ${n3(r.Pe)} kN/m`, 'end'));
  out.push(line('fig-dim', sx, y + 46, sx + 0.4 * sk, y + 46), dimText(sx - 24, y + 51, `shaking ${v.kh.toFixed(2)} g`, 'end')); for (const g of [0, 0.1, 0.2, 0.3, 0.4]) out.push(line('fig-dim', sx + g * sk, y + 40, sx + g * sk, y + 52));
  out.push(handle('top', x - B / 2 - slip, top), handle('shake', sx + v.kh * sk, y + 46));
  return svgFigure({ height: y + 74, label: `Wall ${v.H.toFixed(1)} m high with sand behind it, shaken with ${v.kh.toFixed(2)} g. The push grows from ${n3(r.Pa)} to ${n3(r.Pe)} kN per meter.`, body: out.join('') });
}

// ---------- Creep below a dam ----------
const CR = { x: 150, y: 172, k: 13 };
export const creepPile = (py) => (py - CR.y) / CR.k;
export const creepBase = (px) => (px - CR.x) / CR.k;
export function figLiveCreep(v, r) {
  const { x, y, k } = CR; const e = x + v.b * k; const bad = r.R < v.C; const tip = y + v.d * k; const wl = y - v.h * k; const out = [rect('fig-soil', 24, y, 556, 146), rect('fig-water', 24, wl, x - 24, v.h * k), line('fig-ink-line', 24, wl, x, wl), area('fig-wall', [[x, y], [x, wl - 16], [x + 26, wl - 16], [e, y - 12], [e, y]])];
  if (bad) out.push(area('fig-moment', [[e, y + 1], [e + 34, y + 1], [e + 17, y + 24]]));
  out.push(path('fig-line-moment', [[x - 8, y + 4], [x - 8, tip + 9], [x + 8, tip + 9], [x + 8, y + 9], [e - 6, y + 9]]), arrowTo('fig-arrow-m', e - 6, y + 9, e + 17, y - 14), line('fig-line-ink', x, y, x, tip), dimText(24, 28, `water ${v.h.toFixed(1)} m deep`), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `ratio ${n3(r.R)}, needs ${v.C}`, 'end'), dimText(x - 20, Math.max(tip, y + 26) + 6, `${v.d.toFixed(1)} m`, 'end'), dimText(x + (v.b * k) / 2, y + 34, `${n3(v.b)} m`, 'middle'), dimText(578, y + 136, `the way counts as ${n3(r.W)} m`, 'end'), handle('pile', x, tip), handle('base', e, y));
  return svgFigure({ height: y + 160, label: `Dam ${n3(v.b)} m long with a sheet pile of ${v.d.toFixed(1)} m that holds ${v.h.toFixed(1)} m of water. The weighted creep ratio is ${n3(r.R)} and the soil needs ${v.C}.`, body: out.join('') });
}

// ---------- Light from under water ----------
const DV = { x: 120, y: 176, k: 38 };
export const diveDepth = (py) => (py - DV.y) / DV.k;
export const diveAngle = (px, v) => (Math.atan2(Math.max(px - DV.x, 0), v.h * DV.k) * 180) / Math.PI;
export function figLiveDive(v, r) {
  const { x, y, k } = DV; const ly = y + v.h * k; const hx = x + r.x * k; const half = (r.D * k) / 2; const low = y + 168; const a = rad(v.q); const t = rad(r.t); const out = [rect('fig-water', 24, y, 556, low - y), line('fig-ink-line', 24, y, 580, y), line('fig-line-ink', Math.max(x - half, 24), y - 3, x + half, y - 3), line('fig-guide', hx, y - 110, hx, y + 60)];
  out.push(line('fig-line-ink', x, ly, hx, y)); if (r.out) { const l = Math.min(118 / Math.max(Math.cos(t), 0.01), (570 - hx) / Math.max(Math.sin(t), 0.01), 150); out.push(arrowTo('fig-arrow-m', hx, y - 2, hx + l * Math.sin(t), y - 2 - l * Math.cos(t))); }
  if (v.q > 0) { const l = Math.min((low - y - 6) / Math.cos(a), (572 - hx) / Math.sin(a), r.out ? 30 + r.R * 1.2 : 1e9); out.push(arrowTo('fig-arrow-v', hx, y + 2, hx + l * Math.sin(a), y + 2 + l * Math.cos(a))); }
  out.push(dimText(24, 28, `in the water ${v.q}°`), tag(r.out ? 'fig-moment-text' : 'fig-shear-text', 578, 28, r.out ? `in the air ${n3(r.t)}°` : 'no light leaves', 'end'), dimText(x - 20, ly + 5, `${v.h.toFixed(1)} m`, 'end'), dimText(24, y - 14, 'bright circle'), handle('lamp', x, ly), handle('hit', Number(hx.toFixed(1)), y));
  return svgFigure({ height: low + 14, label: `Lamp ${v.h.toFixed(1)} m under water. A ray at ${v.q}° to the upright ${r.out ? `leaves at ${n3(r.t)}°` : 'does not leave the water'}. The bright circle is ${n3(r.D)} m wide.`, body: out.join('') });
}

// ---------- Routes on a street grid ----------
const GR = { x: 90, y: 316, kx: 64, ky: 52 };
export const blockEast = (px) => (px - GR.x) / GR.kx;
export const blockNorth = (py) => (GR.y - py) / GR.ky;
export function figLiveBlocks(v, r) {
  const { x, y, kx, ky } = GR; const X = (i) => x + i * kx; const Y = (j) => y - j * ky; const out = [rect('fig-shear', X(0), Y(v.b), v.a * kx, v.b * ky), rect('fig-moment', X(v.a), Y(r.H), (r.W - v.a) * kx, (r.H - v.b) * ky)];
  for (let i = 0; i <= r.W; i++) out.push(line('fig-ink-line', X(i), Y(0), X(i), Y(r.H))); for (let j = 0; j <= r.H; j++) out.push(line('fig-ink-line', X(0), Y(j), X(r.W), Y(j)));
  r.all.forEach((col, i) => col.forEach((p, j) => out.push(dot('fig-ink-fill', X(i), Y(j), 1.5 + p * 0.095))));
  out.push(dimText(X(0) - 16, Y(0) + 5, 'yard', 'end'), dimText(X(r.W), Y(r.H) - 18, 'site', 'middle'), dimText(24, 28, `store at ${v.a} east, ${v.b} north`), tag('fig-moment-text', 578, y + 42, `${r.n1 * r.n2} of ${r.N} routes pass the store, ${n3(r.P)}%`, 'end'), handle('store', X(v.a), Y(v.b)));
  return svgFigure({ height: y + 56, label: `Street grid of ${r.W} by ${r.H} blocks. ${r.n1 * r.n2} of ${r.N} shortest routes pass the store at ${v.a} blocks east and ${v.b} blocks north.`, body: out.join('') });
}
