// Slip surface under a footing, V-notch weir, pump and system curves, loan balance, tangent and secant,
// and seepage under sheet piles, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { metres as m, svgFigure, dimText, line, rect } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const poly = (cls, list) => `<polyline class="${cls}" points="${pts(list)}"/>`;
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const dot = (cls, x, y) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6"/>`;
const steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

// ---------- Slip surface under a strip footing ----------
const BC = { cx: 190, y: 60, k: 34, right: 620, bottom: 330 };
export const footingFrom = (px, py) => ({ B: (2 * (px - BC.cx)) / BC.k, D: (py - BC.y) / BC.k });
export function figLiveBearing(v, r) {
  const { cx, y, k, right, bottom } = BC; const rad = Math.PI / 180; const w = (v.B * k) / 2; const base = y + v.D * k;
  const al = (45 + v.phi / 2) * rad; const tan = Math.tan(v.phi * rad); const r0 = (2 * w) / 2 / Math.cos(al);
  // Active wedge, log spiral about the right edge, then the passive wedge, back up to the level of the base.
  const spiral = steps(40, (s) => { const t = (s * Math.PI) / 2; const R = r0 * Math.exp(t * tan); const a = al - Math.PI + t; return [cx + w + R * Math.cos(a), base - R * Math.sin(a)]; });
  const end = spiral[40]; const exit = [end[0] + (end[1] - base) / Math.tan((45 - v.phi / 2) * rad), base];
  const whole = [...spiral, exit]; const cut = whole.findIndex(([x]) => x > right); let shown = whole;
  if (cut > 0) { const [p, q] = [whole[cut - 1], whole[cut]]; shown = [...whole.slice(0, cut), [right, p[1] + ((right - p[0]) / (q[0] - p[0])) * (q[1] - p[1])], [right, base]]; }
  const depth = Math.max(bottom, ...shown.map(([, q]) => q + 16));
  const out = [rect('fig-soil', 20, y, right - 20, depth - y), area('fig-shear', [[cx + w, base], ...shown]), area('fig-moment', [[cx - w, base], [cx + w, base], [cx, base + w * Math.tan(al)]]), poly('fig-line-shear', shown.filter(([, q]) => q > base + 0.5 || cut < 0)), line('fig-guide', 20, base, right, base), line('fig-ink', 20, y, right, y),
    rect('fig-member', cx - w, base - 12, 2 * w, 12), rect('fig-member', cx - 8, y - 14, 16, v.D * k + 2), arrowTo('fig-arrow-m', cx, 4, cx, y - 14),
    dimText(right - 6, y - 16, `B = ${m(v.B)} m, base ${m(v.D)} m down`, 'end'), handle('corner', cx + w, base)];
  return svgFigure({ height: depth + 6, label: `Strip footing ${m(v.B)} m wide at a depth of ${m(v.D)} m, with the soil that must move when it fails. Ultimate bearing capacity ${n3(r.qu)} kPa.`, body: out.join('') });
}

// ---------- V-notch weir ----------
const VN = { cx: 160, y: 300, px: 380, pw: 220, ph: 240, top: 0.6 };
// The notch is 0.65 m deep at every angle, so the drawing is smaller when the notch is wide.
const notchScale = (th) => Math.min(360, 128 / (0.65 * Math.tan((th * Math.PI) / 360)));
export const headFrom = (py, v) => (VN.y - py) / notchScale(v.th);
export function figLiveNotch(v, r) {
  const { cx, y, px, pw, ph, top } = VN; const k = notchScale(v.th); const t = Math.tan((v.th * Math.PI) / 360); const rise = 0.65 * k; const yw = y - v.H * k; const w = (r.top * k) / 2; const most = r.flow(top); const X = (q) => px + (q / most) * pw; const Y = (h) => y - (h / top) * ph;
  const out = [area('fig-wall', [[20, y - rise], [cx - rise * t, y - rise], [cx, y], [cx + rise * t, y - rise], [300, y - rise], [300, y + 34], [20, y + 34]]), area('fig-water', [[cx - w, yw], [cx + w, yw], [cx, y]]), line('fig-line-shear', cx - w, yw, cx + w, yw),
    line('fig-dim', px, y, px + pw, y), line('fig-dim', px, y, px, y - ph), poly('fig-curve', steps(50, (s) => [X(r.flow(s * top)), Y(s * top)])), line('fig-guide', px, Y(v.H), X(r.Q), Y(v.H)), line('fig-guide', X(r.Q), Y(v.H), X(r.Q), y), dot('fig-dot-shear', X(r.Q), Y(v.H)),
    dimText(px, y - ph - 14, 'head H, m'), dimText(px + pw, y + 26, 'flow Q', 'end'), ...[0.2, 0.4, 0.6].map((h) => dimText(px - 8, Y(h) + 6, h.toFixed(1), 'end')), handle('water', cx, yw)];
  return svgFigure({ height: y + 40, label: `V-notch weir of ${v.th} degrees with a head of ${m(v.H)} m. The flow is ${n3(r.Q)} liters per second.`, body: out.join('') });
}

