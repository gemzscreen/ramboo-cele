// Load on two cables, stiff bar on two rods, lock gates, river over its bank, size of an order and boat across a river, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, line, rect, loadArrow } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const rad = (d) => (d * Math.PI) / 180;
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;

// ---------- Load on two cables ----------
const RG = { x: 90, y: 60, k: 72 };
export const ringPlace = (px, py) => ({ x: (px - RG.x) / RG.k, y: (py - RG.y) / RG.k });
export function figLiveRing(v, r) {
  const { x, y, k } = RG; const p = [x + v.x * k, y + v.y * k]; const e = x + 6 * k; const cls = (T) => (T > 30 ? 'fig-line-moment' : 'fig-line-ink'); const t = Math.max(p[1] + 44, 120);
  const out = [rect('fig-wall', x - 30, y - 18, 6 * k + 60, 18), line('fig-guide', x, p[1], e, p[1]), line(cls(r.T1), x, y, p[0], p[1]), line(cls(r.T2), e, y, p[0], p[1]), line('fig-ink', p[0], p[1], p[0], t), rect('fig-member', p[0] - 38, t, 76, 40), tag('', p[0], t + 26, `${v.W} kN`)];
  out.push(tag('fig-shear-text', x - 30, 30, `left ${n3(r.T1)} kN`, 'start'), tag('fig-moment-text', e + 30, 30, `right ${n3(r.T2)} kN`, 'end'), dimText(x - 12, p[1] + 6, `${n3(r.a)}°`, 'end'), dimText(e + 12, p[1] + 6, `${n3(r.b)}°`), handle('ring', p[0], p[1]));
  return svgFigure({ height: 366, label: `Load of ${v.W} kN on two cables at ${n3(r.a)}° and ${n3(r.b)}° with the level. The pulls are ${n3(r.T1)} and ${n3(r.T2)} kN.`, body: out.join('') });
}

// ---------- Stiff bar on two rods ----------
const RD = { x: 80, y: 190, k: 112 };
export const rodLoad = (px) => (px - RD.x) / RD.k;
export function figLiveRods(v, r) {
  const { x, y, k } = RD; const bad = r.st > 250; const drop = (d) => (d / 4) * Math.min(r.end * 11, 74); const X = (d) => x + d * k; const Y = (d) => y + drop(d); const P = X(v.L);
  const out = [rect('fig-wall', x - 30, 34, 4 * k + 60, 18), line('fig-guide', x, y, X(4), y), rect('fig-shear', X(1) - 4, 52, 8, Y(1) - 52), rect(bad ? 'fig-moment' : 'fig-member', X(v.b) - 4, 52, 8, Y(v.b) - 52), area('fig-wall', [[x, y - 7], [X(4), Y(4) - 7], [X(4), Y(4) + 7], [x, y + 7]]), dot('fig-ink-fill', x, y, 7), area('fig-ink-fill', [[x, y + 6], [x - 12, y + 26], [x + 12, y + 26]])];
  out.push(tag('fig-shear-text', X(1) - 10, 84, `${n3(r.F1)} kN`, 'end'), tag('fig-moment-text', X(v.b) + 12, 84, `${n3(r.F2)} kN`, 'start'), loadArrow(P, Y(v.L) + 12, P, Y(v.L) + 62), tag('', P, Y(v.L) + 84, `${v.P} kN`), dimText(X(1), 26, '1 m', 'middle'), dimText(X(v.b), 26, `${v.b.toFixed(1)} m`, 'middle'), handle('load', P, Y(v.L)));
  return svgFigure({ height: 356, label: `Stiff bar on a hinge and two rods, with ${v.P} kN at ${v.L.toFixed(1)} m. The rods carry ${n3(r.F1)} and ${n3(r.F2)} kN.`, body: out.join('') });
}

