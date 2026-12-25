// Rail on ballast, leaf spring, well near the coast, stone columns, turning platform, two lamps, for the Live Figures.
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

// ---------- Rail on ballast ----------
export const trackWheel = (py) => (138 - py) / 0.45;
export function figLiveTrack(v, r) {
  const [x, y, k, e] = [300, 160, 88, 8]; const shape = (s) => { const q = Math.abs(s) * 1000 * r.B; return Math.exp(-q) * (Math.cos(q) + Math.sin(q)); }; const Y = (s) => y + e * r.y * shape(s); const bad = +r.p.toPrecision(3) > 450; const out = []; const rail = many(120, (t) => { const s = 6.2 * t - 3.1; return [x + s * k, Y(s)]; });
  out.push(area('fig-soil', [...rail.map(([a, b]) => [a, b + 22]), [573, 336], [27, 336]]), line('fig-guide', 27, y, 573, y));
  for (let i = -5; i <= 5; i++) { const s = 0.6 * i; const q = r.Q * shape(s); out.push(rect('fig-wall', f1(x + s * k - 12), f1(Y(s) + 8), 24, 14)); if (q > 0.5) out.push(rect(i === 0 && bad ? 'fig-moment' : 'fig-shear', f1(x + s * k - 9), f1(Y(s) + 26), 18, f1(q * 0.65))); }
  out.push(area('fig-member', [...rail, ...rail.map(([a, b]) => [a, b + 8]).reverse()]));
  const h = 138 - 0.45 * v.P; out.push(arrowTo('fig-load', x, f1(h + 10), x, f1(Y(0) - 2)), tag(bad ? 'fig-moment-text' : 'fig-shear-text', x, f1(Y(0) + 44 + r.Q * 0.65), `${n3(r.Q)} kN`), dimText(24, 28, `wheel ${v.P} kN`), dimText(578, 28, `${n3(r.y)} mm down`, 'end'), dimText(24, 360, 'bars: load on each sleeper'), dimText(578, 360, `rail moment ${n3(r.M)} kN·m`, 'end'), handle('wheel', x, f1(h)));
  return svgFigure({ height: 376, label: `Rail on sleepers and ballast under a wheel of ${v.P} kN. It goes down ${n3(r.y)} mm, and the sleeper under the wheel gets ${n3(r.Q)} kN.`, body: out.join('') });
}

// ---------- Leaf spring ----------
const LS = { x: 300, y: 104, k: 0.34 };
export const leavesEnd = (px) => (2 * (px - LS.x)) / LS.k;
export function figLiveLeaves(v, r) {
  const { x, y, k } = LS; const hi = +r.s.toPrecision(3) > 900; const rise = 0.8 * Math.max(-40, r.rise); const w = (v.L * k) / 2; const t = 9; const at = (u, c) => y + c * (1 - u * u); const out = [];
  out.push(rect('fig-wall', 40, 46, 520, 14), ...[-1, 1].map((q) => rect('fig-wall', f1(x + q * w - 8), 60, 16, y - 60)), path('fig-guide', many(40, (q) => [x + (2 * q - 1) * w, at(2 * q - 1, 72)])));
  for (let i = v.n - 1; i >= 0; i--) { const f = i === 0 ? 1 : 1 - i / v.n; const top = many(30, (q) => { const u = (2 * q - 1) * f; return [x + u * w, at(u, rise) + i * t]; }); out.push(area(hi ? 'fig-moment' : 'fig-member', [...top, ...top.map(([a, b]) => [a, b + t]).reverse()])); }
  const m = at(0, rise) + v.n * t; const e = m + 30 + v.P * 1.2; out.push(arrowTo('fig-load', x, f1(e), x, f1(m + 2)), inkText(x + 14, f1(e - 4), `${v.P} kN`), dimText(24, 28, `span ${v.L} mm, leaves: ${v.n}`), tag(hi ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `${n3(r.s)} MPa`, 'end'), dimText(578, 366, `${n3(r.y)} mm of deflection`, 'end'), dimText(24, 366, 'frame above, axle below'), handle('end', f1(x + w), y + 4));
  return svgFigure({ height: 382, label: `Leaf spring with ${v.n} leaves and a span of ${v.L} mm, held at its ends and pushed up in the middle by ${v.P} kN. It bends ${n3(r.y)} mm, and the stress is ${n3(r.s)} MPa.`, body: out.join('') });
}

