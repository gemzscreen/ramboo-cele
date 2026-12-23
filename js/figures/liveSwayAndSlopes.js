// Story that sways, tank in the wind, wet slope, town main by day and night, curve past a tree and uneven vertical curve, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, inkText, line, rect, ground } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const poly = (cls, list) => `<polyline class="${cls}" points="${pts(list)}"/>`;
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const minus = (s) => String(s).replace('-', '−');


// ---------- Story that sways ----------
const DR = { x: 60, w: 190, top: 90, g: 270, k: 2, gx: 440, gw: 150 };
export const storyDrift = (px) => (px - DR.x) / DR.k;
export function figLiveDrift(v, r) {
  const { x, w, top, g, k, gx, gw } = DR; const first = v.d * k; const last = r.end * k; const frame = (cls, s) => poly(`${cls} fig-open`, [[x, g], [x + s, top], [x + w + s, top], [x + w, g]]);
  const out = [ground(x - 40, x + w + 40, g), poly('fig-guide fig-open', [[x, g], [x, top], [x + w, top], [x + w, g]]), frame('fig-line-shear', first), frame('fig-line-ink', last)];
  const p = clamp(v.P / 200, 14, 60); for (const s of [0, w]) out.push(arrowTo('fig-arrow-m', x + s + last, top - 8 - p, x + s + last, top - 6)); out.push(tag('fig-shear-text', x, g + 34, `first ${n3(v.d)} mm`, 'start'), tag('', x + w + 120, g + 34, `in the end ${n3(r.end)} mm`, 'end'));
  const G = (q) => gx + (q / 0.5) * gw; const Y = (m) => g - ((m - 1) / 1) * 150; out.push(line('fig-ink', gx, g, gx + gw, g), line('fig-ink', gx, g, gx, g - 156), poly('fig-line-moment', steps(40, (s) => [G(s / 2), Y(1 / (1 - s / 2))])), line('fig-guide', G(1 / 3), g, G(1 / 3), Y(1.5)), dot('fig-dot-moment', G(r.Q), Y(r.ds), 6), dimText(gx, g + 22, 'Q = 0'), dimText(gx + gw, g + 22, '0.5', 'end'), tag('fig-moment-text', gx, g - 168, `× ${n3(r.ds)}`, 'start'), handle('drift', x + first, top));
  return svgFigure({ height: g + 48, label: `Story under ${v.P} kN of vertical load and ${v.V} kN of shear. It first moves ${n3(v.d)} mm. The vertical load then pushes it on to ${n3(r.end)} mm, ${n3(r.ds)} times as far.`, body: out.join('') });
}

// ---------- Tank in the wind ----------
const TA = { x: 300, g: 300, k: 12, D: 5, h: 4 };
export const tankHeight = (py) => (TA.g - py) / TA.k;
export function figLiveTank(v, r) {
  const { x, g, k, D, h } = TA; const mid = g - v.H * k; const e = (v.b * k) / 2; const t = mid - (h * k) / 2; const b = mid + (h * k) / 2; const w = (D * k) / 2; const bx = Math.min(w, e);
  const full = clamp((v.W - 80) / 770, 0, 1); const out = [ground(130, 470, g), line('fig-line-ink', x - e, g, x - bx, b), line('fig-line-ink', x + e, g, x + bx, b), line('fig-thin', x - e, g, x + bx, b), line('fig-thin', x + e, g, x - bx, b), rect('fig-hole', x - w, t, 2 * w, h * k), rect('fig-water', x - w, b - full * h * k, 2 * w, full * h * k), `<rect class="fig-line-ink" style="fill:none" x="${x - w}" y="${t}" width="${2 * w}" height="${h * k}"/>`];
  const a = clamp(r.F * 1.2, 6, 110); out.push(arrowTo('fig-arrow-m', x - w - 8 - a, mid, x - w - 6, mid), tag('fig-moment-text', x - w - 12, t - 12, `wind ${n3(r.F)} kN`, 'end'));
  const post = (s, up) => { const X = x + s * e; const away = up > 0; return arrowTo(away ? 'fig-arrow-v' : 'fig-arrow-m', X, away ? g + 12 : g + 56, X, away ? g + 56 : g + 12) + tag(away ? 'fig-shear-text' : 'fig-moment-text', X + s * 14, g + 40, `${away ? 'hold down' : 'push up'} ${n3(Math.abs(up))} kN`, s < 0 ? 'end' : 'start'); };
  out.push(post(-1, r.up), post(1, -r.down), dimText(x + w + 34, mid + 5, `${n3(v.H)} m high`), handle('height', x + w + 12, mid));
  return svgFigure({ height: g + 70, label: `Tank of ${v.W} kN on four posts, its middle ${n3(v.H)} m above the ground, in a wind of ${v.V} m/s. ${r.up > 0 ? `Each windward foot must be held down with ${n3(r.up)} kN.` : `Each windward foot still presses with ${n3(-r.up)} kN.`}`, body: out.join('') });
}