// ---------- Lock gates ----------
const LK = { t: 60, b: 252, x: 262, g: 252, k: 21 };
export const lockAngle = (px) => (Math.atan((LK.x - px) / ((LK.b - LK.t) / 2)) * 180) / Math.PI;
export const lockWater = (py) => (LK.g - py) / LK.k;
export function figLiveLock(v, r) {
  const { t, b, x, g, k } = LK; const c = (t + b) / 2; const half = (b - t) / 2; const tip = x - half * Math.tan(rad(v.th)); const bad = r.N > 3000; const cls = bad ? 'fig-line-moment' : 'fig-line-ink'; const len = clamp(r.F / 28, 10, 70); const f = rad(v.th);
  const out = [rect('fig-water', 40, t, 290, b - t), rect('fig-wall', 40, t - 16, 290, 16), rect('fig-wall', 40, b, 290, 16), line('fig-guide', x, t, x, b), line(cls, x, t, tip, c), line(cls, x, b, tip, c), dot('fig-ink-fill', x, t, 6), dot('fig-ink-fill', x, b, 6)];
  for (const s of [-1, 1]) { const m = [(x + tip) / 2 - 4, c + (s * half) / 2]; out.push(arrowTo('fig-arrow-v', m[0] - len * Math.cos(f), m[1] + s * len * Math.sin(f), m[0], m[1])); }
  out.push(tag('fig-moment-text', 46, 30, `push between them ${n3(r.N)} kN`, 'start'), dimText(x + 10, c + 6, `${v.th}°`), dimText(185, b + 42, 'from above', 'middle'), handle('tip', tip, c));
  const [m, H, h] = [480, g - v.H * k, g - v.h * k];
  out.push(rect('fig-water', 400, H, m - 400, g - H), rect('fig-water', m + 8, h, 80, g - h), rect('fig-member', m, Math.min(H - 14, g - 60), 8, g - Math.min(H - 14, g - 60)), rect('fig-wall', 390, g, 186, 16), arrowTo('fig-arrow-v', m - clamp(r.F / 28, 10, 70), g - r.y * k, m, g - r.y * k), dimText(484, b + 42, 'from the side', 'middle'), dimText(430, H - 8, `${v.H.toFixed(1)} m`), dimText(m + 92, h + 6 > g - 6 ? g - 6 : h + 6, `${v.h.toFixed(1)} m`), handle('up', 412, H), handle('down', m + 62, h));
  return svgFigure({ height: 310, label: `Lock gates at ${v.th}° with ${v.H.toFixed(1)} m of water upstream and ${v.h.toFixed(1)} m downstream. The leaves push on each other with ${n3(r.N)} kN.`, body: out.join('') });
}

// ---------- River over its bank ----------
const FL = { x: 70, w: 130, g: 262, k: 34 };
export const floodWater = (py) => (FL.g - py) / FL.k;
export function figLiveFlood(v, r) {
  const { x, w, g, k } = FL; const p = g - 3 * k; const e = x + w + 80 + v.b2 * 2.4; const y = g - v.y * k; const wet = r.y2 > 0; const top = 40; const house = (hx) => { const deep = r.y2 > 0.5; return rect(deep ? 'fig-moment' : 'fig-member', hx, p - 40, 44, 40) + area(deep ? 'fig-moment' : 'fig-wall', [[hx - 6, p - 40], [hx + 50, p - 40], [hx + 22, p - 62]]); };
  const out = [rect('fig-water', x, y, w, g - y), wet ? rect('fig-water', x + w, y, e - x - w, p - y) : '', area('fig-wall', [[x - 26, top], [x, top], [x, g], [x + w, g], [x + w, p], [e, p], [e, top], [e + 20, top], [e + 20, g + 18], [x - 26, g + 18]]), house(e - 70)];
  if (wet) out.push(line('fig-guide', x + w, y, x + w, p));
  out.push(tag('fig-moment-text', x + w / 2 + 20, g - 12, `${n3(r.V1)} m/s`), tag('fig-shear-text', x + w + 10, p + 34, wet ? `${n3(r.V2)} m/s` : 'dry', 'start'), dimText(x + w / 2, g + 44, '15 m', 'middle'), dimText((x + w + e) / 2, g + 44, `${v.b2} m`, 'middle'), dimText(x + w + 10, p + 66, 'bank 3 m'), handle('water', x + 16, y));
  return svgFigure({ height: g + 60, label: `River ${v.y.toFixed(1)} m deep in its channel${wet ? `, with ${n3(r.y2)} m of water on the plain` : ', inside its banks'}. It carries ${n3(r.Q)} m³/s.`, body: out.join('') });
}