// ---------- Pump and system curves ----------
const PU = { x: 80, y: 300, w: 520, h: 250, Q: 115, H: 50 };
export const liftFrom = (py) => ((PU.y - py) / PU.h) * PU.H;
export function figLivePump(v, r) {
  const { x, y, w, h } = PU; const X = (q) => x + (q / PU.Q) * w; const Y = (H) => y - (H / PU.H) * h;
  const draw = (f) => steps(80, (s) => s * PU.Q).map((q) => [q, f(q)]).filter(([, H]) => H >= 0 && H <= PU.H).map(([q, H]) => [X(q), Y(H)]); const sys = draw(r.system); const run = draw(r.pump);
  const out = [line('fig-dim', x, y, x + w, y), line('fig-dim', x, y, x, y - h), ...[10, 20, 30, 40, 50].map((H) => line('fig-guide', x, Y(H), x + w, Y(H)) + dimText(x - 26, Y(H) + 6, `${H}`, 'end')), ...[25, 50, 75, 100].map((q) => line('fig-dim', X(q), y, X(q), y + 6) + dimText(X(q), y + 28, `${q}`, 'middle')), poly('fig-curve', run), poly('fig-line-moment', sys),
    ...(r.Q > 0 ? [line('fig-guide', X(r.Q), Y(r.H), X(r.Q), y), dot('fig-ink-fill', X(r.Q), Y(r.H))] : []), dimText(x - 6, y - h - 16, 'head, m'), dimText(x + w, y + 56, 'flow, L/s', 'end'), tag('fig-shear-text', x + w - 150, y - h - 14, 'pump', 'end'), tag('fig-moment-text', x + w, y - h - 14, 'pipe system', 'end'), handle('lift', x, Y(v.z))];
  return svgFigure({ height: y + 66, label: r.Q > 0 ? `Pump and system curves crossing at ${n3(r.Q)} liters per second and ${n3(r.H)} m.` : 'The lift is higher than the pump can reach, so no water flows.', body: out.join('') });
}

// ---------- Loan balance ----------
const LN = { x: 60, y: 290, w: 540, h: 220 };
export const yearFrom = (px, v) => ((px - LN.x) / LN.w) * v.n;
export function figLiveLoan(v, r) {
  const { x, y, w, h } = LN; const full = 12 * v.n * r.A; const X = (t) => x + (t / v.n) * w; const Y = (a) => y - (a / full) * h; const paid = (t) => v.P - r.at(t); const all = (t) => 12 * t * r.A; const upTo = (f) => steps(40, (s) => [X(s * v.t), Y(f(s * v.t))]);
  const every = v.n > 12 ? 5 : v.n > 5 ? 2 : 1; const years = []; for (let t = 0; t <= v.n; t += every) years.push(t);
  const out = [...(v.t > 0 ? [area('fig-shear', [...upTo(paid), [X(v.t), y], [x, y]]), area('fig-moment', [...upTo(all), ...upTo(paid).reverse()])] : []), line('fig-line-ink', x, y, X(v.n), Y(full)), poly('fig-curve', steps(60, (s) => [X(s * v.n), Y(paid(s * v.n))])), line('fig-dim', x, y, x + w, y), line('fig-guide', x, Y(v.P), x + w, Y(v.P)), line('fig-guide', X(v.t), y, X(v.t), Y(all(v.t))),
    ...years.map((t) => line('fig-dim', X(t), y, X(t), y + 6) + dimText(X(t), y + 28, `${t}`, 'middle')), dimText(x + w, y + 56, 'years', 'end'), dimText(x, Y(v.P) - 10, 'amount borrowed'), tag('fig-text', x, 34, 'all payments so far', 'start'), handle('time', X(v.t), Y(all(v.t)))];
  return svgFigure({ height: y + 66, label: `Loan of ${v.P} thousand pesos at ${v.r} percent for ${v.n} years. After ${v.t} years ${n3(r.left)} thousand is still owed.`, body: out.join('') });
}

