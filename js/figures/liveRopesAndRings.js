// Rope around a bollard, ring of an arch dam, tank on a truck, king post, spline, overloaded trucks, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, line, rect, ground, loadArrow } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const many = (n, f) => [...Array(n + 1)].map((_, i) => f(i / n));

// ---------- Rope around a bollard ----------
const RO = { x: 122, y: 178, r: 40, gx: 290, gk: 92, gy: 290, gh: 210, top: 24 };
export const ropeTurns = (px) => (px - RO.gx) / RO.gk;
export function figLiveRope(v, r) {
  const { x, y, gx, gk, gy, gh, top } = RO; const ok = r.hold >= 12; const X = (n) => gx + n * gk; const Y = (T) => gy - (Math.min(T, top) / top) * gh;
  const at = (n) => { const q = 2 * Math.PI * n; const R = RO.r + 4 + 7 * n; return [x + R * Math.cos(q), y + R * Math.sin(q)]; }; const e = at(v.n); const q = 2 * Math.PI * v.n; const out = [dot('fig-wall', x, y, RO.r), dot('fig-ink-fill', x, y, 4)];
  out.push(line('fig-line-ink', x + RO.r + 4, y, x + RO.r + 4, 74), path('fig-line-ink', many(120, (t) => at(t * v.n))), arrowTo('fig-arrow-m', x + RO.r + 4, 84, x + RO.r + 4, 40), arrowTo('fig-arrow-v', e[0], e[1], e[0] - 58 * Math.sin(q), e[1] + 58 * Math.cos(q)));
  const T = (n) => (v.H * Math.exp(2 * Math.PI * v.mu * n)) / 1000; const last = Math.min(3, Math.log((1000 * top) / v.H) / (2 * Math.PI * v.mu)); const c = many(60, (t) => [X(t * last), Y(T(t * last))]);
  out.push(line('fig-dim', gx, gy, gx + 3 * gk + 8, gy), line('fig-dim', gx, gy, gx, gy - gh - 10), line('fig-line-moment', gx, Y(12), gx + 3 * gk, Y(12)), path('fig-line-shear', c));
  for (const n of [1, 2, 3]) out.push(line('fig-dim', X(n), gy, X(n), gy + 6), dimText(X(n), gy + 24, `${n}`, 'middle'));
  out.push(dimText(gx + 3 * gk, gy + 46, 'turns', 'end'), dimText(gx + 8, Y(12) - 8, 'the boat pulls 12 kN'), dimText(x + 56, 48, '12 kN'), tag(ok ? 'fig-shear-text' : 'fig-moment-text', 575, 28, `holds ${n3(r.hold)} kN`, 'end'), dimText(24, gy + 24, `hand ${v.H} N`), dimText(24, gy + 46, `${n3(v.n)} turns`), line('fig-guide', X(v.n), gy, X(v.n), Y(r.hold)), r.hold > top ? dimText(X(v.n) - 16, Y(top) + 5, 'off the chart', 'end') : '', handle('turns', X(v.n), Y(r.hold)));
  return svgFigure({ height: gy + 58, label: `Rope with ${n3(v.n)} turns around a post, seen from above. A hand pull of ${v.H} N holds up to ${n3(r.hold)} kN, and the boat pulls with 12 kN.`, body: out.join('') });
}

// ---------- Ring of an arch dam ----------
const AD = { x: 290, y: 196, k: 3 };
export const crownAngle = (py) => (720 / Math.PI) * Math.atan((AD.y - py) / AD.k / 40);
export function figLiveArchdam(v, r) {
  const { x, y, k } = AD; const f = (v.q * Math.PI) / 360; const R = r.r * k; const cy = y + R * Math.cos(f); const P = (a, d) => [x + (R + d) * Math.sin(a), cy - (R + d) * Math.cos(a)]; const w = (v.t * k) / 2; const bad = r.f > 5; const o = many(40, (t) => P((2 * t - 1) * f, w)); const i = many(40, (t) => P((1 - 2 * t) * f, -w)); const a = x - 120; const b = x + 120; const crown = cy - R;
  const out = [area('fig-water', [...o, [b, 34], [a, 34]]), rect('fig-soil', 50, 34, a - 50, 206), rect('fig-soil', b, 34, 530 - b, 206), area(bad ? 'fig-moment' : 'fig-wall', [...o, ...i])];
  for (const s of [-1, 1]) { const [px, py] = P(s * f, 0); const c = Math.cos(f); const d = Math.sin(f); out.push(arrowTo('fig-arrow-m', px, py, px + s * 52 * c, py + 52 * d)); }
  if (cy < 330) out.push(line('fig-guide', a, y, x, cy), line('fig-guide', b, y, x, cy), dot('fig-ink-fill', x, cy, 3));
  out.push(dimText(60, 58, 'rock'), dimText(520, 58, 'rock', 'end'), dimText(x, 58, `water, ${v.h} m above`, 'middle'), tag('fig-moment-text', 520, 268, `push ${n3(r.T / 1000)} MN`, 'end'), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 520, 292, `${n3(r.f)} MPa`, 'end'), dimText(60, 268, `${v.q}°, radius ${n3(r.r)} m`), dimText(60, 292, `${v.t.toFixed(1)} m thick`), handle('crown', x, crown));
  return svgFigure({ height: 336, label: `Ring of an arch dam from above, 80 m wide with a central angle of ${v.q}° under ${v.h} m of water. The push along it is ${n3(r.T / 1000)} MN and the concrete feels ${n3(r.f)} MPa.`, body: out.join('') });
}

