// Influence lines, column interaction, prestressed beam, footing pressure,
// consolidation, pipe flow, traffic flow and the open box of the Live Figures.
import { formatSig } from '../engine/format.js';
import { metres as m, svgFigure, dimText, inkText, line, rect, ground } from './parts.js';
import { rcInteraction } from '../models/rcInteraction.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const poly = (cls, pts) => `<polyline class="${cls}" points="${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}"/>`;
const area = (cls, pts) => `<polygon class="${cls}" points="${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}"/>`;
const dot = (cls, x, y) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6"/>`;
const steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

// ---------- Influence lines ----------
const IL = { x: 70, w: 500, y: 96, v: 226, m: 330, kv: 52, km: 74 };
export const spanFrom = (px, L) => ((px - IL.x) / IL.w) * L;
export function figLiveInfluence(v, r) {
  const { x, w, y, kv, km } = IL; const X = (s) => x + (s / v.L) * w; const px = X(v.x); const pa = X(v.a);
  const V = (o) => IL.v - o * kv; const M = (o) => IL.m + (o / r.peak) * km; const right = v.x > v.L / 2;
  const out = [rect('fig-member', x, y, w, 12), area('fig-member', [[x, y + 12], [x - 12, y + 32], [x + 12, y + 32]]), `<circle class="fig-member" cx="${x + w}" cy="${y + 22}" r="10"/>`, ground(x - 22, x + 22, y + 32), ground(x + w - 22, x + w + 22, y + 32),
    line('fig-guide', pa, y - 4, pa, IL.m + km + 6), arrowTo('fig-arrow-m', px, y - 46, px, y - 2), tag('fig-moment-text', px + (right ? -14 : 14), y - 34, `${v.P} kN`, right ? 'end' : 'start'),
    dimText(x - 8, IL.v + 6, 'V', 'end'), dimText(x - 8, IL.m + 6, 'M', 'end'),
    area('fig-shear', [[x, IL.v], [pa, V(r.vLeft)], [pa, V(r.vRight)], [x + w, IL.v]]), area('fig-moment', [[x, IL.m], [pa, M(r.peak)], [x + w, IL.m]]),
    line('fig-guide', px, y + 12, px, M(r.m(v.x))), dot('fig-dot-shear', px, V(r.v(v.x))), dot('fig-dot-moment', px, M(r.m(v.x))),
    dimText(x + w / 2, IL.m + km + 34, `section at ${m(v.a)} m, span ${m(v.L)} m`, 'middle'), handle('load', px, y - 60), handle('section', pa, y + 6)];
  return svgFigure({ height: IL.m + km + 48, label: `Influence lines for the shear and moment at ${m(v.a)} m on a span of ${m(v.L)} m. With ${v.P} kN at ${m(v.x)} m the shear is ${n3(r.V)} kN and the moment ${n3(r.M)} kilonewton meters.`, body: out.join('') });
}

// ---------- Column interaction ----------
const PM = { sx: 34, sy: 60, k: 0.36, x: 330, y: 330, w: 260, h: 270 };
export const axisDepth = (py) => (py - PM.sy) / PM.k;
export function figLiveInteraction(v, r) {
  const { sx, sy, k, x, y, w, h } = PM; const bw = v.b * k; const H = v.h * k; const yc = sy + v.c * k;
  const at = (c) => rcInteraction({ ...v, c }); const curve = steps(90, (s) => at(v.h * (0.14 + 1.1 * s))).filter((p) => p.phiPn >= 0);
  const Mmax = Math.max(...curve.map((p) => p.phiMn)) * 1.12; const X = (M) => x + (M / Mmax) * w; const Y = (P) => y - (P / (r.cap * 1.12)) * h;
  const bal = at(r.cBalanced); const out = [rect('fig-member', sx, sy, bw, H), rect('fig-moment', sx, sy, bw, Math.min(r.a, v.h) * k), line('fig-ink', sx - 14, yc, sx + bw + 14, yc)];
  for (const d of [v.dc, v.h - v.dc]) for (let i = 0; i < 4; i++) out.push(`<circle class="fig-ink-fill" cx="${sx + 16 + (i * (bw - 32)) / 3}" cy="${sy + d * k}" r="6"/>`);
  out.push(tag('fig-moment-text', sx + bw / 2, sy - 14, 'compression'), dimText(sx + bw / 2, sy + H + 30, `c = ${v.c} mm`, 'middle'),
    line('fig-dim', x, y, x + w + 20, y), line('fig-dim', x, y, x, y - h - 14), dimText(x + w + 16, y + 28, 'φMn, kN·m', 'end'), dimText(x + 8, y - h - 14, 'φPn, kN'),
    poly('fig-curve', [[X(0), Y(r.cap)], ...curve.map((p) => [X(p.phiMn), Y(p.phiPn)]).reverse()]), dot('fig-ink-fill', X(bal.phiMn), Y(bal.phiPn)), inkText(X(bal.phiMn) - 14, Y(bal.phiPn) + 6, 'balanced', 'end'),
    line('fig-guide', x, y, X(r.phiMn), Y(Math.max(0, r.phiPn))), dot('fig-dot-moment', X(r.phiMn), Y(Math.max(0, r.phiPn))), handle('axis', sx + bw, yc));
  return svgFigure({ height: y + 44, label: `Column ${v.b} by ${v.h} mm with a neutral axis at ${v.c} mm. Design axial strength ${n3(r.phiPn)} kN with a design moment of ${n3(r.phiMn)} kilonewton meters.`, body: out.join('') });
}

