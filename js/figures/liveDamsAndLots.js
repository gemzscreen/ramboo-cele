// Three-hinged arch, bolted bracket, stirrups of a beam, concrete dam, jet from a tank and a lot with four corners, for the Live Figures.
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

// ---------- Three-hinged arch ----------
const AR = { x: 40, k: 14, y: 340, L: 40 };
export const archLoad = (px) => (px - AR.x) / AR.k;
export const archRise = (py) => (AR.y - py) / AR.k;
export function figLiveArch(v, r) {
  const { x, k, y, L } = AR; const X = (s) => x + s * k; const Y = (h) => y - h * k; const all = steps(160, (q) => q * L).concat(v.x).sort((a, b) => a - b); const axis = all.map((s) => [X(s), Y(r.arch(s))]); const thrust = all.map((s) => [X(s), Y(r.line(s))]);
  const top = Y(r.line(v.x)); const at = clamp(top - 14, 66, y); const push = 26 + Math.min(44, r.H / 8);
  const out = [area('fig-moment', [...axis, ...thrust.slice().reverse()]), poly('fig-line-moment', thrust), poly('fig-curve', axis), line('fig-dim', X(0), y, X(L), y), ...[[0, 0], [L / 2, r.arch(L / 2)], [L, 0]].map(([s, h]) => `<circle class="fig-member" cx="${X(s)}" cy="${Y(h).toFixed(1)}" r="6"/>`), rect('fig-wall', X(0) - 16, y + 7, 32, 14), rect('fig-wall', X(L) - 16, y + 7, 32, 14),
    arrowTo('fig-arrow-v', X(0) + 22, y + 44, X(0) + 22 + push, y + 44), arrowTo('fig-arrow-v', X(L) - 22, y + 44, X(L) - 22 - push, y + 44), tag('fig-shear-text', X(L / 2), y + 48, `thrust H = ${n3(r.H)} kN`), arrowTo('fig-arrow-m', X(v.x), at - 40, X(v.x), at + 12), tag('fig-moment-text', clamp(X(v.x), 60, 560), at - 48, `${v.P} kN`), handle('crown', X(L / 2), Y(v.h)), handle('load', X(v.x), at - 22)];
  return svgFigure({ height: y + 62, label: `Three-hinged arch with a span of 40 m and a rise of ${v.h} m, ${v.P} kN at ${v.x} m from the left. The thrust is ${n3(r.H)} kN and the largest bending moment ${n3(Math.max(r.Mmax, -r.Mmin))} kN·m.`, body: out.join('') });
}

// ---------- Bolted bracket ----------
const BT = { x: 210, y: 180, k: 0.72 };
export const bracketLoad = (px) => (px - BT.x) / BT.k;
export function figLiveBolts(v, r) {
  const { x, y, k } = BT; const half = ((v.n - 1) / 2) * v.p * k + 26; const right = x + v.e * k; const out = [rect('fig-wall', x - 90, 16, 180, 330), area('fig-member', [[x - v.g * k / 2 - 24, y - half], [x + v.g * k / 2 + 24, y - half], [Math.max(right + 24, x + v.g * k / 2 + 24), y - 26], [Math.max(right + 24, x + v.g * k / 2 + 24), y + 26], [x + v.g * k / 2 + 24, y + half], [x - v.g * k / 2 - 24, y + half]])];
  const reach = (F) => 12 + Math.min(70, F * 0.62);
  for (const b of r.bolts) { const bx = x + b.x * k; const by = y - b.y * k; const f = reach(b.F) / (b.F || 1); const hot = b.F > r.Fmax * 0.999; out.push(`<circle class="${hot ? 'fig-moment' : 'fig-hole'}" cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${(v.d * k * 0.6).toFixed(1)}"/>`, arrowTo(hot ? 'fig-arrow-m' : 'fig-arrow-v', +bx.toFixed(1), +by.toFixed(1), +(bx + b.fx * f).toFixed(1), +(by - b.fy * f).toFixed(1))); }
  const still = x - r.ic * k; if (still > 24) out.push(line('fig-guide', still, y - 14, still, y + 14), line('fig-guide', still - 14, y, still + 14, y), still < x - 160 ? dimText(still, y + 34, 'still point', 'middle') : '');
  out.push(arrowTo('fig-arrow-m', right, y + 4, right, y + 92), tag('fig-moment-text', clamp(right, 60, 560), y + 116, `${v.P} kN`), line('fig-dim', x, 366, right, 366), line('fig-dim', x, 360, x, 372), line('fig-dim', right, 360, right, 372), dimText(Math.max(right, x) + 10, 372, `e = ${v.e} mm`), tag('fig-moment-text', 630, 34, `worst bolt ${n3(r.Fmax)} kN`, 'end'), dimText(630, 62, `without e: ${n3(r.direct)} kN each`, 'end'), handle('load', right, y));
  return svgFigure({ height: 386, label: `Bracket with ${2 * v.n} bolts and a load of ${v.P} kN at ${v.e} mm from the middle of the group. The most loaded bolt takes ${n3(r.Fmax)} kN.`, body: out.join('') });
}