// ---------- Water tank on a truck ----------
const SP = { x: 120, y: 96, k: 110, ax: 200, ak: 56 };
export const truckPush = (px) => (px - SP.ax) / SP.ak;
export const spillDepth = (py) => (SP.y + 1.5 * SP.k - py) / SP.k;
export function figLiveSpill(v, r) {
  const { x, y, k, ax, ak } = SP; const b = y + 1.5 * k; const X2 = x + 3 * k; const rest = b - v.d * k; const water = [[x, b], [x, b - r.y1 * k], [x + r.wet * k, b - r.y2 * k], [x + r.wet * k, b]]; const out = [area('fig-water', water), line('fig-line-shear', x, b - r.y1 * k, x + r.wet * k, b - r.y2 * k), line('fig-guide', x, rest, X2 + 34, rest)];
  out.push(line('fig-line-ink', x, y, x, b), line('fig-line-ink', X2, y, X2, b), rect('fig-wall', x - 14, b, 3 * k + 100, 12), rect('fig-member', X2 + 48, b - 62, 38, 62), dot('fig-ink-fill', x + 46, b + 26, 14), dot('fig-ink-fill', X2 + 40, b + 26, 14), ground(40, 580, b + 40));
  if (r.V > 1e-6) out.push(`<path class="fig-line-shear" fill="none" d="M ${x} ${y} Q ${x - 28} ${y} ${x - 34} ${b + 34}"/>`);
  out.push(arrowTo('fig-arrow-m', ax - 30, 50, ax + v.a * ak, 50), dimText(40, 28, `speeds up at ${v.a.toFixed(1)} m/s²`), tag(r.V > 1e-6 ? 'fig-moment-text' : 'fig-shear-text', 580, 28, r.V > 1e-6 ? `${n3(1000 * r.V)} L spilled` : 'no spill', 'end'), dimText(40, b + 66, `rear ${n3(r.y1)} m`), dimText(580, b + 66, r.y2 > 0 ? `front ${n3(r.y2)} m` : 'front dry', 'end'), handle('push', ax + v.a * ak, 50), handle('level', X2 + 24, rest));
  return svgFigure({ height: b + 78, label: `Open tank on a truck that speeds up at ${v.a.toFixed(1)} m/s². The water is ${n3(r.y1)} m deep at the rear wall and ${n3(r.y2)} m at the front.${r.V > 1e-6 ? ' Water runs over the rear wall.' : ''}`, body: out.join('') });
}

// ---------- Beam with a king post ----------
const KP = { x: 300, y: 92, k: 56, g: 336, m: 0.72 };
export const postFoot = (py) => (py - KP.y) / KP.k;
export function figLiveKingpost(v, r) {
  const { x, y, k, g, m } = KP; const h = (v.L / 2) * k; const foot = y + v.a * k; const bad = r.T > 200 || r.s > 10; const l = v.L / 2; const M = (s) => (3 * v.w * l * s) / 8 - (v.w * s * s) / 2; const c = many(60, (t) => { const s = l - Math.abs(2 * t - 1) * l; return [x + (2 * t - 1) * h, g - m * M(s)]; }); const c0 = many(60, (t) => [x + (2 * t - 1) * h, g - m * r.M0 * (1 - (2 * t - 1) ** 2)]);
  const out = [line('fig-load', x - h, y - 46, x + h, y - 46), ...many(8, (t) => loadArrow(x + (2 * t - 1) * h, y - 46, x + (2 * t - 1) * h, y - 11)), rect(bad ? 'fig-moment' : 'fig-member', x - h, y - 9, 2 * h, 18), line(r.T > 200 ? 'fig-line-moment' : 'fig-line-shear', x - h, y, x, foot), line(r.T > 200 ? 'fig-line-moment' : 'fig-line-shear', x + h, y, x, foot), line('fig-line-ink', x, y + 9, x, foot), arrowTo('fig-ink', x - h, y + 44, x - h, y + 12), arrowTo('fig-ink', x + h, y + 44, x + h, y + 12)];
  out.push(line('fig-dim', x - h, g, x + h, g), path('fig-guide', c0), area('fig-moment', c), dimText(x, 28, `${v.w} kN/m over ${v.L.toFixed(1)} m`, 'middle'), tag('fig-shear-text', 24, 28, `rods ${n3(r.T)} kN`, 'start'), tag('fig-moment-text', 576, 28, `${n3(r.s)} MPa`, 'end'), dimText(24, 386, `moment ${n3(r.M)} kN·m`), dimText(576, 386, `dotted: ${n3(r.M0)} without the post`, 'end'), handle('foot', x, foot));
  return svgFigure({ height: 400, label: `Beam of ${v.L.toFixed(1)} m with a post of ${v.a.toFixed(2)} m below its middle on two sloping rods. The rods pull with ${n3(r.T)} kN and the largest moment is ${n3(r.M)} kN·m.`, body: out.join('') });
}