// ---------- Prestressed beam: section and stresses at midspan ----------
const PS = { x: 46, y: 56, k: 0.3 };
export const tendonFrom = (py, v) => (py - PS.y) / PS.k - v.h / 2;
export function figLivePrestress(v, r) {
  const { x, y, k } = PS; const w = v.b * k; const H = v.h * k; const mid = y + H / 2; const yt = mid + v.e * k; const bottom = y + H;
  const big = Math.max(...[r.axial + r.ecc, r.bend, Math.abs(r.top), Math.abs(r.bottom), Math.abs(r.topPrestress)], 1); const s = 62 / big;
  const out = [rect('fig-member', x, y, w, H), line('fig-guide', x - 14, mid, x + w + 14, mid), dimText(x + w / 2, bottom + 30, `e = ${v.e} mm`, 'middle')];
  const block = (cx, name, top, bot) => {
    const zero = top * bot < 0 ? y + (H * top) / (top - bot) : null; const cls = (f) => (f >= 0 ? 'fig-moment' : 'fig-shear');
    if (zero === null) out.push(area(cls(top + bot), [[cx, y], [cx + top * s, y], [cx + bot * s, bottom], [cx, bottom]]));
    else out.push(area(cls(top), [[cx, y], [cx + top * s, y], [cx, zero]]), area(cls(bot), [[cx, zero], [cx + bot * s, bottom], [cx, bottom]]));
    const word = (f) => (Math.abs(f) < 0.05 ? '' : f > 0 ? 'fig-moment-text' : 'fig-shear-text');
    out.push(line('fig-ink', cx, y, cx, bottom), tag(word(top), cx, y - 12, n3(Math.abs(top))), tag(word(bot), cx, bottom + 28, n3(Math.abs(bot))), dimText(cx, bottom + 58, name, 'middle'));
  };
  block(262, 'prestress', r.topPrestress, r.bottomPrestress); block(404, 'load', r.bend, -r.bend); block(546, 'total', r.top, r.bottom);
  out.push(inkText(333, mid + 6, '+', 'middle'), inkText(475, mid + 6, '=', 'middle'), line('fig-tendon', x + 14, yt, x + w - 14, yt), handle('tendon', x + w / 2, yt));
  return svgFigure({ height: bottom + 72, label: `Prestressed beam ${v.b} by ${v.h} mm with a tendon ${v.e} mm below the centroid. Stress at the top ${n3(r.top)} MPa and at the bottom ${n3(r.bottom)} MPa, compression positive.`, body: out.join('') });
}

// ---------- Footing pressure ----------
const FT = { cx: 320, y: 150, k: 96 };
export const loadOffset = (px) => (px - FT.cx) / FT.k;
export function figLiveFooting(v, r) {
  const { cx, y, k } = FT; const half = (v.L * k) / 2; const px = cx + v.e * k; const s = v.e < 0 ? -1 : 1; const base = y + 40; const q = (p) => base + 4 + (p / Math.max(r.qmax, 150)) * 120;
  const big = cx + s * half; const end = big - s * r.contact * k; const kern = r.kern * k;
  const out = [rect('fig-member', cx - half, y, half * 2, 40), rect('fig-shear', cx - kern, y, kern * 2, 40), rect('fig-ink-line', cx - half, y, half * 2, 40), line('fig-guide', cx, y - 16, cx, base + 4), line('fig-ink', 36, base, 604, base),
    area('fig-moment', [[big, base + 4], [big, q(r.qmax)], [end, q(r.qmin)], [end, base + 4]]), arrowTo('fig-arrow-m', px, y - 74, px, y - 2),
    tag('fig-moment-text', px + (v.e < 0 ? -14 : 14), y - 42, `${v.P} kN`, v.e < 0 ? 'end' : 'start'), tag('fig-moment-text', big, q(r.qmax) + 26, `${n3(r.qmax)} kPa`), handle('load', px, y - 88)];
  if (r.qmin > 0 && r.contact * k > 150) out.push(tag('fig-moment-text', end, q(r.qmin) + 26, n3(r.qmin)));
  out.push(dimText(cx, 372, `base ${m(v.B)} m by ${m(v.L)} m`, 'middle'), tag('fig-shear-text', 40, 34, 'middle third', 'start'));
  return svgFigure({ height: 388, label: `Footing ${m(v.L)} m long with ${v.P} kN at ${v.e.toFixed(2)} m from its center. Largest pressure ${n3(r.qmax)} kPa; ${n3((100 * r.contact) / v.L)} percent of the base is in contact.`, body: out.join('') });
}