// ---------- Stirrups along a beam ----------
const ST = { x: 60, k: 180, y: 30, base: 350, ky: 0.32 };
export const stirrupPlace = (px) => ((px - ST.x) / ST.k) * 1000 / 1.5;
export const stirrupLevel = (py, v, r) => { const phi = (ST.base - py) / ST.ky; const Vs = phi / 0.75 - r.Vc; return Vs > 1 ? (157 * 275 * v.d) / 1000 / Vs : 400; };
export function figLiveStirrups(v, r) {
  const { x, k, y, base, ky } = ST; const X = (m) => x + m * k; const h = (v.d + 60) * k / 1000; const Y = (V) => base - V * ky; const out = [rect('fig-wall', x - 34, y, 34, h + 26), rect('fig-member', x, y, 3 * k, h), line('fig-bar', x, y + v.d * k / 1000, X(3), y + v.d * k / 1000)];
  for (let s = v.s / 2000; s < 3; s += v.s / 1000) out.push(line('fig-line-shear', X(s).toFixed(1), (y + 6).toFixed(1), X(s).toFixed(1), (y + h - 6).toFixed(1)));
  out.push(seg('fig-line-moment', [X(0.04), y + v.d * k / 1000], [X(0.04 + v.d / 1000), y + 2])); const reach = 3 - r.phiVn / v.w; const cut = clamp(reach, 0, 3);
  out.push(area('fig-shear', [[X(0), base], [X(0), Y(r.Vu(0))], [X(3), base]]), cut > v.d / 1000 ? area('fig-moment', [[X(v.d / 1000), Y(r.phiVn)], [X(v.d / 1000), Y(r.Vud)], [X(cut), Y(r.phiVn)]]) : '', line('fig-guide', X(v.d / 1000), y + h, X(v.d / 1000), base), line('fig-dim', x, base, X(3), base), line('fig-line-ink', x, Y(r.phiVn).toFixed(1), X(3), Y(r.phiVn).toFixed(1)), line('fig-guide', x, Y(r.phiVc).toFixed(1), X(3), Y(r.phiVc).toFixed(1)),
    inkText(X(3), Y(r.phiVn) - 8, `design strength ${n3(r.phiVn)} kN`, 'end'), Y(r.phiVc) - Y(r.phiVn) > 30 ? dimText(X(3), Y(r.phiVc) - 6, `concrete alone ${n3(r.phiVc)} kN`, 'end') : '', dimText(X(v.d / 1000) + 8, y + h + 24, 'd'), dimText(X(3), base + 24, 'midspan', 'end'), dimText(x, base + 24, 'support'), handle('stirrup', X(1.5 * v.s / 1000), y + h / 2), handle('strength', X(1.2), Y(r.phiVn)));
  return svgFigure({ height: base + 38, label: `Half of a beam with stirrups at ${v.s} mm. The shear at d from the support is ${n3(r.Vud)} kN and the design strength ${n3(r.phiVn)} kN.`, body: out.join('') });
}

