// Footing loaded off its center both ways, tendon bent twice, wedge, sewer partly full, water hammer and a matrix that turns vectors, for the Live Figures.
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

// ---------- Load near a corner ----------
const CO = { x: 290, y: 190, k: 66 };
export const loadPlace = (px, py) => ({ x: (px - CO.x) / CO.k, y: (CO.y - py) / CO.k });
export function figLiveCorner(v, r) {
  const { x, y, k } = CO; const W = v.B * k; const H = v.L * k; const nx = 24; const ny = 18; const out = [rect('fig-hole', x - W / 2, y - H / 2, W, H)];
  for (let i = 0; i < nx; i += 1) for (let j = 0; j < ny; j += 1) { const q = r.q(((i + 0.5) / nx - 0.5) * v.B, ((j + 0.5) / ny - 0.5) * v.L); if (q > 0) out.push(`<rect class="fig-moment" style="stroke:none;fill:var(--moment);opacity:${(0.05 + 0.75 * (q / r.max)).toFixed(2)}" x="${(x - W / 2 + (i * W) / nx).toFixed(1)}" y="${(y + H / 2 - ((j + 1) * H) / ny).toFixed(1)}" width="${(W / nx).toFixed(1)}" height="${(H / ny).toFixed(1)}" shape-rendering="crispEdges"/>`); }
  out.push(area('fig-guide fig-open', [[x - W / 6, y], [x, y - H / 6], [x + W / 6, y], [x, y + H / 6]]), `<rect class="fig-line-ink" fill="none" style="fill:none" x="${x - W / 2}" y="${y - H / 2}" width="${W}" height="${H}"/>`);
  for (const [a, b] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) { const q = r.q((a * v.B) / 2, (b * v.L) / 2); out.push(tag(q >= r.max - 1e-6 ? 'fig-moment-text' : '', x + a * (W / 2 + 10), y - b * (H / 2 - 12) + 5, q > 0 ? `${n3(q)} kPa` : 'lifted', a < 0 ? 'end' : 'start')); }
  out.push(dimText(x, y + H / 2 + 26, `${n3(v.B)} m`, 'middle'), handle('load', x + v.x * k, y - v.y * k));
  return svgFigure({ height: 380, label: `Footing ${v.B} by ${v.L} m seen from above with ${v.P} kN at ${n3(v.x)} m and ${n3(v.y)} m from its center. The largest pressure is ${n3(r.max)} kPa. ${r.lifts ? `Only ${n3(r.part)}% of the base presses on the soil.` : 'The whole base presses on the soil.'}`, body: out.join('') });
}

// ---------- Tendon bent twice ----------
const TE = { x: 50, w: 540, y: 120, k: 0.11, L: 12, h: 800 };
export const bendPlace = (px, py) => ({ a: ((px - TE.x) / TE.w) * TE.L, e: (py - TE.y) / TE.k });
export function figLiveTendon(v, r) {
  const { x, w, y, k, L, h } = TE; const X = (s) => x + (s / L) * w; const t = y - (h / 2) * k; const b = y + (h / 2) * k; const low = y + v.e * k; const y0 = 322; const km = 0.125; const M = (s) => (v.w * s * (L - s)) / 2 - ((v.P * v.e) / 1000) * Math.min(1, s / v.a, (L - s) / v.a);
  const out = [rect('fig-member', x, t, w, b - t), line('fig-guide', x, y, x + w, y), area('fig-member', [[x, b], [x - 12, b + 20], [x + 12, b + 20]]), area('fig-member', [[x + w, b], [x + w - 12, b + 20], [x + w + 12, b + 20]])];
  for (let i = 0; i <= 12; i += 1) out.push(line('fig-guide', X(i), 40, X(i), t - 2)); out.push(line('fig-ink', x, 40, x + w, 40), tag('', x + w / 2, 28, `${v.w} kN/m`));
  out.push(poly('fig-line-shear', [[x, y], [X(v.a), low], [X(L - v.a), low], [x + w, y]]));
  const up = clamp(r.U * 0.3, 8, 46); if (r.U > 1) for (const s of [v.a, L - v.a]) out.push(arrowTo('fig-arrow-v', X(s), b + 8 + up, X(s), b + 8)); out.push(tag('fig-shear-text', X(v.a), b + 26 + up, `${n3(r.U)} kN up`));
  const curve = steps(96, (q) => [X(q * L), y0 + M(q * L) * km]); out.push(line('fig-ink', x, y0, x + w, y0), area('fig-moment', [[x, y0], ...curve, [x + w, y0]]), tag('fig-moment-text', x + w / 2, y0 + r.M * km + (r.M < 0 ? -10 : 22), `${minus(n3(r.M))} kN·m`), dimText(x, y0 + 134, 'moment in the concrete, loads and tendon together'), handle('bend', X(v.a), low));
  return svgFigure({ height: y0 + 146, label: `Prestressed beam 12 m long with its tendon bent ${n3(v.a)} m from each support, ${n3(v.e)} mm below the centroid. Each bend pushes up ${n3(r.U)} kN. The net moment at midspan is ${n3(r.M)} kN·m.`, body: out.join('') });
}

