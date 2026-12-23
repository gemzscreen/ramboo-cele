// Machine on springs, Newton's method, horn of a moving vehicle, two signals on a road, mobile crane and a town tank, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, inkText, line, rect } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const poly = (cls, list) => `<polyline class="${cls}" points="${pts(list)}"/>`;
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const seg = (cls, a, b) => line(cls, a[0].toFixed(1), a[1].toFixed(1), b[0].toFixed(1), b[1].toFixed(1));

// ---------- Machine on springs ----------
const SH = { x: 40, w: 150, base: 296, rest: 206, px: 260, pw: 340, py: 280, pk: 38, f1: 10, top: 6 };
export const shakeFrequency = (px) => ((px - SH.px) / SH.pw) * SH.f1;
export function figLiveShake(v, r) {
  const { x, w, base, rest, px, pw, py, pk, f1, top } = SH; const move = clamp(r.y * 5, -62, 62); const y = rest - move; const coil = (cx) => poly('fig-ink-line', [[cx, base], ...steps(8, (f) => [cx + (Math.round(f * 8) % 2 ? 9 : -9), base - 8 - f * (base - y - 16)]), [cx, y]]);
  const X = (f) => px + (f / f1) * pw; const Y = (D) => py - Math.min(D, top) * pk; const push = Math.sin(2 * Math.PI * v.f * v.t); const cx = x + w / 2;
  const out = [rect('fig-soil', x - 20, base, w + 40, 16), line('fig-line-ink', x - 20, base, x + w + 20, base), coil(x + 28), coil(x + w - 28), line('fig-ink', cx, base, cx, (base + y) / 2 + 12), rect('fig-wall', cx - 9, (base + y) / 2 - 14, 18, 26), line('fig-ink', cx, (base + y) / 2 - 14, cx, y), rect('fig-member', x, y - 62, w, 62, 4), dot('fig-ink-line', cx, y - 31, 20), seg('fig-line-ink', [cx, y - 31], [cx + 16 * Math.cos(2 * Math.PI * v.f * v.t), y - 31 - 16 * push]), line('fig-guide', x - 24, rest, x + w + 24, rest),
    Math.abs(push) > 0.15 ? arrowTo('fig-arrow-m', x + w + 14, y - 31 + 24 * push, x + w + 14, y - 31 - 24 * push) : '',
    line('fig-dim', px, py, px + pw, py), line('fig-dim', px, py, px, py - top * pk - 6), poly('fig-line-shear', steps(200, (q) => [X(q * f1), Y(r.at(q * f1))])), line('fig-guide', X(Math.min(r.fn, f1)), py, X(Math.min(r.fn, f1)), py - top * pk), line('fig-guide', px, Y(1), px + pw, Y(1)),
    dimText(px - 8, Y(1) + 6, '1', 'end'), dimText(px - 8, Y(5) + 6, '5', 'end'), dimText(px + 8, 34, 'how many times the slow push'), dimText(px + pw, py + 26, `${f1} Hz`, 'end'), dimText(px, py + 26, '0'), handle('frequency', X(v.f), Y(r.D))];
  return svgFigure({ height: 322, label: `Machine of ${v.m} kg on springs, shaken at ${v.f} Hz. Its natural frequency is ${n3(r.fn)} Hz and it moves ${n3(r.X)} mm to each side.`, body: out.join('') });
}

// ---------- Newton's method ----------
const NW = { x: 40, kx: 70, x0: -3, x1: 5, y: 210, ky: 8, up: 23, down: -13 };
export const newtonGuess = (px) => NW.x0 + (px - NW.x) / NW.kx;
export function figLiveNewton(v, r) {
  const { x, kx, x0, x1, y, ky, up, down } = NW; const X = (a) => x + (a - x0) * kx; const Y = (b) => y - b * ky; const f = (a) => a ** 3 - v.a * a - v.b; const inside = (a) => a >= x0 && a <= x1;
  const curve = steps(300, (q) => x0 + q * (x1 - x0)).filter((a) => f(a) <= up && f(a) >= down).map((a) => [X(a), Y(f(a))]); const walk = [];
  for (let j = 0; j < Math.min(3, r.xs.length - 1); j++) {
    const a = r.xs[j]; const b = r.xs[j + 1]; const h = f(a); if (!inside(a)) break; const lim = clamp(h, down, up); if (Math.abs(h) < 0.1) break; const s = lim / h; let end = [b, 0]; if (!inside(b)) { const e = clamp(b, x0, x1); end = [e, h * ((e - b) / (a - b))]; if (Math.abs(end[1]) > Math.abs(lim)) break; }
    walk.push(line('fig-guide', X(a).toFixed(1), y, X(a).toFixed(1), Y(lim).toFixed(1)), seg(j ? 'fig-ink' : 'fig-line-moment', [X(b + (a - b) * s), Y(lim)], [X(end[0]), Y(end[1])]), h === lim ? dot('fig-ink-fill', X(a), Y(h), 4) : ''); if (j === 0 && inside(b)) walk.push(dot('fig-ink-fill', X(b), y, 5));
  }
  const out = [line('fig-dim', x, y, X(x1), y), ...[-2, -1, 0, 1, 2, 3, 4].map((a) => line('fig-dim', X(a), y - 4, X(a), y + 4) + dimText(X(a), y + 24, `${a}`.replace('-', '−'), 'middle')), poly('fig-line-shear', curve), ...walk, dot('fig-dot-shear', X(r.root), y, 5), tag('fig-shear-text', x, 36, `root ${r.root.toFixed(4)}`, 'start'), r.x1 === null ? '' : tag('fig-moment-text', x, 66, `next guess ${n3(r.x1)}`.replace('-', '−'), 'start'), handle('guess', X(v.x0), y)];
  return svgFigure({ height: Y(down) + 12, label: `Curve of a cubic with its tangent at the guess ${v.x0}. The next guess is ${r.x1 === null ? 'missing, because the tangent is level' : n3(r.x1)}, and the root is ${r.root.toFixed(4)}.`, body: out.join('') });
}

