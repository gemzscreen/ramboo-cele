// Band brake, post on a spring, whirl over an outlet, buoy on a chain, horizontal lifeline, footbridge pushed in step, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, inkText, line, rect, ground } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const many = (n, f) => [...Array(n + 1)].map((_, i) => f(i / n));
const f1 = (x) => x.toFixed(1);

// ---------- Band brake ----------
const BR = { x: 200, y: 236, R: 80, lever: 100 };
export const brakeBand = (px, py) => { const b = (Math.atan2(BR.y - py, px - BR.x) * 180) / Math.PI + 180; return b < 60 ? 240 : b; };
export function figLiveBrake(v, r) {
  const { x, y, R, lever } = BR; const at = (deg, q = R) => { const a = ((180 + deg) * Math.PI) / 180; return [x + q * Math.cos(a), y - q * Math.sin(a)]; }; const bad = +r.P.toPrecision(3) > 400; const cls = bad ? 'fig-line-moment' : 'fig-line-shear'; const out = [];
  const [ex, ey] = at(v.beta); const a = ((180 + v.beta) * Math.PI) / 180; const [ux, uy] = [-Math.sin(a), -Math.cos(a)]; const [wx, wy] = [ex + 54 * ux, ey + 54 * uy];
  out.push(dot('fig-member', x, y, R - 4), dot('fig-wall', x, y, 60), dot('fig-ink-fill', x, y, 5), line('fig-line-ink', x + 60, y, x + 60, 332), rect('fig-wall', x + 32, 332, 56, 34), inkText(x + 100, 355, `${n3(v.W)} kN`));
  out.push(path(cls, [[x - R, lever], ...many(60, (t) => at(v.beta * t)), [wx, wy]]), area('fig-wall', [[wx - 16 * uy, wy + 16 * ux], [wx + 16 * uy, wy - 16 * ux], [wx + 16 * uy + 12 * ux, wy - 16 * ux + 12 * uy], [wx - 16 * uy + 12 * ux, wy + 16 * ux + 12 * uy]]));
  out.push(rect('fig-member', x - R - 8, lever - 5, 274, 10), area('fig-wall', [[x - R + 24, lever + 5], [x - R + 14, lever + 24], [x - R + 34, lever + 24]]), arrowTo(bad ? 'fig-moment' : 'fig-load', 384, f1(lever - 20 - Math.min(36, r.P / 16)), 384, lever - 6), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 398, lever - 14, `${n3(r.P)} N`, 'start'));
  const [gy, H] = [330, 170]; const top = Math.max(20, r.T1 / 1000); const bar = (q) => (H * q) / 1000 / top; out.push(rect('fig-shear', 440, f1(gy - bar(r.T2)), 46, f1(bar(r.T2))), rect('fig-moment', 510, f1(gy - bar(r.T1)), 46, f1(bar(r.T1))), line('fig-dim', 426, gy, 570, gy), inkText(463, f1(gy - bar(r.T2) - 8), n3(r.T2 / 1000), 'middle'), inkText(533, f1(gy - bar(r.T1) - 8), n3(r.T1 / 1000), 'middle'), dimText(463, gy + 24, 'loose', 'middle'), dimText(533, gy + 24, 'tight', 'middle'), dimText(498, gy + 48, 'pulls, kN', 'middle'));
  out.push(dimText(24, 28, `contact ${v.beta}°, friction ${v.mu.toFixed(2)}`), handle('band', f1(ex), f1(ey)));
  return svgFigure({ height: 392, label: `Band brake with a contact of ${v.beta} degrees that holds a load of ${n3(v.W)} kN. The hand pushes the lever with ${n3(r.P)} N.`, body: out.join('') });
}