// ---------- Concrete dam ----------
const DM = { x: 250, y: 340, k: 14 };
export const damWater = (py) => (DM.y - py) / DM.k;
export const damBase = (px) => (px - DM.x) / DM.k;
export function figLiveDam(v, r) {
  const { x, y, k } = DM; const falls = r.x <= 0 || r.over < 1; const slides = !falls && r.slide < 1; const top = y - v.H * k; const w = y - v.h * k; const toe = x + v.B * k; const body = area(falls || slides ? 'fig-moment' : 'fig-wall', [[x, y], [x, top], [x + v.t * k, top], [toe, y]]); const kp = 0.09;
  const out = [rect('fig-soil', 20, y, 600, 88), v.h > 0 ? rect('fig-water', 20, w, x - 20, y - w) : '', line('fig-line-ink', 20, y, 620, y), falls ? `<g transform="rotate(7 ${toe} ${y})">${body}</g>` : slides ? `<g transform="translate(16 0)">${body}</g>` : body];
  if (v.h > 0) out.push(arrowTo('fig-arrow-v', x - 30 - Math.min(110, r.F / 18), y - (v.h * k) / 3, x - 4, y - (v.h * k) / 3), tag('fig-shear-text', x - 40, y - (v.h * k) / 3 - 12, `${n3(r.F)} kN`, 'end'));
  if (v.u > 0 && v.h > 0) for (let i = 0; i < 4; i++) { const q = i / 4; const len = 9.81 * v.h * (v.u / 100) * (1 - q) * 0.2; if (len > 5) out.push(arrowTo('fig-arrow-v', x + 8 + q * v.B * k, y - 4, x + 8 + q * v.B * k, y - 18 - len)); }
  if (!falls && r.bearing > 0.3) { const a = r.e >= 0 ? toe - r.bearing * k : x; const b = r.e >= 0 ? toe : x + r.bearing * k; const qa = r.bearing >= v.B ? r.qHeel : r.e >= 0 ? 0 : r.qHeel; const qb = r.bearing >= v.B ? r.qToe : r.e >= 0 ? r.qToe : 0; out.push(area('fig-shear', [[a, y + 2], [b, y + 2], [b, y + 2 + Math.min(80, qb * kp)], [a, y + 2 + Math.min(80, qa * kp)]])); }
  out.push(rect('fig-ink-fill', x + (v.B * k) / 3, y - 2, (v.B * k) / 3, 4), r.x > 0 && r.x < v.B && !falls ? arrowTo('fig-arrow-m', toe - r.x * k, y - 46, toe - r.x * k, y - 3) : '', dimText(clamp(toe + 14, 60, 560), y - 10, 'toe'), dimText(x - 10, y + 20, 'heel', 'end'), tag(falls || slides ? 'fig-moment-text' : 'fig-shear-text', 24, 28, falls ? 'it turns over' : slides ? 'it slides' : r.middle ? 'stands, all the base in contact' : 'stands, but the heel lifts', 'start'), handle('water', 60, w), handle('base', toe, y));
  return svgFigure({ height: y + 96, label: `Concrete dam ${v.H} m high on a base of ${v.B} m with ${v.h} m of water. Safety against turning over ${n3(Math.min(99, r.over))} and against sliding ${n3(Math.min(99, r.slide))}.`, body: out.join('') });
}