// ---------- Tangent and secant ----------
const TG = { x: 320, y: 190, k: 68, ky: 30 };
export const abscissa = (px) => (px - TG.x) / TG.k;
export function figLiveTangent(v, r) {
  const { x, y, k, ky } = TG; const X = (a) => x + a * k; const Y = (b) => y - b * ky; const [lo, hi] = [-5.4, 5.4];
  const ray = (slope) => { const at = (a) => r.y + slope * (a - v.a); const ends = [-4.5, 4.5].map((a) => { const b = at(a); return Math.abs(b) <= hi ? a : v.a + (Math.max(lo, Math.min(hi, b)) - r.y) / slope; }); return ends.map((a) => [X(a), Y(at(a))]); };
  const out = [line('fig-dim', X(-4.6), y, X(4.6), y), line('fig-dim', x, Y(hi), x, Y(lo)), ...[-4, -3, -2, -1, 1, 2, 3, 4].map((a) => line('fig-dim', X(a), y - 4, X(a), y + 4)), dimText(X(1), y + 26, '1', 'middle'), poly('fig-line-ink', steps(100, (s) => -4.05 + 8.1 * s).map((a) => [X(a), Y(r.f(a))])), poly('fig-line-moment', ray(r.secant)), poly('fig-line-shear', ray(r.slope)),
    tag('fig-shear-text', 24, 380, `tangent, slope ${n3(r.slope)}`, 'start'), tag('fig-moment-text', 616, 380, `secant, slope ${n3(r.secant)}`, 'end'), handle('second', X(v.a + v.h), Y(r.y2)), handle('point', X(v.a), Y(r.y))];
  return svgFigure({ height: 394, label: `Curve y = x cubed over 6 minus 3x over 2. At x = ${v.a} the tangent has a slope of ${n3(r.slope)}. The secant to x = ${n3(v.a + v.h)} has a slope of ${n3(r.secant)}.`, body: out.join('') });
}

// ---------- Seepage under sheet piles ----------
const SP = { x: 320, y: 120, k: 29, half: 300, deep: 270 };
export const tipFrom = (py) => (py - SP.y) / SP.k;
export const placeFrom = (px, py) => ({ x: (px - SP.x) / SP.k, d: (py - SP.y) / SP.k });
export function figLiveSeepage(v, r) {
  const { x, y, k, half, deep } = SP; const at = (eta, xi) => [x + v.s * k * Math.sinh(eta) * Math.sin(xi), y + v.s * k * Math.cosh(eta) * Math.cos(xi)]; const inside = ([a, b]) => Math.abs(a - x) <= half && b <= y + deep;
  // Points of a curve that lie in the drawing; a curve that leaves and comes back gives two pieces.
  const pieces = (cls, list) => { const all = []; let run = []; for (const p of list) { if (inside(p)) run.push(p); else { if (run.length > 1) all.push(run); run = []; } } if (run.length > 1) all.push(run); return all.map((q) => poly(cls, q)).join(''); };
  const heads = Array.from({ length: 9 }, (_, i) => ((i + 1) / 10 - 0.5) * Math.PI); const flows = [0.35, 0.7, 1.05, 1.4, 1.75, 2.1, 2.45]; const up = y - Math.min(6, v.H) * k * 0.5;
  const out = [rect('fig-water', x - half, up, half, y - up), rect('fig-soil', x - half, y, 2 * half, deep), line('fig-line-shear', x - half, up, x, up), line('fig-ink', x - half, y, x + half, y), ...heads.map((q) => pieces('fig-guide-arc', steps(90, (s) => at(3.6 * s, q)))), ...flows.map((e) => pieces('fig-line-shear', steps(160, (s) => at(e, (s - 0.5) * Math.PI)))),
    rect('fig-ink-fill', x - 4, up - 14, 8, y - up + 14 + v.s * k), dimText(x - half + 6, 22, `water ${m(v.H)} m above the ground`), dimText(x + half - 6, y - 12, 'water at the ground', 'end'), handle('tip', x, y + v.s * k), handle('place', x + v.x * k, y + v.d * k)];
  return svgFigure({ height: y + deep + 8, label: `Flow net under sheet piles ${m(v.s)} m deep with ${m(v.H)} m of water. At the point chosen, the pore pressure is ${n3(r.u)} kPa. Exit gradient ${n3(r.exit)}.`, body: out.join('') });
}