// ---------- Post on a spring ----------
const SP = { x: 190, y: 330, k: 48, s: 0.36 };
export const postLoad = (py, v) => (SP.y - SP.k * v.h - 32 - py) / SP.s;
export function figLiveSpringPost(v, r) {
  const { x, y, k, s } = SP; const top = y - k * v.h; const lean = r.falls ? 90 : Math.min(90, 0.6 * r.D); const start = 0.6 * v.d0; const tx = x + lean; const bad = r.falls; const out = [ground(110, 270, y)];
  out.push(line('fig-guide', x, y, x, top), line('fig-guide', x, y, f1(x + start), top), area(bad ? 'fig-moment' : 'fig-member', [[x - 6, y - 4], [tx - 6, top], [tx + 6, top], [x + 6, y - 4]]), dot('fig-ink-fill', x, y - 4, 6), rect('fig-wall', 30, top - 24, 12, 60));
  const n = 14; out.push(path('fig-line-shear', [[42, top + 6], [58, top + 6], ...many(n, (t) => [58 + (tx - 82) * t, top + 6 + (t === 0 || t === 1 ? 0 : (Math.round(t * n) % 2 ? -9 : 9))]), [tx - 6, top + 6]]));
  const h = top - 32 - s * v.P; out.push(arrowTo('fig-load', f1(tx), f1(h + 8), f1(tx), f1(top - 1)), inkText(f1(tx + 16), f1(h + 6), `${v.P} kN`));
  const [gx, gy, W, H] = [366, 306, 196, 180]; const X = (p) => gx + (W * p) / (1.15 * r.Pc); const Y = (q) => gy - (H * Math.min(q, 10)) / 10; const p1 = 0.9 * r.Pc; out.push(line('fig-dim', gx, gy, gx + W, gy), line('fig-dim', gx, gy, gx, gy - H), path('fig-line-shear', many(60, (t) => [X(p1 * t), Y(1 / (1 - (p1 * t) / r.Pc))])), line('fig-line-moment', f1(X(r.Pc)), gy, f1(X(r.Pc)), gy - H), tag('fig-moment-text', f1(X(r.Pc)), gy + 24, `${n3(r.Pc)} kN`), dimText(gx, gy + 24, 'load'), dimText(gx, gy - H - 14, 'lean over lean at the start'), dimText(gx - 8, f1(Y(10) + 6), '10', 'end'), dimText(gx - 8, f1(Y(1) + 6), '1', 'end'));
  out.push(dot(bad || r.grow > 10 ? 'fig-moment' : 'fig-ink-fill', Math.min(gx + W, X(v.P)), bad ? gy - H : Y(r.grow), 6), dimText(24, 28, `spring ${v.k} kN/m, height ${v.h.toFixed(1)} m`), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 578, 28, bad ? 'the post falls' : `lean ${n3(r.D)} mm`, 'end'), handle('load', f1(tx), f1(h)));
  return svgFigure({ height: 352, label: `Stiff post ${n3(v.h)} m high on a hinge, held at its top by a spring of ${v.k} kN/m, with a load of ${v.P} kN. ${bad ? 'The post falls.' : `Its top leans ${n3(r.D)} mm.`}`, body: out.join('') });
}

// ---------- Whirl over an outlet ----------
const WH = { x: 300, y: 84, kx: 0.24, ky: 0.07 };
export const whirlPoint = (px) => (px - WH.x) / WH.kx;
export function figLiveWhirl(v, r) {
  const { x, y, kx, ky } = WH; const floor = y + ky * 1000 * v.d; const end = floor + 44; const rc = r.core / 2; const drop = (q) => y + (ky * 1000 * (r.C / (q / 1000)) ** 2) / 19.62; const surface = many(90, (t) => { const q = 1080 * (rc / 1080) ** t; return [q, drop(q)]; }); const wide = Math.min(rc, 100) * kx; const bad = +r.part.toPrecision(3) >= 25; const out = [];
  for (const s of [-1, 1]) out.push(area('fig-water', [...surface.map(([q, z]) => [x + s * Math.max(q * kx, wide), Math.min(z, floor)]), [x + s * wide, end], [x + s * 24, end], [x + s * 24, floor], [x + s * 260, floor]]), path(bad ? 'fig-line-moment' : 'fig-line-shear', [...surface.map(([q, z]) => [x + s * q * kx, Math.min(z, floor)]), [x + s * wide, end]]), rect('fig-wall', s < 0 ? 28 : x + 24, f1(floor), 248, 12), rect('fig-wall', s < 0 ? x - 34 : x + 24, f1(floor + 12), 10, 32));
  out.push(line('fig-guide', 40, y, 560, y), line('fig-guide', x, y - 16, x, f1(end + 6)));
  const px = x + v.r2 * kx; const py = drop(v.r2); out.push(line('fig-dim', x, f1(py), f1(px), f1(py)), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `${n3(r.V2)} m/s at ${v.r2} mm`, 'end'), dimText(24, 28, `speed at 1 m: ${v.V1.toFixed(2)} m/s`), dimText(24, y - 12, 'level far away'), dimText(x + 46, f1(end - 4), `air core ${n3(r.core)} mm, outlet 200 mm`), handle('point', f1(px), f1(py)));
  return svgFigure({ height: 366, label: `Section of a tank with ${n3(v.d)} m of water and a whirl over its outlet. At ${v.r2} mm from the middle the water turns at ${n3(r.V2)} m/s, and the air core is ${n3(r.core)} mm wide.`, body: out.join('') });
}