// ---------- Horn of a moving vehicle ----------
const HN = { x: 20, k: 2, y: 160, t1: 1.6 };
export const listenerPlace = (px) => (px - HN.x) / HN.k;
export function figLiveHorn(v, r) {
  const { x, k, y } = HN; const at = (t) => 20 + r.u * t; const X = (d) => x + d * k; const now = X(at(v.t)); const rings = []; const T = 0.08; const first = Math.floor(v.t / T);
  for (let j = 0; j < 16; j++) { const te = (first - j) * T; const R = 343 * (v.t - te) * k; if (R > 3) rings.push(`<circle class="fig-guide-arc" fill="none" cx="${X(at(te)).toFixed(1)}" cy="${y}" r="${R.toFixed(1)}"/>`); }
  const L = X(v.x); const ahead = v.x >= at(v.t);
  const out = [...rings, line('fig-ink', 0, y + 12, 640, y + 12), rect('fig-member', now - 34, y - 12, 46, 18, 3), rect('fig-member', now + 12, y - 6, 16, 12, 3), dot('fig-ink-fill', now - 22, y + 8, 4), dot('fig-ink-fill', now + 16, y + 8, 4), r.u > 0 ? arrowTo('fig-arrow-m', now - 10, y - 26, now - 10 + 14 + r.u * 0.6, y - 26) : '',
    dot('fig-ink-line', L, y + 46, 8), line('fig-ink', L, y + 54, L, y + 78), line('fig-ink', L - 9, y + 62, L + 9, y + 62), tag(ahead ? 'fig-moment-text' : 'fig-shear-text', clamp(L, 60, 560), y + 106, `hears ${n3(ahead ? r.fa : r.fb)} Hz`), handle('listener', L, y + 46), dimText(24, 34, `horn ${v.f} Hz`)];
  return svgFigure({ height: 284, label: `Vehicle at ${v.v} km/h with a horn of ${v.f} Hz. Ahead of it the sound has ${n3(r.fa)} Hz, behind it ${n3(r.fb)} Hz.`, body: out.join('') });
}

// ---------- Two signals ----------
const GW = { x: 60, w: 550, T: 240, y: 286, k: 0.29 };
const wave = (t) => GW.x + (t / GW.T) * GW.w;
export const waveOffset = (px, v) => { const t = ((px - GW.x) / GW.w) * GW.T; return ((t % v.C) + v.C) % v.C; };
export const waveSpeed = (px, v) => { const t = ((px - GW.x) / GW.w) * GW.T; return t > 1 ? (3.6 * v.D) / t : 70; };
export function figLiveWave(v, r) {
  const { x, w, T, y, k } = GW; const top = y - v.D * k; const out = [];
  const bars = (at, start) => { for (let c = -2; start + c * v.C < T; c++) { const g0 = start + c * v.C; const part = (cls, a, b) => { const p = clamp(a, 0, T); const q = clamp(b, 0, T); if (q > p) out.push(rect(cls, wave(p).toFixed(1), at - 6, (wave(q) - wave(p)).toFixed(1), 12)); }; part('fig-shear', g0, g0 + v.g); part('fig-moment', g0 + v.g, g0 + v.C); } };
  for (let c = -4; c * v.C < T; c++) for (let s = 1; s < v.g; s += 4) { const a = c * v.C + s; const b = a + r.T; const pass = (((b - v.o) % v.C) + v.C) % v.C < v.g; const p = Math.max(0, a); const q = Math.min(T, b); if (q > p) out.push(seg(pass ? 'fig-line-shear' : 'fig-line-moment', [wave(p), y - ((p - a) / r.T) * (y - top)], [wave(q), y - ((q - a) / r.T) * (y - top)])); }
  bars(y, 0); bars(top, v.o);
  out.push(dimText(x, y + 34, 'signal 1'), dimText(x, top - 16, 'signal 2'), dimText(x + w, y + 34, `${T} s`, 'end'), inkText(x + w, top - 16, `${n3(r.share)}% pass without a stop`, 'end'), handle('offset', wave(v.o), top), handle('speed', wave(r.T / 2), (y + top) / 2));
  return svgFigure({ height: y + 46, label: `Time and distance of cars between two signals ${v.D} m apart. ${n3(r.share)}% of the cars pass the second one without a stop.`, body: out.join('') });
}

