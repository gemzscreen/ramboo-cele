// Buried tank, lens, lamp for night work, wheel over a pipe, two beams that cross, winch and chain, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, line, rect, ground, loadArrow } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;

// ---------- Buried tank that wants to float ----------
const SK = { g: 70, x: 270, k: 52 };
export const sunkWater = (py) => (py - SK.g) / SK.k;
export const sunkLedge = (px) => (px - SK.x) / SK.k - 2;
export function figLiveSunk(v, r) {
  const { g, x, k } = SK; const b = 3.7 * k + g; const y = g + v.w * k; const up = r.F !== null && r.F < 1 ? clamp((1 - r.F) * 120, 8, 40) : 0; const base = g + 3 * k - up; const e = (2 + v.p) * k; const cls = up ? 'fig-moment' : 'fig-wall';
  const out = [rect('fig-soil', 40, g, 460, b - g), rect('fig-water', 40, y, 460, b - y), ground(40, 500, g), line('fig-guide', 40, y, 500, y), rect(cls, x - e, base - 0.3 * k, 2 * e, 0.3 * k), rect(cls, x - 2 * k, base - 3 * k, 4 * k, 2.7 * k), rect('fig-member', x - 2 * k + 12, base - 3 * k + 12, 4 * k - 24, 2.7 * k - 12)];
  if (r.U > 0) out.push(arrowTo('fig-arrow-v', x, b + 48, x, b + 48 - clamp(r.U / 11, 14, 60)));
  out.push(tag('', x, base - 1.9 * k, 'empty'), tag('', x, base - 1.45 * k, `${v.W} kN`), tag('fig-shear-text', x + 14, b + 42, r.U > 0 ? `lift ${n3(r.U)} kN` : 'no lift', 'start'), dimText(40, b + 42, `water ${v.w.toFixed(1)} m down`), dimText(496, g - 14, `ledge ${v.p.toFixed(1)} m`, 'end'), handle('water', 66, y), handle('ledge', x + e, base - 0.15 * k));
  return svgFigure({ height: b + 58, label: `Empty tank in the ground with the water table ${v.w.toFixed(1)} m down. The water lifts with ${n3(r.U)} kN and ${n3(r.hold)} kN hold it.${up ? ' The tank floats up.' : ''}`, body: out.join('') });
}

// ---------- Lens and its image ----------
const LE = { x: 290, y: 170, k: 3 };
export const lensMark = (px) => (LE.x - px) / LE.k;
export function figLiveLens(v, r) {
  const { x, y, k } = LE; const ox = x - v.d * k; const H = v.h * 1.6; const top = y - H; const F = v.f * k;
  const ray = (cls, y0, slope, to) => { let e = to; if (Math.abs(y0 + slope * (to - x) - y) > 140) e = x + (y + Math.sign(slope) * Math.sign(to - x) * 140 - y0) / slope; return line(cls, x, y0, e, y0 + slope * (e - x)); };
  const s1 = H / F; const s2 = H / (v.d * k); const real = r.i !== null && r.i > 0; const end = real ? Math.min(x + r.i * k, 580) : 580;
  const out = [line('fig-guide', 30, y, 580, y), `<path class="fig-water" d="M ${x} ${y - 118} Q ${x + 30} ${y} ${x} ${y + 118} Q ${x - 30} ${y} ${x} ${y - 118} Z"/>`, line('fig-dim', x, y - 118, x, y + 118), dot('fig-ink-fill', x - F, y, 4), dot('fig-ink-fill', x + F, y, 4), dimText(x + F, y + 24, 'F', 'middle'), dimText(x - F, y + 24, 'F', 'middle')];
  out.push(line('fig-line-shear', ox, top, x, top), ray('fig-line-shear', top, s1, end), line('fig-line-moment', ox, top, x, y), ray('fig-line-moment', y, s2, end));
  const arrow = (cls, px, h) => arrowTo(cls, px, y, px, y - h);
  if (real && x + r.i * k <= 580 && H * r.M <= 140) out.push(arrow('fig-arrow-m', x + r.i * k, -H * r.M));
  if (r.i !== null && r.i < 0) { const ix = x + r.i * k; if (ix >= 30 && H * r.M <= 140) out.push(line('fig-guide', x, top, ix, y - H * r.M), line('fig-guide', ox, top, ix, y - H * r.M), arrow('fig-arrow-m', ix, H * r.M)); }
  out.push(arrow('fig-arrow-v', ox, H), tag('', 30, 28, r.i === null ? 'no image: the rays never meet' : real ? `sharp image ${n3(r.i)} cm behind the lens` : `image seen through the lens, ${n3(r.M)} times the mark`, 'start'), dimText(30, 330, `mark ${v.d} cm from the lens`), dimText(580, 330, `focal length ${v.f} cm`, 'end'), handle('mark', ox, y + 26));
  return svgFigure({ height: 346, label: `Mark ${v.d} cm in front of a lens with a focal length of ${v.f} cm. ${r.i === null ? 'There is no image.' : `The image is ${n3(Math.abs(r.i))} cm ${r.i > 0 ? 'behind' : 'in front of'} the lens and ${n3(r.M)} times as large.`}`, body: out.join('') });
}