// ---------- Best size of an order ----------
const OD = { x: 80, y: 290, w: 460, h: 230, n: 6000 };
export const orderAt = (px) => ((px - OD.x) / OD.w) * OD.n;
export function figLiveOrders(v, r) {
  const { x, y, w, h, n } = OD; const most = clamp((1.1 * r.C) / r.least, 3, 10) * r.least; const X = (q) => x + (q / n) * w; const Y = (c) => y - (Math.min(c, most) / most) * h; const good = r.more < 5; const from = (v.D * v.A) / most; const curve = (f, lo) => Array.from({ length: 60 }, (_, i) => { const q = lo + ((n - lo) * i) / 59; return [q, f(q)]; }).filter(([, c]) => c <= most * 1.001).map(([q, c]) => [X(q), Y(c)]); const lo = Math.max(from, 60);
  const out = [line('fig-dim', x, y, x + w + 16, y), line('fig-dim', x, y, x, y - h - 10), ...[1000, 2000, 3000, 4000, 5000, 6000].map((q) => line('fig-dim', X(q), y, X(q), y + 6) + dimText(X(q), y + 28, `${q}`, 'middle')), path('fig-line-shear', curve((q) => (v.D * v.A) / q, lo)), path('fig-line-moment', curve((q) => (q * v.H) / 2, 0)), path('fig-line-ink', curve((q) => (v.D * v.A) / q + (q * v.H) / 2, lo))];
  out.push(line('fig-guide', X(r.best), y, X(r.best), Y(r.least)), dot('fig-ink-fill', X(r.best), Y(r.least), 5), tag('fig-shear-text', x + 10, 26, 'orders', 'start'), tag('fig-moment-text', x + 90, 26, 'storage', 'start'), tag('', x + 176, 26, 'both', 'start'), dimText(x + w + 16, 26, 'pesos a year', 'end'), dimText(x + w / 2, y + 54, 'bags in one order', 'middle'), dot(good ? 'fig-dot-shear' : 'fig-dot-moment', X(v.Q), Y(r.C), 7), handle('size', X(v.Q), Y(r.C)));
  return svgFigure({ height: y + 68, label: `Yearly cost against the size of an order. ${Math.round(v.Q)} bags cost ${Math.round(r.C)} pesos a year. The cheapest size is ${Math.round(r.best)} bags.`, body: out.join('') });
}

// ---------- Boat across a river ----------
const BT = { x: 300, y: 300, t: 100, L: 84 };
export const boatAngle = (px, py) => (Math.atan2(BT.x - px, Math.max(BT.y - py, 1)) * 180) / Math.PI;
export function figLiveBoat(v, r) {
  const { x, y, t, L } = BT; const k = (y - t) / 200; const f = rad(v.q); const bow = [x - L * Math.sin(f), y - L * Math.cos(f)]; const end = x + r.d * k; const at = clamp(end, 40, 580); const p = end === at ? 1 : (at - x) / (end - x); const ok = Math.abs(r.d) <= 10; const cls = ok ? 'fig-line-shear' : 'fig-line-moment';
  const out = [rect('fig-water', 30, t, 560, y - t), rect('fig-wall', 30, t - 22, 560, 22), rect('fig-wall', 30, y, 560, 22), line('fig-guide', x, y, x, t), rect('fig-shear', x - 10 * k, t - 22, 20 * k, 22), dimText(x, t - 32, 'pier', 'middle')];
  for (const cy of [t + 40, t + 90, t + 140]) out.push(arrowTo('fig-arrow-v', 46, cy, 46 + v.c * 18, cy));
  out.push(dimText(46, t + 26, `current ${n3(v.c)} m/s`), line(cls, x, y, at, y - (y - t) * p), dot(ok ? 'fig-dot-shear' : 'fig-dot-moment', at, y - (y - t) * p, 7));
  out.push(`<g transform="translate(${x} ${y}) rotate(${(-v.q).toFixed(1)})"><path class="fig-member" d="M -13 8 L -13 -30 C -13 -48 -5 -60 0 -66 C 5 -60 13 -48 13 -30 L 13 8 Z"/></g>`, arrowTo('fig-arrow-m', x, y, bow[0], bow[1]), tag(ok ? 'fig-shear-text' : 'fig-moment-text', 40, 34, `${n3(Math.abs(r.d))} m ${r.d < 0 ? 'upstream' : 'downstream'} of the pier`, 'start'), handle('bow', bow[0], bow[1]));
  return svgFigure({ height: 336, label: `Boat aimed ${Math.abs(v.q)}° ${v.q < 0 ? 'downstream' : 'upstream'} on a river 200 m wide. It lands ${n3(Math.abs(r.d))} m ${r.d < 0 ? 'upstream' : 'downstream'} of the pier after ${n3(r.t)} s.`, body: out.join('') });
}