// ---------- Wedge ----------
const WE = { x1: 120, x2: 440, g: 290, h: 18 };
export const wedgeAngle = (py) => (Math.atan((WE.g - WE.h - py) / (WE.x2 - WE.x1)) * 180) / Math.PI;
export function figLiveWedge(v, r) {
  const { x1, x2, g, h } = WE; const s = Math.tan((v.a * Math.PI) / 180); const Y = (q) => g - h - (q - x1) * s; const out = [ground(60, 600, g), area('fig-wall', [[x1, g], [x1, Y(x1)], [x2, Y(x2)], [x2, g]]), area('fig-member', [[210, Y(210)], [350, Y(350)], [350, 64], [210, 64]]), rect('fig-ink-fill', 196, 56, 12, 70), rect('fig-ink-fill', 352, 56, 12, 70)];
  out.push(line('fig-guide', x1, g - h, x2, g - h), arrowTo('fig-arrow-m', 280, 16, 280, 60), tag('fig-moment-text', 296, 32, `${v.W} kN`, 'start'));
  const p = clamp((r.P / v.W) * 70, 16, 120); out.push(arrowTo('fig-arrow-v', x2 + 24 + p, g - 12, x2 + 10, g - 12), tag('fig-shear-text', x2 + 30, g + 40, `drive in: ${n3(r.P)} kN`, 'start'));
  if (r.holds) { const q = clamp((r.Q / v.W) * 70, 10, 120); out.push(arrowTo('fig-arrow-m', x2 + 10, g - 44, x2 + 24 + q, g - 44)); } out.push(tag('fig-moment-text', x2 + 30, g + 64, r.holds ? `pull out: ${n3(r.Q)} kN` : 'slips out by itself', 'start'), dimText(x1 - 10, g - h + 5, `${n3(v.a)}°`, 'end'), dimText(x1, g + 40, `friction angle ${n3(r.f)}°`), dimText(x1, g + 64, `it holds up to ${n3(2 * r.f)}°`), handle('slope', x2, Y(x2)));
  return svgFigure({ height: g + 76, label: `Wedge of ${n3(v.a)} degrees under ${v.W} kN with friction ${v.u}. It takes ${n3(r.P)} kN to drive it in. ${r.holds ? `It takes ${n3(r.Q)} kN to pull it out.` : 'It slips out by itself.'}`, body: out.join('') });
}