// ---------- Buoy on a chain ----------
const BU = { x: 250, bed: 356, low: 208, k: 46 };
export const buoySea = (py, r) => (BU.low - BU.k * r.d - py) / BU.k;
export function figLiveBuoy(v, r) {
  const { x, bed, low, k } = BU; const sea = low - k * (r.d + v.u); const loose = v.u < 0; const b = low + (loose ? -k * v.u : 0); const w = (k * v.D) / 2; const H = 2.4 * k; const bad = +r.P.toPrecision(3) > 40; const under = r.dry < 0.005; const out = [];
  out.push(rect('fig-water', 24, f1(sea), 552, f1(bed - sea)), rect('fig-soil', 24, bed, 552, 22), rect('fig-wall', x - 30, bed - 16, 60, 20), rect('fig-member', f1(x - w), f1(b - H), f1(2 * w), f1(H), 4), rect(under || bad ? 'fig-moment' : 'fig-shear', f1(x - w), f1(Math.max(sea, b - H)), f1(2 * w), f1(b - Math.max(sea, b - H)), 4), line('fig-line-shear', 24, f1(sea), 576, f1(sea)));
  const span = bed - 16 - b; const lie = loose ? 36 + (b - low) * 0.6 : 0; out.push(path(bad ? 'fig-line-moment' : 'fig-line-ink', loose ? [...many(20, (t) => [x + lie * t * t, b + (bed - 3 - b) * (1 - (1 - t) ** 1.6)]), [x + 26, bed - 5]] : [[x, b], [x, bed - 16]]));
  if (r.P > 0) out.push(tag(bad ? 'fig-moment-text' : 'fig-shear-text', x + 16, f1(b + 56), `${n3(r.P)} kN`, 'start')); else out.push(dimText(x + lie + 14, f1(b + span / 2 + 6), 'loose chain'));
  out.push(dimText(24, 28, `buoy ${v.D.toFixed(1)} m wide, ${v.m} kg`), dimText(578, 28, loose ? 'the buoy floats free' : under ? 'the buoy is under water' : `${n3(r.dry)} m above the water`, 'end'), dimText(546, f1(sea - 10), 'sea', 'middle'), line('fig-guide', 24, f1(low - k * r.d), 180, f1(low - k * r.d)), dimText(30, f1(low - k * r.d + 22), 'chain gets tight'), handle('sea', 510, f1(sea)));
  return svgFigure({ height: 392, label: `Buoy ${n3(v.D)} m in diameter tied to the sea bed by a chain. ${r.P > 0 ? `The chain is tight and pulls with ${n3(r.P)} kN.` : 'The chain is loose, and the buoy floats free.'}`, body: out.join('') });
}