// ---------- Lamp for night work ----------
const LA = { x: 80, y: 270, k: 34 };
export const lampHeight = (py) => (LA.y - py) / LA.k;
export const lampSpot = (px) => (px - LA.x) / LA.k;
export function figLiveLamp(v, r) {
  const { x, y, k } = LA; const ly = y - v.h * k; const wx = x + v.d * k; const at = (d) => (v.I * v.h) / Math.hypot(v.h, d) ** 3; const good = r.E >= 50; const far = Math.min(r.reach, 14.6); const c = [[x, y + 18]]; for (let d = 0; d <= 14.6; d += 0.4) c.push([x + d * k, y + 18 + (62 * at(d)) / r.E1]); c.push([x + 14.6 * k, y + 18]);
  const out = [far > 0 ? area('fig-shear', [[x, ly], [x, y], [x + far * k, y]]) : '', ground(40, 580, y), rect('fig-wall', x - 4, ly, 8, y - ly), line(good ? 'fig-line-shear' : 'fig-line-moment', x, ly, wx, y), area('fig-water', c)];
  out.push(dot('fig-ink-fill', wx, y - 50, 7), line('fig-ink', wx, y - 44, wx, y - 20), line('fig-ink', wx, y - 20, wx - 8, y), line('fig-ink', wx, y - 20, wx + 8, y), line('fig-ink', wx - 11, y - 34, wx + 11, y - 34));
  out.push(tag(good ? 'fig-shear-text' : 'fig-moment-text', 580, 28, `${n3(r.E)} lux at the worker`, 'end'), dimText(580, 52, `${v.h.toFixed(1)} m high, ${v.d.toFixed(1)} m away`, 'end'), dimText(x + 180, y + 70, 'light on the ground'), handle('lamp', x, ly), handle('spot', wx, y + 4));
  return svgFigure({ height: y + 92, label: `Lamp ${v.h.toFixed(1)} m high and a worker ${v.d.toFixed(1)} m from the mast, who gets ${n3(r.E)} lux.`, body: out.join('') });
}

// ---------- Wheel over a buried pipe ----------
const WH = { x: 300, y: 100, k: 62, r: 28 };
export const wheelPlace = (px) => (px - WH.x) / WH.k;
export const pipeDepth = (py) => (py - WH.y - WH.r) / WH.k;
export function figLiveWheel(v, r) {
  const { x, y, k } = WH; const R = WH.r; const t = y + v.z * k; const wx = x + v.x * k; const bad = r.p > 70; const a = clamp(r.ps * 0.8, 8, t - y - 4); const b = clamp(r.pw * 0.8, 8, t - y - 4);
  const out = [rect('fig-soil', 60, y, 480, 262), ground(60, 540, y), line('fig-guide', wx, y, x, t), dot(bad ? 'fig-moment' : 'fig-wall', x, t + R, R), dot('fig-member', x, t + R, R - 8), dot('fig-member', wx, y - 26, 26), dot('fig-ink-fill', wx, y - 26, 5), arrowTo('fig-arrow-v', x - 14, t - a, x - 14, t)];
  if (r.pw >= 0.5) out.push(arrowTo('fig-arrow-m', x + 14, t - b, x + 14, t));
  out.push(tag('fig-shear-text', x - 40, t + R + 6, `soil ${n3(r.ps)} kPa`, 'end'), tag('fig-moment-text', x + 40, t + R + 6, `wheel ${n3(r.pw)} kPa`, 'start'), dimText(60, 28, `wheel ${v.W} kN`), dimText(540, 28, `${v.z.toFixed(1)} m of soil`, 'end'), handle('wheel', wx, y - 26), handle('pipe', x, t + R));
  return svgFigure({ height: y + 274, label: `Pipe under ${v.z.toFixed(1)} m of soil and a wheel of ${v.W} kN ${n3(Math.abs(v.x))} m to the side. The pressures are ${n3(r.ps)} kPa from the soil and ${n3(r.pw)} kPa from the wheel.`, body: out.join('') });
}