// ---------- Mobile crane ----------
const CR = { x: 210, y: 300, k: 11, boom: 24, foot: 18 };
export const craneRadius = (px) => (px - CR.x) / CR.k;
export function figLiveCrane(v, r) {
  const { x, y, k, boom, foot } = CR; const over = r.use > 100; const turn = over ? clamp((r.use - 100) / 6, 3, 12) : 0; const edge = x + 2.5 * k; const top = [x + v.R * k, y - foot - Math.sqrt(boom ** 2 - v.R ** 2) * k]; const size = 20 + v.P * 0.16; const load = [top[0], y - 60];
  const crane = [rect('fig-member', x - 78, y - 48, 96, 30, 3), rect('fig-wall', x - 86, y - 60, 40, 34, 3), line('fig-line-ink', x - 62, y - 18, edge, y - 18), line('fig-line-ink', edge, y - 18, edge, y), line('fig-line-ink', x - 62, y - 18, x - 62, y), seg('fig-line-ink', [x, y - foot - 14], top), seg('fig-ink', [x - 40, y - 56], top), dot('fig-ink-fill', ...top, 4), over ? '' : seg('fig-ink', top, [load[0], load[1] - size / 2])].join('');
  const out = [line('fig-line-ink', 20, y, 620, y), turn ? `<g transform="rotate(${turn.toFixed(1)} ${edge} ${y})">${crane}</g>` : crane, over ? rect('fig-moment', load[0] - size / 2, y - size, size, size) : rect('fig-wall', load[0] - size / 2, load[1] - size / 2, size, size), arrowTo('fig-arrow-v', x - v.a * k + 2.5 * k, y - 104, x - v.a * k + 2.5 * k, y - 64), tag('fig-shear-text', x - v.a * k - 4 + 2.5 * k, y - 112, `${v.W} kN`, 'end'), area('fig-ink-fill', [[edge, y + 1], [edge - 8, y + 15], [edge + 8, y + 15]]),
    tag(over ? 'fig-moment-text' : r.use > 75 ? 'fig-moment-text' : 'fig-shear-text', 24, 34, over ? 'it tips over' : r.use > 75 ? 'too close to tipping' : 'within the 75% limit', 'start'), dimText(24, 64, `load ${v.P} kN at ${v.R} m`), handle('load', load[0], over ? y - size / 2 : load[1])];
  return svgFigure({ height: y + 24, label: `Mobile crane with ${v.P} kN at a reach of ${v.R} m. The load is ${Number.isFinite(r.use) ? n3(r.use) : 'more than 100'} percent of the tipping load.`, body: out.join('') });
}

// ---------- Tank of a town ----------
const TT = { x: 250, w: 350, y: 270, h: 200 };
export const tankHour = (px) => ((px - TT.x) / TT.w) * 24;
export function figLiveTown(v, r) {
  const { x, w, y, h } = TT; const X = (q) => x + (q / 24) * w; const Y = (s) => y - (s / Math.max(r.S, 1)) * h * 0.9; const level = 236 - (r.now / Math.max(r.S, 1)) * 130; const bold = (q) => 10 + q * 0.32;
  const out = [rect('fig-water', 70, level, 110, 236 - level), `<path class="fig-ink-line" d="M70,84 V236 H180 V84"/>`, r.pump > 0 ? arrowTo('fig-arrow-v', 74 - bold(r.pump), 70, 80, 70) : '', arrowTo('fig-arrow-m', 180, 224, 184 + bold(r.use), 224), tag('fig-shear-text', 40, 48, r.pump > 0 ? `pump ${n3(r.pump)} L/s` : 'pump stopped', 'start'), tag('fig-moment-text', 40, 268, `town ${v.h < v.t ? 'by day' : 'at night'} ${r.use} L/s`, 'start'),
    rect('fig-moment', X(0), y + 6, X(v.t) - X(0), 10), rect('fig-soil', X(v.t), y + 6, X(24) - X(v.t), 10), line('fig-dim', x, y, x + w, y), line('fig-dim', x, y, x, y - h), poly('fig-line-shear', [0, ...[v.t, v.tp].sort((a, b) => a - b), 24].map((q) => [X(q), Y(r.at(q))])), line('fig-guide', x, Y(r.S), x + w, Y(r.S)), dimText(x + 8, Y(r.S) - 10, `water in the tank, up to ${n3(r.S)} m³`), dimText(X(0), y + 40, '0'), dimText(X(24), y + 40, '24 h', 'end'), dimText(X(v.t), y + 40, `day ends`, 'middle'), handle('hour', X(v.h), Y(r.now)), handle('pump', X(v.tp), y)];
  return svgFigure({ height: y + 54, label: `Tank between a pump that runs ${v.tp} hours and a town. After ${v.h} hours it holds ${n3(r.now)} of ${n3(r.S)} cubic meters.`, body: out.join('') });
}