// ---------- Consolidation with time ----------
const CO = { x: 40, w: 180, y: 70, h: 240, gx: 300, gw: 290, years: 10 };
export const yearsFrom = (px) => ((px - CO.gx) / CO.gw) * CO.years;
export function figLiveConsolidation(v, r) {
  const { x, w, y, h, gx, gw, years } = CO; const bottom = y + h; const X = (t) => gx + (t / years) * gw; const Y = (U) => y + (U / 100) * h;
  const iso = steps(40, (s) => [x + r.ratio(s * v.H) * w, y + s * h]);
  const out = [rect('fig-soil-grain', x, y, w, h), area('fig-shear', [[x, y], ...iso, [x, bottom]]), rect('fig-soil', x, y - 18, w, 18), rect(v.drains === 2 ? 'fig-soil' : 'fig-wall', x, bottom, w, 18), line('fig-ink', x, y, x + w, y), line('fig-ink', x, bottom, x + w, bottom),
    dimText(x + w / 2, y - 32, 'pressure left', 'middle'), inkText(x + w - 8, bottom - 12, `${m(v.H)} m`, 'end'),
    line('fig-dim', gx, y, gx + gw + 12, y), line('fig-dim', gx, y, gx, bottom + 8), dimText(gx + gw, y - 12, `${years} years`, 'end'), dimText(gx, y - 12, '0', 'middle'), dimText(gx - 8, y + 20, '0%', 'end'), dimText(gx - 8, bottom + 6, '100%', 'end'),
    line('fig-guide', gx, Y(90), gx + gw, Y(90)), dimText(gx + gw, Y(90) - 8, '90%', 'end'), poly('fig-curve', steps(100, (s) => [X(years * s * s), Y(s ? r.at(years * s * s) : 0)])), line('fig-guide', X(v.t), y, X(v.t), Y(r.U)), handle('time', X(v.t), Y(r.U))];
  return svgFigure({ height: bottom + 34, label: `Clay layer ${m(v.H)} m thick draining at ${v.drains === 2 ? 'both faces' : 'the top only'}. After ${m(v.t)} years the average consolidation is ${n3(r.U)} percent.`, body: out.join('') });
}

// ---------- Pipe between two reservoirs ----------
const RP = { x1: 130, x2: 510, y: 286, low: 210, k: 13.5 };
export const levelFrom = (py) => (RP.low - py) / RP.k;
export function figLiveReservoirs(v, r) {
  const { x1, x2, y, low, k } = RP; const top = low - v.H * k; const drop = (head) => top + head * k; const hv = r.velocityHead;
  const energyIn = drop(r.entrance); const energyOut = drop(r.entrance + r.hf); const d = Math.max(8, v.D / 22);
  const out = [rect('fig-water', 24, top, x1 - 24, y + 24 - top), rect('fig-water', x2, low, 616 - x2, y + 24 - low), rect('fig-water', x1, y - d / 2, x2 - x1, d), line('fig-shear', 24, top, x1, top), line('fig-shear', x2, low, 616, low),
    line('fig-ink', x1, 40, x1, y - d / 2), line('fig-ink', x1, y + d / 2, x1, y + 24), line('fig-ink', x2, 40, x2, y - d / 2), line('fig-ink', x2, y + d / 2, x2, y + 24), line('fig-ink', x1, y - d / 2, x2, y - d / 2), line('fig-ink', x1, y + d / 2, x2, y + d / 2), line('fig-ink', 24, y + 24, x1, y + 24), line('fig-ink', x2, y + 24, 616, y + 24),
    poly('fig-line-moment', [[x1, top], [x1 + 3, energyIn], [x2, energyOut], [x2, low]]), poly('fig-line-shear', [[x1 + 3, drop(r.entrance + hv)], [x2, low]]),
    tag('fig-moment-text', x2 - 10, 30, 'energy line', 'end'), tag('fig-shear-text', x1 + 14, y - 26, 'hydraulic grade line', 'start'), dimText((x1 + x2) / 2, y + 44, `L = ${v.L} m, D = ${v.D} mm`, 'middle'), tag('', 562, low - 14, `H = ${m(v.H)}`), handle('level', 77, top)];
  return svgFigure({ height: y + 58, label: `Pipe ${v.L} m long and ${v.D} mm in diameter between reservoirs with levels ${m(v.H)} m apart. Discharge ${n3(r.Q)} liters per second.`, body: out.join('') });
}