// ---------- Two beams that cross ----------
const CR = { x: 300, y: 176, a: 60, b: 22 };
export const crossSpan = (px) => (2 * (px - CR.x)) / CR.a;
export function figLiveCross(v, r) {
  const { x, y, a, b } = CR; const s = clamp(r.y * 1.6, 2, 46); const beam = (L, up) => { const l = L / 2; const e = [[x - l * a, y + up * l * b], [x + l * a, y - up * l * b]]; return [e, [...Array(21)].map((_, i) => { const t = (i - 10) / 10; const u = 1 - Math.abs(t); return [x + t * l * a, y - t * up * l * b + (s * u * (3 - u * u)) / 2]; })]; };
  const post = ([px, py]) => rect('fig-wall', px - 9, py + 5, 18, 46); const [e1, c1] = beam(v.L1, -1); const [e2, c2] = beam(v.L2, 1); const over = (M) => M > 133;
  const out = [...e1, ...e2].map(post); const thick = (cls, c) => area(cls, [...c.map(([p, q]) => [p, q - 5]), ...[...c].reverse().map(([p, q]) => [p, q + 5])]);
  out.push(line('fig-guide', e1[0][0], e1[0][1], e1[1][0], e1[1][1]), line('fig-guide', e2[0][0], e2[0][1], e2[1][0], e2[1][1]), thick('fig-shear', c1), thick('fig-moment', c2), loadArrow(x, y + s - 66, x, y + s - 6), tag('', x, y + s - 76, `${v.P} kN`));
  out.push(tag('fig-shear-text', 30, 28, `beam 1: ${n3(r.P1)} kN${over(r.M1) ? ', yields' : ''}`, 'start'), tag('fig-moment-text', 570, 28, `beam 2: ${n3(r.P2)} kN${over(r.M2) ? ', yields' : ''}`, 'end'), dimText(30, 340, `span ${v.L1.toFixed(1)} m`), dimText(570, 340, `span ${v.L2.toFixed(1)} m`, 'end'), handle('one', e1[1][0], e1[1][1]), handle('two', e2[1][0], e2[1][1]));
  return svgFigure({ height: 356, label: `Two beams of ${v.L1.toFixed(1)} m and ${v.L2.toFixed(1)} m that cross under ${v.P} kN. They carry ${n3(r.P1)} and ${n3(r.P2)} kN.`, body: out.join('') });
}

// ---------- Winch and a heavy chain ----------
const WI = { x: 110, y: 64, k: 3.7, gx: 260, gw: 290, gy: 290, gh: 200 };
export const winchLift = (py) => 60 - (py - WI.y - 27) / WI.k;
export function figLiveWinch(v, r) {
  const { x, y, k, gx, gw, gy, gh } = WI; const by = y + 14 + (60 - v.h) * k; const X = (h) => gx + (h / 60) * gw; const Y = (T) => gy - (T / r.T0) * gh; const bad = r.T0 > 8; const Te = (9.81 * v.m) / 1000;
  const out = [rect('fig-soil', x - 70, y, 36, 252), rect('fig-soil', x + 34, y, 36, 252), dot('fig-wall', x, y - 22, 20), dot('fig-ink-fill', x, y - 22, 4), line('fig-ink', x, y - 2, x, by), rect('fig-member', x - 20, by, 40, 26)];
  out.push(area('fig-moment', [[X(0), gy], [X(0), Y(r.T0)], [X(v.h), Y(r.T)], [X(v.h), gy]]), path(bad ? 'fig-line-moment' : 'fig-line-shear', [[X(0), Y(r.T0)], [X(60), Y(Te)]]), line('fig-dim', gx, gy, gx + gw + 12, gy), line('fig-dim', gx, gy, gx, gy - gh - 14));
  for (const h of [20, 40, 60]) out.push(line('fig-dim', X(h), gy, X(h), gy + 6), dimText(X(h), gy + 26, `${h}`, 'middle'));
  out.push(dimText(gx, 58, 'pull'), dimText(gx + gw, gy + 50, 'metres wound up', 'end'), tag('fig-moment-text', 580, 28, `work ${n3(r.W)} kJ`, 'end'), tag('fig-shear-text', 580, 54, `pull ${n3(r.T)} kN`, 'end'), dot('fig-ink-fill', X(v.h), Y(r.T), 5), handle('block', x, by + 13));
  return svgFigure({ height: gy + 60, label: `Winch that has wound up ${v.h} m of a chain of 60 m with a block of ${v.m} kg. The pull is ${n3(r.T)} kN and the work ${n3(r.W)} kJ.`, body: out.join('') });
}