// ---------- Wet slope ----------
const WS = { x1: 60, x2: 380, m: 220, y: 230, k: 26, H: 4, bx: 450, by: 290 };
const rock = (x, v) => WS.y - (x - WS.m) * Math.tan((v.b * Math.PI) / 180);
export const waterInSlope = (py, v) => (rock(WS.m, v) - py) / WS.k;
export function figLiveWet(v, r) {
  const { x1, x2, m, k, H, bx, by } = WS; const R = (x, up) => rock(x, v) - up * k; const band = (cls, a, b) => area(cls, [[x1, R(x1, a)], [x2, R(x2, a)], [x2, R(x2, b)], [x1, R(x1, b)]]); const s = Math.tan((v.b * Math.PI) / 180);
  const out = [band('fig-wall', v.hw, H), band('fig-water', 0, v.hw), line('fig-line-ink', x1, R(x1, 0), x2, R(x2, 0)), line('fig-line-shear', x1, R(x1, v.hw), x2, R(x2, v.hw)), dimText(m + 30, R(m + 30, 0) + 34, 'rock')];
  if (v.hw > 0.6) out.push(arrowTo('fig-arrow-v', m - 40, R(m - 40, v.hw / 2), m - 84, R(m - 40, v.hw / 2) + 44 * s));
  const q = 190 / Math.max(r.t, r.FS * r.t); const bar = (cls, x, z) => rect(cls, x, by - z * q, 40, z * q); out.push(line('fig-ink', bx - 12, by, bx + 122, by), bar('fig-moment', bx, r.t), bar('fig-shear', bx + 66, r.FS * r.t), tag('fig-moment-text', bx + 20, by - r.t * q - 8, n3(r.t)), tag('fig-shear-text', bx + 86, by - r.FS * r.t * q - 8, n3(r.FS * r.t)), dimText(bx + 20, by + 20, 'slides', 'middle'), dimText(bx + 86, by + 20, 'holds', 'middle'), dimText(bx + 54, by + 42, 'kPa on the rock', 'middle'), tag('', x1, 376, `factor of safety ${n3(r.FS)}`, 'start'), handle('water', m, R(m, v.hw)));
  return svgFigure({ height: 388, label: `Long slope of ${v.b} degrees with 4 m of soil on rock. Water stands ${n3(v.hw)} m above the rock. The factor of safety is ${n3(r.FS)}; dry it would be ${n3(r.dry)}.`, body: out.join('') });
}

// ---------- Town main by day and night ----------
const NI = { x1: 60, x2: 130, t: 500, g: 300, k: 4 };
export const tankLevel = (py) => (NI.g - py) / NI.k;
export function figLiveNight(v, r) {
  const { x1, x2, t, g, k } = NI; const Y = (z) => g - z * k; const lv = Y(v.E); const end = v.E - r.hf; const out = [ground(150, 590, g), area('fig-wall', [[20, g], [40, lv + 34], [150, lv + 34], [190, g]]), rect('fig-water', x1, lv, x2 - x1, 34), line('fig-line-ink', x1, lv - 14, x1, lv + 34), line('fig-line-ink', x2, lv - 14, x2, lv + 34), line('fig-line-ink', x1, lv + 34, x2, lv + 34)];
  out.push(rect('fig-hole', t, Y(v.z) - 14, 50, v.z * k + 14), line('fig-line-ink', 190, g - 5, t + 14, g - 5), line('fig-line-ink', t + 14, g - 5, t + 14, Y(v.z)), dot('fig-ink-fill', t + 14, Y(v.z), 5), line('fig-guide', x2, lv, t + 60, lv), dimText(t + 60, lv - 8, 'at night', 'end'));
  const cut = end >= 0 ? 1 : v.E / r.hf; out.push(line('fig-line-shear', x2, lv, x2 + cut * (t + 14 - x2), Y(Math.max(0, end)))); if (end > v.z) out.push(line('fig-line-moment', t + 14, Y(v.z), t + 14, Y(end)), dot('fig-dot-shear', t + 14, Y(end), 5));
  out.push(tag('fig-moment-text', 190, g + 34, r.day > 0 ? `tap now: ${n3(r.day)} kPa` : 'tap now: no water', 'start'), tag('', 590, g + 34, `tap at night: ${n3(r.night)} kPa`, 'end'), handle('level', x1, lv));
  return svgFigure({ height: g + 48, label: `Tank with its water ${n3(v.E)} m above the street feeds a town through a ${v.D} mm main that carries ${n3(v.Q)} L/s. ${n3(r.hf)} m of head are lost. The tap has ${r.day > 0 ? `${n3(r.day)} kPa` : 'no water'} now and ${n3(r.night)} kPa at night.`, body: out.join('') });
}