// ---------- Sewer partly full ----------
const SE = { x: 150, y: 170, r: 116, gx: 350, gw: 240 };
export const waterDepth = (py, v) => ((SE.y + SE.r - py) / (2 * SE.r)) * v.D;
export function figLiveSewer(v, r, share) {
  const { x, y, r: R, gx, gw } = SE; const q = v.y / v.D; const lv = y + R - 2 * R * q; const w = Math.sqrt(Math.max(0, R * R - (lv - y) ** 2)); const G = (s) => gx + (s / 1.2) * gw; const top = y - R; const bot = y + R;
  const out = [dot('fig-hole', x, y, R), q >= 0.999 ? dot('fig-water', x, y, R) : `<path class="fig-water" d="M${(x - w).toFixed(1)},${lv.toFixed(1)} A${R},${R} 0 ${q > 0.5 ? 1 : 0} 0 ${(x + w).toFixed(1)},${lv.toFixed(1)} Z"/>`, `<circle class="fig-line-ink" style="fill:none" cx="${x}" cy="${y}" r="${R}"/>`, line('fig-line-shear', x - w, lv, x + w, lv)];
  out.push(line('fig-ink', gx, bot, gx + gw, bot), line('fig-ink', gx, top, gx, bot), line('fig-guide', G(1), top, G(1), bot), line('fig-guide', x + w, lv, gx + gw, lv), ...[0, 0.5, 1].map((s) => dimText(G(s), bot + 22, `${100 * s}%`, 'middle')));
  const curve = (key) => steps(50, (s) => { const z = Math.max(0.01, s); return [G(share(z)[key]), bot - 2 * R * z]; }); const now = share(q);
  out.push(poly('fig-line-shear', curve('Q')), poly('fig-line-moment', curve('V')), dot('fig-dot-shear', G(now.Q), lv, 6), dot('fig-dot-moment', G(now.V), lv, 6), tag('fig-shear-text', gx, bot + 50, `flow ${n3(100 * now.Q)}%`, 'start'), tag('fig-moment-text', gx + gw, bot + 50, `speed ${n3(100 * now.V)}%`, 'end'), dimText(gx, top - 12, 'share of the values of a full sewer'), dimText(x, bot + 50, `${n3(v.y)} m deep, ${n3(q)} D`, 'middle'), handle('water', x, lv));
  return svgFigure({ height: bot + 64, label: `Sewer ${v.D} m in diameter with water ${n3(v.y)} m deep. It carries ${n3(100 * now.Q)}% of the flow of a full sewer at ${n3(100 * now.V)}% of the speed.`, body: out.join('') });
}

// ---------- Water hammer ----------
const HA = { x1: 130, x2: 560, y: 120, g: 300, gx: 60, gw: 530, k: 46 };
export const waveTime = (px) => ((px - HA.gx) / HA.gw) * 4;
export function figLiveHammer(v, r) {
  const { x1, x2, y, g, gx, gw, k } = HA; const f = x2 - r.front * (x2 - x1); const kind = (s) => (s.p > 0 ? 'fig-moment' : s.p < 0 ? 'fig-shear' : 'fig-water'); const G = (s) => gx + (s / 4) * gw;
  const out = [rect('fig-water', 40, 50, 90, 90), line('fig-line-ink', 40, 34, 40, 140), line('fig-line-ink', 40, 140, 130, 140), line('fig-line-ink', 130, 34, 130, y - 16), rect(kind(r.tank), x1, y - 16, Math.max(0, f - x1), 32), rect(kind(r.valve), f, y - 16, Math.max(0, x2 - f), 32), line('fig-line-ink', x1, y - 16, x2, y - 16), line('fig-line-ink', x1, y + 16, x2, y + 16), rect('fig-ink-fill', x2, y - 26, 12, 52), line('fig-ink', f, y - 34, f, y + 34)];
  const way = (s, a, b) => { if (b - a < 60 || !s.v) return b - a > 150 ? dimText((a + b) / 2, y + 40, s.p > 0 ? 'still, high pressure' : 'still, low pressure', 'middle') : ''; const c = (a + b) / 2; return arrowTo('fig-arrow-v', c - 24 * s.v, y, c + 24 * s.v, y); };
  out.push(way(r.tank, x1, f), way(r.valve, f, x2), inkText(x2 + 6, y - 36, 'valve', 'middle'), dimText(85, 160, 'tank', 'middle'), tag('', clamp(f, 210, 420), y - 42, r.up ? 'front goes to the tank' : 'front goes to the valve'));
  const lev = [1, 1, -1, -1]; out.push(line('fig-ink', gx, g, gx + gw, g), line('fig-guide', gx, g - k, gx + gw, g - k), line('fig-guide', gx, g + k, gx + gw, g + k), poly('fig-line-moment', [[gx, g], ...lev.flatMap((p, i) => [[G(i), g - p * k], [G(i + 1), g - p * k]])]), dimText(gx, g - k - 20, `pressure at the valve: up and down by ${n3(r.p)} kPa`), dimText(gx + gw, g + k + 24, `whole cycle: ${n3(4 * r.T)} s`, 'end'), line('fig-guide', G(v.s), g - k - 4, G(v.s), g + k + 4), handle('time', G(v.s), g - (r.atValve / r.p) * k));
  return svgFigure({ height: g + k + 38, label: `Pipe from a tank to a valve that shut ${n3(r.t)} s ago. The front of the wave is ${n3(100 * r.front)}% of the length from the valve. The pressure at the valve has changed by ${n3(r.atValve)} kPa.`, body: out.join('') });
}