// ---------- Well near the coast ----------
const CW = { y: 122, k: 1.2, w: 350 };
export const coastWell = (py) => (py - CW.y) / CW.k;
export function figLiveCoast(v, r) {
  const { y, k, w } = CW; const c = 70; const head = (x) => (v.h * (1 - Math.exp(-(x - c) / 90))) / (1 - Math.exp(-(w - c) / 90)); const pumped = (x) => Math.max(0, head(x) - v.s * Math.exp(-Math.abs(x - w) / 45)); const X = many(130, (t) => c + (578 - c) * t); const up = (h) => y - 16 * h; const down = (h) => y + 40 * h * k; const salt = r.left <= 0; const out = [];
  out.push(area('fig-soil', [[24, y + 30], [c, y], [c + 70, y - 82], [578, y - 88], [578, 334], [24, 334]]), area('fig-water', [...X.map((x) => [x, up(pumped(x))]), ...X.map((x) => [x, down(pumped(x))]).reverse()]), path('fig-guide', X.map((x) => [x, up(head(x))])), path('fig-guide', X.map((x) => [x, down(head(x))])), path('fig-line-moment', X.map((x) => [x, down(pumped(x))])), path('fig-line-shear', X.map((x) => [x, up(pumped(x))])));
  const b = y + k * v.b; out.push(line('fig-line-shear', 14, y, c, y), line('fig-guide', c, y, 578, y), rect(salt ? 'fig-moment' : 'fig-hole', w - 7, y - 96, 14, f1(b - y + 96)), dimText(14, y - 10, 'sea'), dimText(570, y + 24, 'fresh water', 'end'), dimText(34, 324, 'salt water'));
  out.push(dimText(24, 28, `water table ${v.h.toFixed(1)} m, drawdown ${n3(v.s)} m`.replace(/(\.\d*?[1-9])0+ m$/, '$1 m')), tag(salt ? 'fig-moment-text' : 'fig-shear-text', 578, 28, salt ? 'salt water in the well' : `${n3(r.left)} m to the salt water`, 'end'), handle('bottom', w, f1(b)));
  return svgFigure({ height: 346, label: `Section of a coast with a well that ends ${v.b} m below the sea level. Fresh water floats on salt water. Under the pumped well the salt water is ${n3(r.zw)} m deep.`, body: out.join('') });
}

// ---------- Stone columns ----------
const ST = { x: 160, y: 196, k: 46 };
export const stoneNext = (px) => (px - ST.x) / ST.k;
export function figLiveStones(v, r) {
  const { x, y, k } = ST; const a = (v.D * k) / 2; const s = v.s * k; const h = (s * Math.sqrt(3)) / 2; const out = [rect('fig-soil', 24, 56, 330, 280)];
  for (let j = -5; j <= 5; j++) for (let i = -6; i <= 6; i++) { const [cx, cy] = [x + s * (i + (j % 2 ? 0.5 : 0)), y + j * h]; if (cx - a > 26 && cx + a < 353 && cy - a > 58 && cy + a < 334) out.push(dot('fig-wall', cx, cy, f1(a))); }
  const q = s / Math.sqrt(3); out.push(path('fig-guide', many(6, (t) => [x + q * Math.sin(2 * Math.PI * t), y - q * Math.cos(2 * Math.PI * t)])), line('fig-dim', x, y, f1(x + s), y));
  const [gy, H] = [306, 200]; const Y = (z) => (H * z) / 300; const bad = +r.S.toPrecision(3) > 200; out.push(rect('fig-member', 404, gy - H, 56, H), rect(bad ? 'fig-moment' : 'fig-shear', 490, f1(gy - Y(r.S)), 56, f1(Y(r.S))), line('fig-line-moment', 388, f1(gy - Y(200)), 562, f1(gy - Y(200))), line('fig-dim', 388, gy, 562, gy), inkText(432, gy - H - 10, '300', 'middle'), inkText(518, f1(gy - Y(r.S) + 24), n3(r.S), 'middle'), dimText(432, gy + 24, 'clay alone', 'middle'), dimText(518, gy + 24, 'columns', 'middle'), dimText(475, gy + 48, 'settlement, mm', 'middle'));
  out.push(dimText(24, 28, `columns ${v.D.toFixed(2)} m, ${v.s.toFixed(1)} m apart`), dimText(578, 28, `${n3(r.pc)}% of the area`, 'end'), handle('next', f1(x + s), y));
  return svgFigure({ height: 372, label: `Plan of stone columns ${n3(v.D)} m in diameter and ${n3(v.s)} m apart. They cover ${n3(r.pc)}% of the ground, and the fill settles ${n3(r.S)} mm.`, body: out.join('') });
}