// ---------- Curve through three points ----------
const SL = { x: 70, y: 280, kx: 11.5, k: 22 };
export const splineLevel = (py) => (SL.y - py) / SL.k;
export function figLiveSpline(v, r) {
  const { x, y, kx, k } = SL; const h = 20; const P = (s, z) => [x + s * kx, y - z * k]; const half = (a, s) => a + ((v.y1 - a) / h - (r.M * h) / 6) * s + (r.M * s ** 3) / (6 * h); const S = (s) => (s <= h ? half(v.y0, s) : half(v.y2, 2 * h - s)); const Q = (s) => { const t = s / h; return v.y0 + (v.y1 - v.y0) * t + (r.D * t * (t - 1)) / 2; };
  const out = [line('fig-dim', x, y, x + 40 * kx + 14, y), line('fig-guide', ...P(10, 0), ...P(10, 10.5)), path('fig-guide', [P(0, v.y0), P(20, v.y1), P(40, v.y2)]), path('fig-line-shear', many(60, (t) => P(40 * t, Q(40 * t)))), path('fig-line-moment', many(60, (t) => P(40 * t, S(40 * t))))];
  for (const s of [0, 10, 20, 30, 40]) out.push(line('fig-dim', x + s * kx, y, x + s * kx, y + 6), dimText(x + s * kx, y + 44, `${s} m`, 'middle'));
  out.push(dot('fig-dot-shear', ...P(10, r.par), 4), dot('fig-dot-moment', ...P(10, r.y), 5), tag('fig-moment-text', 30, 24, `spline ${n3(r.y)} m`, 'start'), tag('fig-shear-text', 570, 24, `parabola ${n3(r.par)} m`, 'end'), handle('first', ...P(0, v.y0)), handle('middle', ...P(20, v.y1)), handle('last', ...P(40, v.y2)));
  return svgFigure({ height: y + 58, label: `Three points at levels of ${v.y0.toFixed(1)}, ${v.y1.toFixed(1)} and ${v.y2.toFixed(1)} m, joined by straight lines, one parabola and a spline. At 10 m the spline gives ${n3(r.y)} m.`, body: out.join('') });
}

// ---------- Overloaded trucks ----------
const OV = { gx: 292, gk: 27, gy: 280, gh: 200 };
export const axleLoad = (px) => 10 + (px - OV.gx) / OV.gk;
export function figLiveOverload(v, r) {
  const { gx, gk, gy, gh } = OV; const X = (W) => gx + (W - 10) * gk; const Y = (n) => gy - (n / 30) * gh; const life = (W) => v.n / (1 - v.p / 100 + (v.p / 100) * (W / 10) ** 4); const out = [ground(24, 246, 132), rect('fig-member', 40, 62 - v.W, 130, 34 + v.W), rect('fig-wall', 178, 56, 44, 40), dot('fig-ink-fill', 74, 116, 15), dot('fig-ink-fill', 198, 116, 15), loadArrow(74, 40, 74, 98)];
  for (let i = 0; i < 16; i++) { const px = 40 + (i % 8) * 25; const py = 186 + Math.floor(i / 8) * 25; const part = clamp(r.k - i, 0, 1); if (part > 0) out.push(rect('fig-moment', px, py, 21 * part, 21)); out.push(rect('fig-open', px, py, 21, 21)); }
  out.push(dimText(40, 172, 'one heavy pass does'), dimText(40, 258, `${n3(r.k)} design passes`), dimText(24, 24, `${v.W.toFixed(1)} t on the axle`), line('fig-dim', gx, gy, gx + 10 * gk + 8, gy), line('fig-dim', gx, gy, gx, gy - gh - 10), line('fig-guide', gx, Y(v.n), gx + 10 * gk, Y(v.n)), path('fig-line-moment', many(50, (t) => [X(10 + 10 * t), Y(life(10 + 10 * t))])));
  for (const W of [10, 15, 20]) out.push(line('fig-dim', X(W), gy, X(W), gy + 6), dimText(X(W), gy + 24, `${W}`, 'middle'));
  out.push(dimText(gx + 10 * gk, gy + 46, 'tonnes on the axle', 'end'), dimText(gx + 10 * gk, Y(v.n) - 8, `design ${v.n} years`, 'end'), tag('fig-moment-text', 575, 24, `lasts ${n3(r.Y)} years`, 'end'), handle('axle', X(v.W), Y(r.Y)));
  return svgFigure({ height: gy + 58, label: `Road designed for ${v.n} years. With ${v.p}% of the trucks at ${v.W.toFixed(1)} tonnes on the axle it lasts ${n3(r.Y)} years.`, body: out.join('') });
}