// ---------- Curve past a tree ----------
const TR = { x: 300, y: 50, k: 5, b: 330 };
export const treePlace = (px, py) => ({ d: Math.hypot(px - TR.x, py - TR.y) / TR.k, w: (Math.atan2(px - TR.x, py - TR.y) * 180) / Math.PI });
export function figLiveTree(v, r) {
  const { x, y, k, b } = TR; const h = (v.I * Math.PI) / 360; const far = (b - y) / Math.sin(h) > 280 / Math.cos(h) ? 280 / Math.cos(h) : (b - y) / Math.sin(h); const T = (s, d) => [x + s * d * Math.cos(h), y + d * Math.sin(h)]; const c = r.R / Math.cos(h);
  const arc = steps(240, (q) => { const a = (2 * q - 1) * h; return [x + r.R * Math.sin(a) * k, y + (c - r.R * Math.cos(a)) * k]; }).filter(([X, Y]) => X > 12 && X < 588 && Y < b + 6);
  const out = [line('fig-guide', x, y, ...T(-1, far)), line('fig-guide', x, y, ...T(1, far)), poly('fig-line-shear', arc)]; const tp = r.T * k; for (const s of [-1, 1]) if (tp <= far) { out.push(line('fig-ink', ...T(s, tp), ...T(s, far)), dot('fig-dot-shear', ...T(s, tp), 5)); }
  const w = (v.w * Math.PI) / 180; const X = x + v.d * k * Math.sin(w); const Y = y + v.d * k * Math.cos(w); out.push(line('fig-thin', x, y, X, Y), dot('fig-ink-fill', x, y, 4), dimText(x, y - 14, 'corner where the roads meet', 'middle'), tag('fig-shear-text', x, b + 30, `radius ${n3(r.R)} m, tree ${n3(v.d)} m from the corner`), handle('tree', X, Y));
  return svgFigure({ height: b + 44, label: `Two roads meet at a deflection angle of ${v.I} degrees. A tree stands ${n3(v.d)} m from their meeting point. The curve that just passes it has a radius of ${n3(r.R)} m.`, body: out.join('') });
}

// ---------- Uneven vertical curve ----------
const UN = { x: 300, y: 160, k: 2.2, s: 12 };
export const curveEnd = (px) => Math.abs(px - UN.x) / UN.k;
export function figLiveUneven(v, r) {
  const { x, y, k, s } = UN; const P = (d, e) => [x + d * k, y - e * s]; const a = (v.g1 / 100) * -v.L1; const b = (v.g2 / 100) * v.L2; const one = steps(40, (q) => P(v.L1 * (q - 1), a * (1 - q) - r.h * q * q)); const two = steps(40, (q) => P(v.L2 * q, b * q - r.h * (1 - q) ** 2));
  const out = [line('fig-guide', ...P(0, 0), ...P(-v.L1, a)), line('fig-guide', ...P(0, 0), ...P(v.L2, b)), line('fig-thin', ...P(-v.L1, a), ...P(v.L2, b)), poly('fig-line-shear', one), poly('fig-line-moment', two), line('fig-ink', ...P(0, 0), ...P(0, -r.h)), dot('fig-ink-fill', x, y, 4)];
  if (r.peak !== null) { const [X, Y] = P(r.peak, r.level); out.push(dot('fig-hole', X, Y, 5), `<circle class="fig-ink" style="fill:none" cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="5"/>`); }
  const f = 290; out.push(line('fig-dim', x - v.L1 * k, f, x + v.L2 * k, f), ...[-v.L1, 0, v.L2].map((d) => line('fig-dim', x + d * k, f - 6, x + d * k, f + 6)), tag('fig-shear-text', x - 8, f + 24, `${n3(v.L1)} m`, 'end'), tag('fig-moment-text', x + 8, f + 24, `${n3(v.L2)} m`, 'start'), dimText(20, 30, `heights drawn ${n3(s / k)} times larger`), handle('start', ...P(-v.L1, a)), handle('end', ...P(v.L2, b)));
  return svgFigure({ height: f + 38, label: `Vertical curve from a grade of ${v.g1}% to ${v.g2}%, ${n3(v.L1)} m long before the point of intersection and ${n3(v.L2)} m after it. It passes ${n3(Math.abs(r.h))} m ${r.h >= 0 ? 'below' : 'above'} that point.`, body: out.join('') });
}