// ---------- Matrix that turns vectors ----------
const EI = { x: 320, y: 200, k: 40 };
export const vectorAngle = (px, py) => Math.round((Math.atan2(EI.y - py, px - EI.x) * 180) / Math.PI);
export function figLiveEigen(v, r) {
  const { x, y, k: s } = EI; const P = (a, b, m = 1) => [x + a * m * s, y - b * m * s]; const q = (v.q * Math.PI) / 180; const e = (r.qb * Math.PI) / 180; const out = [line('fig-guide', 20, y, 620, y), line('fig-guide', x, 14, x, 386)];
  const oval = steps(72, (t) => { const c = Math.cos(2 * Math.PI * t); const z = Math.sin(2 * Math.PI * t); return P(v.a * c + v.b * z, v.b * c + v.d * z); }); out.push(`<circle class="fig-guide fig-open" cx="${x}" cy="${y}" r="${s}"/>`, poly('fig-guide fig-open', oval));
  for (const t of [e, e + Math.PI / 2]) out.push(line('fig-line-ink', x - 184 * Math.cos(t), y + 184 * Math.sin(t), x + 184 * Math.cos(t), y - 184 * Math.sin(t)));
  const a = [x + s * Math.cos(q), y - s * Math.sin(q)]; const b = P(r.x, r.y); const near = Math.abs(Math.sin((r.turn * Math.PI) / 180)) < 0.03 || r.size < 0.01;
  if (r.size > 0.05) out.push(arrowTo('fig-arrow-m', x, y, b[0], b[1])); out.push(arrowTo('fig-arrow-v', x, y, a[0], a[1]), tag('fig-shear-text', 30, 30, 'before: the vector you drag', 'start'), tag('fig-moment-text', 30, 54, `after: ${n3(r.size)} times as long`, 'start'), tag(near ? 'fig-moment-text' : '', 610, 30, near ? `no turn: eigenvalue ${minus(n3(r.along))}` : `turned by ${n3(Math.abs(r.turn))}°`, 'end'), dimText(610, 380, 'solid lines: directions that do not turn', 'end'), handle('vector', a[0], a[1]));
  return svgFigure({ height: 392, label: `The matrix with rows ${v.a}, ${v.b} and ${v.b}, ${v.d} takes a vector at ${v.q} degrees, makes it ${n3(r.size)} times as long and turns it by ${n3(r.turn)} degrees. Its eigenvalues are ${n3(r.big)} and ${n3(r.small)}.`, body: out.join('') });
}