// ---------- Turning platform ----------
const PL = { x: 172, y: 196, k: 54, q: -0.5 };
export const platformWalk = (px, py) => Math.hypot(px - PL.x, py - PL.y) / PL.k;
export function figLivePlatform(v, r) {
  const { x, y, k, q } = PL; const at = (b, a = q) => [x + b * k * Math.cos(a), y + b * k * Math.sin(a)]; const [px, py] = at(v.b); const bad = +r.g.toPrecision(3) > 0.5; const out = []; const sweep = Math.min(5.6, 0.2 * r.n2);
  out.push(dot('fig-member', x, y, 2.5 * k), dot('fig-ink-fill', x, y, 4), line('fig-guide', x, y, ...at(2.3).map(f1)), path('fig-line-shear', many(40, (t) => at(2.72, q - 0.25 - sweep * t))));
  const e = q - 0.25 - sweep; const [ex, ey] = at(2.72, e); out.push(area('fig-shear', [[ex + 13 * Math.sin(e), ey - 13 * Math.cos(e)], [ex + 6 * Math.cos(e), ey + 6 * Math.sin(e)], [ex - 6 * Math.cos(e), ey - 6 * Math.sin(e)]]));
  const [gx, gy, W, H] = [386, 300, 176, 200]; const S = (b) => (v.n * r.I1) / (r.I + v.m * b * b); const top = 1.1 * S(0); const X = (b) => gx + (W * b) / 2.3; const Y = (z) => gy - (H * z) / top; out.push(line('fig-dim', gx, gy, gx + W, gy), line('fig-dim', gx, gy, gx, gy - H), path('fig-line-moment', many(50, (t) => [X(2.3 * t), Y(S(2.3 * t))])), line('fig-guide', f1(X(v.b)), gy, f1(X(v.b)), f1(Y(r.n2))), dot(bad ? 'fig-moment' : 'fig-ink-fill', X(v.b), Y(r.n2), 6), tag('fig-moment-text', f1(X(v.b) + (v.b > 1.6 ? -12 : 12)), f1(Y(r.n2) + (v.b > 1.6 ? 26 : -12)), `${n3(r.n2)} rpm`, v.b > 1.6 ? 'end' : 'start'), dimText(gx, gy + 22, 'center'), dimText(gx + W, gy + 22, 'edge', 'end'), dimText(gx + W / 2, gy + 48, 'speed of the platform', 'middle'));
  out.push(dimText(24, 28, `person ${v.m} kg, ${v.b.toFixed(2)} m out`), dimText(578, 28, `${v.n} rpm at the edge`, 'end'), handle('person', f1(px), f1(py)));
  return svgFigure({ height: 372, label: `Round platform from above with a person of ${v.m} kg standing ${n3(v.b)} m from the center. It turns at ${n3(r.n2)} rpm.`, body: out.join('') });
}

// ---------- Two lamps ----------
const DK = { x: 46, k: 8.4 };
export const darkestLamp = (px) => (px - DK.x) / DK.k;
export function figLiveDarkest(v, r) {
  const { x, k } = DK; const x2 = x + v.d * k; const [gy, H] = [300, 190]; const top = Math.max(20, 4 * r.E); const E = (u) => v.I1 / u ** 2 + v.I2 / (v.d - u) ** 2; const Y = (z) => gy - (H * Math.min(z, top)) / top; const dark = +r.E.toPrecision(3) < 5; const out = []; const c = many(300, (t) => { const u = v.d * (0.002 + 0.996 * t); return [u, E(u)]; }).filter(([, z]) => z <= top).map(([u, z]) => [x + u * k, Y(z)]);
  out.push(area(dark ? 'fig-moment' : 'fig-shear', [[c[0][0], gy], ...c, [c[c.length - 1][0], gy]]), line('fig-line-ink', x - 16, gy, f1(x2 + 16), gy), line('fig-line-moment', x, f1(Y(5)), f1(x2), f1(Y(5))));
  out.push(...[[x, v.I1], [x2, v.I2]].flatMap(([a, i]) => [line('fig-dim', f1(a), gy, f1(a), 74), dot('fig-moment', a, 74, f1(5 + Math.cbrt(i) * 0.7))]), line('fig-guide', f1(x + r.x * k), gy, f1(x + r.x * k), 60), dot('fig-ink-fill', x + r.x * k, Y(r.E), 5));
  out.push(tag(dark ? 'fig-moment-text' : 'fig-shear-text', f1(x + r.x * k), 52, `${n3(r.E)} lx`), tag('fig-moment-text', f1(x + r.x * k), gy + 24, `${n3(r.x)} m`), dimText(24, 28, `${v.I1} cd`), dimText(578, 28, `${v.I2} cd, ${v.d} m away`, 'end'), dimText(24, gy + 48, 'red line: 5 lx'), handle('lamp', f1(x2), 74));
  return svgFigure({ height: 364, label: `Two lamps of ${v.I1} and ${v.I2} cd, ${v.d} m apart, with the curve of the light between them. The darkest point is ${n3(r.x)} m from the left lamp, with ${n3(r.E)} lx.`, body: out.join('') });
}