// ---------- Traffic flow ----------
const TF = { x: 70, w: 500, y: 330, h: 190, road: 66 };
export const densityFrom = (px, v) => ((px - TF.x) / TF.w) * v.kj;
export function figLiveTraffic(v, r) {
  const { x, w, y, h, road } = TF; const X = (k) => x + (k / v.kj) * w; const Y = (q) => y - (q / 5000) * h; const q = r.flow(v.k); const n = Math.max(1, Math.round((v.k * 0.16)));
  const out = [rect('fig-soil-grain', 20, road - 26, 600, 52), line('fig-guide', 20, road, 620, road)];
  for (let i = 0; i < n; i++) out.push(rect('fig-moment', 20 + ((i + 0.5) * 600) / n - 9, road + 6, 18, 11, 2));
  out.push(line('fig-dim', x, y, x + w + 14, y), line('fig-dim', x, y, x, y - h - 10), dimText(x + 8, y - h - 14, 'flow, veh/h'), dimText(x + w, y + 28, 'density, veh/km', 'end'), poly('fig-curve', steps(60, (s) => [X(s * v.kj), Y(r.flow(s * v.kj))])),
    line('fig-guide', X(r.kCap), y, X(r.kCap), Y(r.qMax)), tag('fig-moment-text', X(r.kCap), Y(r.qMax) - 18, `capacity ${n3(r.qMax)}`), line('fig-ink', x, y, X(v.k), Y(q)), handle('density', X(v.k), Y(q)));
  return svgFigure({ height: y + 42, label: `Flow and density of a traffic stream with a free speed of ${v.uf} km/h. At ${v.k} vehicles per km the flow is ${n3(q)} vehicles per hour.`, body: out.join('') });
}

// ---------- Open box ----------
const BX = { x: 30, y: 60, k: 10, gx: 360, gw: 230, gy: 300, gh: 230 };
export const cutFrom = (px) => (px - BX.x) / BX.k;
export function figLiveBox(v, r) {
  const { x, y, k, gx, gw, gy, gh } = BX; const W = v.a * k; const H = v.b * k; const c = v.x * k; const X = (s) => gx + (s / (v.b / 2)) * gw; const Y = (V) => gy - (V / (r.Vmax * 1.12)) * gh;
  const out = [rect('fig-member', x, y, W, H), rect('fig-shear', x + c, y + c, W - 2 * c, H - 2 * c)];
  for (const [cx, cy] of [[x, y], [x + W - c, y], [x, y + H - c], [x + W - c, y + H - c]]) out.push(rect('fig-hole', cx, cy, c, c));
  out.push(dimText(x + W / 2, y - 16, `${v.a} cm`, 'middle'), dimText(x + W / 2, y + H + 28, `cut x = ${m(v.x)} cm`, 'middle'), line('fig-dim', gx, gy, gx + gw + 14, gy), line('fig-dim', gx, gy, gx, gy - gh - 14), dimText(gx + 8, gy - gh - 14, 'volume'), dimText(gx + gw, gy + 28, 'cut x', 'end'),
    poly('fig-curve', steps(60, (s) => [X((s * v.b) / 2), Y(r.V((s * v.b) / 2))])), line('fig-guide', X(r.x), gy, X(r.x), Y(r.Vmax)), line('fig-line-moment', X(v.x) - 34, Y(r.V(v.x)) + 34 * slope(v, r, gw, gh), X(v.x) + 34, Y(r.V(v.x)) - 34 * slope(v, r, gw, gh)), dot('fig-dot-moment', X(v.x), Y(r.V(v.x))), handle('cut', x + c, y + c));
  return svgFigure({ height: 344, label: `Sheet ${v.a} by ${v.b} cm with squares of ${m(v.x)} cm cut from its corners. Volume of the box ${n3(r.V(v.x))} cubic centimeters; the largest is ${n3(r.Vmax)}.`, body: out.join('') });
}
// Slope of the volume curve as drawn.
const slope = (v, r, gw, gh) => ((12 * v.x * v.x - 4 * (v.a + v.b) * v.x + v.a * v.b) * (v.b / 2) * gh) / (gw * r.Vmax * 1.12);