// ---------- Jet from a tank ----------
const JT = { x: 190, y: 310, k: 54, w: 130 };
export const jetHole = (py, v) => (JT.y - py) / JT.k - v.a;
export function figLiveJet(v, r) {
  const { x, y, k, w } = JT; const Y = (z) => y - z * k; const path = (z0, reach) => steps(40, (q) => [x + reach * q * k, Y(z0 * (1 - q * q))]); const foot = Y(v.a); const top = Y(v.a + v.H); const lands = x + r.X * k; const far = x + r.Xbest * k;
  const out = [rect('fig-water', x - w, top, w, foot - top), `<path class="fig-ink-line" d="M${x - w},${top - 14} V${foot} H${x} V${top - 14}"/>`, v.a > 0 ? rect('fig-wall', x - w + 12, foot, w - 24, y - foot) : '', line('fig-line-ink', 20, y, 620, y), poly('fig-guide-arc', path(r.best + v.a, r.Xbest)), r.twin !== null ? poly('fig-tendon', path(r.twin + v.a, r.X)).replace('fig-tendon"', 'fig-tendon" fill="none"') : '', poly('fig-curve', path(v.y + v.a, r.X)), dot('fig-dot-shear', lands, y, 5),
    tag('fig-shear-text', clamp(lands, 230, 560), y + 28, `lands at ${n3(r.X)} m`), Math.abs(far - lands) > 40 ? line('fig-guide', far, y, far, y - 24) : '', dimText(Math.max(far + 14, 330), y - 40, `farthest ${n3(r.Xbest)} m`), dimText(x - w / 2, top - 22, `water ${v.H} m`, 'middle'), handle('hole', x, Y(v.y + v.a))];
  return svgFigure({ height: y + 44, label: `Tank with ${v.H} m of water and a hole ${v.y} m above its bottom. The jet lands ${n3(r.X)} m away, and the farthest possible is ${n3(r.Xbest)} m.`, body: out.join('') });
}

// ---------- Lot with four corners ----------
const LT = { x: 110, y: 296, k: 6.4 };
export const lotX = (px) => (px - LT.x) / LT.k;
export const lotY = (py) => (LT.y - py) / LT.k;
export function figLiveLot(v, r) {
  const { x, y, k } = LT; const at = ([a, b]) => [x + a * k, y - b * k]; const P = r.P.map(at); const out = [];
  for (let i = -1; i <= 7; i++) out.push(line('fig-guide', x + i * 10 * k, y, x + i * 10 * k, y - 40 * k)); for (let i = 0; i <= 4; i++) out.push(line('fig-guide', x - 10 * k, y - i * 10 * k, x + 70 * k, y - i * 10 * k));
  out.push(area('fig-shear', P)); if (r.half) out.push(seg('fig-line-moment', P[0], at(r.half.at)), dot('fig-dot-moment', ...at(r.half.at), 5));
  r.sides.forEach((s, i) => { const a = P[i]; const b = P[(i + 1) % 4]; const nx = (b[1] - a[1]) / (s.L * k); const ny = -(b[0] - a[0]) / (s.L * k); const sx = -nx; const sy = -ny; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; out.push(dimText((m[0] + sx * 22).toFixed(1), (m[1] + sy * 16 + 6).toFixed(1), `${s.L.toFixed(1)} m`, Math.abs(sx) < 0.4 ? 'middle' : sx > 0 ? 'start' : 'end')); });
  out.push(tag('fig-shear-text', x - 10 * k, 22, `area ${n3(r.area)} m²`, 'start'), inkText(P[0][0] - 12, P[0][1] + 6, 'A', 'end'), inkText(P[1][0] + 16, P[1][1] + 24, 'B'), inkText((P[2][0] + 14).toFixed(1), (P[2][1] - 14).toFixed(1), 'C'), inkText((P[3][0] - 14).toFixed(1), (P[3][1] - 14).toFixed(1), 'D', 'end'), arrowTo('fig-arrow-v', 600, 84, 600, 40), tag('fig-shear-text', 600, 30, 'N'), handle('b', ...P[1]), handle('c', ...P[2]), handle('d', ...P[3]));
  return svgFigure({ height: y + 40, label: `Lot with corners A, B, C and D on a grid of 10 m. Its area is ${n3(r.area)} square meters.`, body: out.join('') });
}