// ---------- Horizontal lifeline ----------
const LL = { x: 300, y: 104, kx: 32, ky: 62 };
export const lifelineMiddle = (py) => (py - LL.y) / LL.ky;
export function figLiveLifeline(v, r) {
  const { x, y, kx, ky } = LL; const half = (v.L * kx) / 2; const m = y + ky * v.s; const T = +r.T.toPrecision(3); const bad = T > 22; const out = []; const deck = y + 76;
  for (const s of [-1, 1]) { const p = x + s * half; out.push(rect('fig-wall', f1(s < 0 ? p - 24 : p - 12), deck, 36, 356 - deck), rect('fig-member', f1(p - 4), y - 6, 8, 82), arrowTo(bad ? 'fig-moment' : 'fig-shear', x, f1(m), f1(x + s * Math.min(half - 12, 30 + 3 * r.T)), f1(m - (Math.min(half - 12, 30 + 3 * r.T) / half) * (m - y))), dot('fig-ink-fill', p, y, 4)); }
  out.push(line('fig-guide', f1(x - half), y, f1(x + half), y), path(bad ? 'fig-line-moment' : 'fig-line-ink', [[x - half, y], [x, m], [x + half, y]]));
  out.push(line('fig-line-ink', x, f1(m), x, f1(m + 44)), dot('fig-member', x, m + 54, 10), rect('fig-member', x - 10, f1(m + 64), 20, 34, 6), line('fig-line-ink', x - 5, f1(m + 98), x - 8, f1(m + 124)), line('fig-line-ink', x + 5, f1(m + 98), x + 8, f1(m + 124)), arrowTo('fig-load', x + 26, f1(m + 62), x + 26, f1(m + 66 + 9 * v.F)), inkText(x + 36, f1(m + 92), `${v.F} kN`));
  out.push(dimText(24, 28, `posts ${v.L.toFixed(1)} m apart, drop ${v.s.toFixed(2)} m`), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `pull ${n3(r.T)} kN`, 'end'), handle('middle', x, f1(m)));
  return svgFigure({ height: 372, label: `Lifeline between two posts ${n3(v.L)} m apart with a fallen worker at its middle. The middle is ${n3(v.s)} m lower, and the pull in the line is ${n3(r.T)} kN.`, body: out.join('') });
}

// ---------- Footbridge pushed in step ----------
const IS = { x: 52, k: 12.8, y: 186, H: 128 };
export const instepTime = (px) => (px - IS.x) / IS.k;
export function figLiveInstep(v, r) {
  const { x, k, y, H } = IS; const need = Math.max(r.grow(40), 1); const top = [2, 5, 10, 20, 50, 100].find((q) => q >= need); const Y = (q) => y - (H * q) / top; const X = (t) => x + k * t; const a = +r.acc.toPrecision(3); const bad = a > 2.5; const out = [];
  out.push(line('fig-dim', x, y - H, x, y + H), line('fig-dim', x, y, X(40), y), path('fig-guide', many(60, (t) => [X(40 * t), Y(r.grow(40 * t))])), path('fig-guide', many(60, (t) => [X(40 * t), Y(-r.grow(40 * t))])));
  out.push(path(bad ? 'fig-line-moment' : 'fig-line-shear', many(Math.round(20 * v.t), (q) => { const t = q * v.t; return [X(t), Y(-r.grow(t) * Math.cos(r.w * t))]; })));
  out.push(dimText(x - 8, y - H + 6, top, 'end'), dimText(x - 8, y + H + 6, `−${top}`, 'end'), dimText(x - 8, y + 6, '0', 'end'), dimText(24, 28, 'movement, mm'), dimText(578, 28, `after ${v.t} s: ${n3(r.A)} mm`, 'end'), dimText(X(40), y + H + 26, '40 s', 'end'), dimText(x, y + H + 26, '0 s'));
  const [by, bx] = [372, 70]; const bend = Math.min(16, 3 + r.acc * 4); out.push(path('fig-guide', [[bx, by], [600 - bx, by]]), path('fig-line-ink', many(40, (t) => [bx + (600 - 2 * bx) * t, by + bend * Math.sin(Math.PI * t)])), ...[bx, 600 - bx].map((q) => area('fig-wall', [[q, by], [q - 12, by + 20], [q + 12, by + 20]])), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 300, by - 12, `${n3(r.acc)} m/s²`));
  out.push(handle('time', f1(X(v.t)), f1(Y(r.A))));
  return svgFigure({ height: 408, label: `Movement of a footbridge of ${v.m} t pushed at its natural frequency of 2 Hz. After ${v.t} s the amplitude is ${n3(r.A)} mm.`, body: out.join('') });
}
