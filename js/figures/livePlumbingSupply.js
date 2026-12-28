// Water supply for the plumbing Live Figures: tanks and pump, suction, throat in a pipe, deep well, artesian water, air chamber, pressure tank, roof tank.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, inkText, line, rect, ground, verticalDimension } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';
import { f1, poly, area, dot, steps, clamp, flow, pipe, pump, tap } from './plumbingParts.js';
import { groundAt } from '../models/artesianLevel.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const n0 = (v) => Math.round(v).toLocaleString('en-US');
export const clock = (t) => { const m = Math.round(t * 60); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };

// ---------- Ground tank, pump, roof tank ----------
const DT = { gx: 350, gw: 250, gy: 320, gh: 210 };
export const dayTime = (px) => ((px - DT.gx) / DT.gw) * 24;
export function figLiveDaytanks(v, r) {
  const { gx, gw, gy, gh } = DT; const X = (t) => gx + (gw * t) / 24; const Y = (s) => gy - gh * s; const out = [];
  const dry = r.roof < 1; const low = r.ground < 1; const roof = 52 * (r.roof / 2000); const under = 56 * (r.ground / 5000);
  out.push(rect('fig-member', 150, 130, 150, 170), ...[187, 243].map((y) => line('fig-thin', 150, y, 300, y)), ground(10, 320, 300), rect('fig-hole', 30, 312, 120, 62), rect('fig-water', 31, 373 - under, 118, under), rect('fig-member', 170, 60, 110, 58), rect('fig-water', 171, 117 - roof, 108, roof), line('fig-ink', 180, 118, 180, 130), line('fig-ink', 270, 118, 270, 130));
  out.push(pipe([[8, 290], [56, 290], [56, 316]], { w: 6, speed: v.c > 0 && r.ground < 4999 ? 12 + 2 * v.c : 0 }), pipe([[120, 364], [120, 46], [190, 46], [190, 64]], { w: 8, speed: r.on ? 30 + v.q : 0 }), pump(120, 272, r.on));
  out.push(pipe([[262, 118], [262, 270]], { w: 6, wet: !dry, speed: dry ? 0 : 40 }), ...[155, 212, 268].map((y) => line('fig-line-ink', 232, y, 262, y) + line('fig-line-ink', 232, y, 232, y + 7) + (dry ? '' : flow([[232, y + 8], [232, y + 24]], 50))));
  // The day: pump running, both levels.
  let from = null; r.series.forEach((s, i) => { if (s.on && from === null) from = i; if (from !== null && (!s.on || i === 1440)) { out.push(rect('fig-shear', f1(X(from / 60)), gy + 6, f1(Math.max(1, X(i / 60) - X(from / 60))), 12)); from = null; } });
  const every = r.series.filter((_, i) => i % 6 === 0);
  out.push(line('fig-dim', gx, gy, gx + gw, gy), line('fig-dim', gx, Y(1), gx + gw, Y(1)), poly('fig-line-shear', every.map((s, i) => [X(i / 10), Y(s.roof / 2000)])), poly('fig-guide', every.map((s, i) => [X(i / 10), Y(s.ground / 5000)])));
  out.push(dimText(gx, Y(1) - 26, 'full'), line('fig-ink', f1(X(v.t)), Y(1), f1(X(v.t)), gy + 18), dimText(gx, gy + 42, '0:00'), dimText(gx + gw, gy + 42, '24:00', 'end'), dimText(gx + gw / 2, gy + 66, 'blue: roof tank, bars: pump on', 'middle'), inkText(225, 36, `${n0(r.roof)} L`, 'middle'), inkText(166, 362, `${n0(r.ground)} L`), tag(low && v.c < 1 ? 'fig-moment-text' : 'fig-shear-text', 612, 28, clock(v.t), 'end'), handle('time', f1(X(v.t)), Y(1)));
  return svgFigure({ height: 400, label: `At ${clock(v.t)} the roof tank holds ${n0(r.roof)} L and the ground tank ${n0(r.ground)} L. The pump is ${r.on ? 'running' : 'off'}.`, body: out.join('') });
}

// ---------- Suction lift ----------
const SL = { y: 262, k: 24 };
export const pumpHeight = (py) => (SL.y - py) / SL.k;
export function figLiveSuctionlift(v, r) {
  const { y, k } = SL; const p = y - v.z * k; const bad = r.NPSHa < r.NPSHr; const none = r.NPSHa <= 0; const sp = none ? 0 : 25 + 30 * r.V; const w = 6 + v.D / 10; const out = [];
  out.push(rect('fig-hole', 40, 232, 190, 140), rect('fig-water', 41, y, 188, 109), line('fig-ink', 41, y, 229, y), ground(232, 440, 372), pipe([[130, 350], [130, p], [300, p]], { w, wet: !none, speed: sp }), pipe([[326, p], [430, p]], { w: 10, wet: !none, speed: sp }), line('fig-line-ink', 116, 354, 144, 354), pump(312, p, !none, 22));
  if (bad) out.push(...[[270, -4], [284, 5], [298, -9], [306, 7], [318, -5], [325, 9]].map(([x, d]) => dot('fig-moment', x, p + d, 4)));
  if (Math.abs(v.z) > 0.8) out.push(verticalDimension({ x: 386, ys: v.z > 0 ? [p, y] : [y, p], labels: [`${Math.abs(v.z).toFixed(1)} m`] })); out.push(line('fig-guide', 229, y, 400, y));
  const g = 330; const bar = (cls, x, m, name) => { const h = clamp(m, 0, 12.5) * 21; return rect(cls, x, f1(g - h), 50, f1(h)) + inkText(x + 25, f1(g - h - 10), n3(m).replace('-', '−'), 'middle') + dimText(x + 25, g + 24, name, 'middle'); };
  out.push(line('fig-dim', 480, g, 625, g), bar(bad ? 'fig-moment' : 'fig-shear', 492, r.NPSHa, 'there'), bar('fig-wall', 565, r.NPSHr, 'needed'), dimText(552, g + 50, 'NPSH, m', 'middle'), dimText(24, 28, `${v.Q.toFixed(1)} L/s, pipe ${v.D} mm`), handle('pump', 312, f1(p)));
  return svgFigure({ height: 392, label: `Pump ${Math.abs(v.z)} m ${v.z < 0 ? 'below' : 'above'} the water of a tank. The suction head there is ${n3(r.NPSHa)} m and the pump needs ${n3(r.NPSHr)} m.`, body: out.join('') });
}

// ---------- Throat in a pipe (Bernoulli) ----------
const TH = { y: 330, k: 36, d: 0.4 };
export const throatWide = (py) => (py - TH.y) / TH.d;
export const throatHead = (py) => ((TH.y - py) / TH.k) * 9.81;
export function figLiveThroat(v, r) {
  const { y, k, d } = TH; const a = 100 * d; const b = v.D2 * d; const out = []; const wall = (s) => [[20, y + s * a], [190, y + s * a], [260, y + s * b], [380, y + s * b], [450, y + s * a], [620, y + s * a]];
  out.push(area('fig-water', [...wall(-1), ...wall(1).reverse()]), poly('fig-line-ink', wall(-1)), poly('fig-line-ink', wall(1)));
  const [s1, s2] = [18 + 26 * r.V1, 18 + 26 * r.V2]; for (const m of [-0.6, 0, 0.6]) out.push(flow([[24, y + m * a], [190, y + m * a], [225, y + (m * (a + b)) / 2]], s1), flow([[225, y + (m * (a + b)) / 2], [260, y + m * b], [380, y + m * b], [415, y + (m * (a + b)) / 2]], s2), flow([[415, y + (m * (a + b)) / 2], [450, y + m * a], [616, y + m * a]], s1));
  const Y = (h) => y - h * k; const tube = (x, h, half) => { const top = y - half; const w = Math.min(top, Y(h)); return rect('fig-water', x - 8, f1(w), 16, f1(top - w)) + line('fig-ink', x - 9, 62, x - 9, f1(top)) + line('fig-ink', x + 9, 62, x + 9, f1(top)) + (h > half / k ? line('fig-line-shear', x - 9, f1(w), x + 9, f1(w)) : ''); };
  out.push(tube(110, r.h1, a), tube(320, r.h2, b), tube(530, r.h1, a), line('fig-line-moment', 20, f1(Y(r.E)), 620, f1(Y(r.E))), poly('fig-guide', [[20, Y(r.h1)], [190, Y(r.h1)], [260, Y(r.h2)], [380, Y(r.h2)], [450, Y(r.h1)], [620, Y(r.h1)]]));
  out.push(tag('fig-moment-text', 616, f1(Y(r.E) - 10), 'energy line', 'end'), dimText(24, 28, `${v.Q.toFixed(1)} L/s`), dimText(616, 28, 'tubes show the pressure', 'end'), inkText(60, y + a + 28, `${n3(r.V1)} m/s`, 'middle'), tag('fig-shear-text', 320, y + a + 28, `${n3(r.V2)} m/s`), inkText(570, y + a + 28, `${n3(r.V1)} m/s`, 'middle'), handle('throat', 350, f1(y + b)), handle('head', 110, f1(Y(r.h1))));
  return svgFigure({ height: 412, label: `Pipe of 100 mm with a throat of ${v.D2} mm. The water runs at ${n3(r.V1)} m/s in the pipe and ${n3(r.V2)} m/s in the throat, where the pressure is ${n3(r.p2)} kPa.`, body: out.join('') });
}

// ---------- Deep well ----------
const WL = { x: 300, y: 84, k: 2.5 };
export const wellDepth = (py) => (py - WL.y) / WL.k;
export function figLiveSubmersible(v, r) {
  const { x, y, k } = WL; const Y = (m) => y + m * k; const ok = r.over > 0; const lev = Math.min(r.level, v.d + 4); const sp = ok ? 30 + 9 * v.Q : 0; const out = [];
  out.push(rect('fig-soil', 20, y, 600, 110 * k), rect('fig-soil-grain', 20, Y(110), 600, 20 * k), ground(20, 620, y), rect('fig-hole', x - 15, y, 30, 130 * k), rect('fig-water', x - 14, f1(Y(lev)), 28, f1(Y(130) - Y(lev))));
  const cone = steps(60, (t) => 300 * t * t).map((m) => [m, Math.min(v.sw + r.at(m), 109)]); out.push(line('fig-guide', 20, f1(Y(v.sw)), 620, f1(Y(v.sw))));
  for (const s of [-1, 1]) out.push(poly('fig-line-shear', cone.map(([m, h]) => [x + s * (16 + (m / 300) * 264), Y(h)])), ok ? flow([[x + s * 290, Y(120)], [x + s * 18, Y(120)]], 12 + 3 * v.Q) : '');
  out.push(pipe([[x, Y(v.d) - 10], [x, 58], [440, 58], [440, 40]], { w: 7, wet: ok, speed: sp }), rect(ok ? 'fig-shear' : 'fig-moment', x - 9, f1(Y(v.d) - 12), 18, 30, 4), rect('fig-member', 420, 8, 60, 34), rect('fig-water', 421, 20, 58, 21));
  out.push(dimText(614, Y(110) - 10, 'aquifer below', 'end'), dimText(500, 30, '15 m up'), inkText(f1(x + 26), f1(Y(v.d) + 10), `pump at ${v.d} m`), tag('fig-shear-text', 40, f1(Y(v.sw) + (v.sw < 14 ? 30 : -12)), `at rest ${v.sw} m`, 'start'), handle('rest', 200, f1(Y(v.sw))), handle('pump', x, f1(Y(v.d))));
  return svgFigure({ height: Y(130) + 6, label: `Deep well that gives ${v.Q} L/s. The water falls from ${v.sw} m to ${n3(r.level)} m below the ground, and the pump hangs at ${v.d} m.`, body: out.join('') });
}

// ---------- Artesian water ----------
const AR = { x: 56, kx: 56, y: 320, ky: 2.35 };
export const artesianPlace = (px) => (px - AR.x) / AR.kx;
export const artesianHead = (py) => (AR.y - py) / AR.ky;
export function figLiveArtesian(v, r) {
  const X = (q) => AR.x + AR.kx * q; const Y = (e) => AR.y - AR.ky * e; const deep = (q) => groundAt(q) - 38 * (1 - Math.exp(-q)); const all = steps(70, (t) => 10 * t); const out = [];
  const top = all.map((q) => [X(q), Y(groundAt(q))]); const bed = all.map((q) => [X(q), Y(deep(q))]); const low = all.map((q) => [X(q), Y(deep(q) - 14)]);
  out.push(area('fig-soil', [...top, [X(10), 386], [X(0), 386]]), area('fig-water', [...all.map((q) => [X(q), Y(Math.max(deep(q), groundAt(q) - v.w))]), ...[...bed].reverse()]), area('fig-soil-grain', [...bed, ...[...low].reverse()]), area('fig-water', [...bed, ...[...low].reverse()]), poly('fig-line-ink', top), poly('fig-ink fig-open', bed), poly('fig-ink fig-open', low), flow(all.map((q) => [X(q), Y(deep(q) - 7)]), 10 + 4 * v.i));
  out.push(line('fig-line-moment', X(0), f1(Y(v.H)), X(10), f1(Y(v.H - 10 * v.i))));
  const x = X(v.x); const yb = Y(deep(v.x) - 12); const up = r.over > 0; const yt = up ? Y(r.g) : Y(Math.max(r.u, deep(v.x) - 12));
  out.push(rect('fig-hole', f1(x - 7), f1(Y(r.g) - 14), 14, f1(yb - Y(r.g) + 14)), rect('fig-pipe-fill', f1(x - 6), f1(up ? Y(r.g) - 13 : yt), 12, f1(yb - (up ? Y(r.g) - 13 : yt))));
  if (up) { const h = clamp(r.over * AR.ky, 12, 90); const y0 = Y(r.g) - 16; out.push(flow([[x, yb], [x, y0]], 60), ...[-1, 1].map((s) => flow(steps(10, (t) => [x + s * 26 * t, y0 - h * 4 * t * (1 - t) * 0.6 - (1 - t) * 4]), 70))); }
  const q2 = v.x + 0.62; const [g2, xs] = [groundAt(q2), X(q2)]; const base = Math.max(g2 - v.w - 9, deep(q2) + 2); out.push(rect('fig-hole', f1(xs - 6), f1(Y(g2) - 8), 12, f1(Y(base) - Y(g2) + 8)), rect('fig-pipe-fill', f1(xs - 5), f1(Y(Math.max(base, g2 - v.w))), 10, f1(Math.max(0, Y(base) - Y(Math.max(base, g2 - v.w))))));
  out.push(tag('fig-moment-text', X(2.4), f1(Y(v.H - 2.4 * v.i) - 14), 'level of the pressure', 'start'), dimText(616, 28, up ? 'the deep well flows by itself' : 'the deep well needs a pump', 'end'), handle('well', f1(x), f1(Y(r.g))), handle('rain', X(0), f1(Y(v.H))));
  return svgFigure({ height: 390, label: `Aquifer fed in the hills at ${v.H} m above the sea. In a deep well ${v.x} km away the water stands ${n3(Math.abs(r.over))} m ${up ? 'above' : 'below'} the ground.`, body: out.join('') });
}

// ---------- Air chamber against water hammer ----------
const AC = { x: 60, w: 540, y: 366, h: 150 };
export const chamberTime = (px) => ((px - AC.x) / AC.w) * 2;
export function figLiveArrester(v, r) {
  const { x, w, y, h } = AC; const out = []; const lo = Math.max(-101.3, 300 - r.bang); const top = 300 + r.bang; const X = (t) => x + (w * t) / 2; const Y = (p) => y - (h * (p + 101.3)) / (top + 101.3); const air = clamp(52 * (r.air / v.C), 4, 88); const sp = 30 * r.v;
  out.push(rect('fig-hole', 440, 22, 48, 92), rect('fig-water', 441, f1(24 + air), 46, f1(92 - air)), pipe([[20, 126], [548, 126]], { w: 20, speed: Math.abs(sp) > 1 ? sp : 0 }), rect('fig-ink-fill', 546, 106, 10, 40), line('fig-line-ink', 556, 126, 590, 126), line('fig-line-ink', 590, 126, 590, 146));
  if (air > 34) out.push(dimText(464, f1(24 + air / 2 + 5), 'air', 'middle')); out.push(inkText(500, 54, `${n3(r.air)} L`), dimText(24, 28, `${v.L} m of pipe, ${v.V.toFixed(1)} m/s before`), dimText(556, 94, 'faucet', 'middle'), Math.abs(r.v) > 0.03 ? tag('fig-shear-text', 220, 96, `${n3(Math.abs(r.v))} m/s ${r.v > 0 ? 'toward the faucet' : 'back'}`) : '');
  out.push(rect('fig-moment', x, f1(Y(top)), w, f1(Y(lo) - Y(top))), line('fig-dim', x, y, x + w, y), line('fig-guide', x, f1(Y(300)), x + w, f1(Y(300))), poly('fig-line-shear', r.series.filter((_, i) => i % 5 === 0).map(([t, p]) => [X(t), Y(p)])), line('fig-guide', f1(X(v.t)), Y(top), f1(X(v.t)), y), tag('fig-shear-text', x + w - 8, f1(Y(Math.min(r.peak, top - 0.25 * (top + 101))) - 12), `with air up to ${n0(r.peak)} kPa`, 'end'), tag('fig-moment-text', x, f1(Y(top) - 12), `without air it swings by ±${n0(r.bang)} kPa`, 'start'), dot('fig-ink-fill', X(v.t), Y(r.p), 5), dimText(x, y + 34, '0'), dimText(x + w, y + 34, '2 s', 'end'), handle('time', f1(X(v.t)), y));
  return svgFigure({ height: 412, label: `The faucet shut ${v.t} s ago. The pressure at it is ${n0(r.p)} kPa, and the air chamber holds ${n3(r.air)} L of air. Without the chamber the pressure would jump by ${n0(r.bang)} kPa.`, body: out.join('') });
}

// ---------- Pressure tank ----------
const PT = { x: 60, w: 540, y: 420, h: 74 };
export const pressureTime = (px) => ((px - PT.x) / PT.w) * 30;
export function figLivePressuretank(v, r) {
  const { x, w, y, h } = PT; const X = (t) => x + (w * t) / 30; const Y = (p) => y - 8 - ((h - 8) * (p - v.p1)) / 140; const level = 280 - 220 * (r.water / v.VT); const out = [];
  out.push(rect('fig-hole', 240, 40, 130, 242, 40), `<path class="fig-pipe-fill" d="M242,${f1(Math.min(level, 242))} H368 V242 A38,38 0 0 1 330,280 H280 A38,38 0 0 1 242,242 Z"/>`);
  for (let i = 0; i < 26; i++) { const a = 260 + ((i * 37) % 92); const b = 58 + ((i * 53) % 97) / 97 * Math.max(0, level - 70); if (b < level - 6) out.push(dot('fig-ink-fill', a, b, 1.8)); }
  out.push(pipe([[20, 304], [305, 304], [305, 284]], { w: 9, speed: r.on ? 70 : 0 }), pipe([[305, 304], [560, 304], [560, 240]], { w: 9, speed: 15 + 2.2 * v.U }), pipe([[305, 304], [305, 284]], { w: 9, speed: r.on ? 50 : -(15 + 2 * v.U) }), pump(120, 304, r.on), line('fig-line-ink', 560, 240, 590, 240), line('fig-line-ink', 590, 240, 590, 250), flow([[590, 252], [590, 292]], 60));
  const a = ((-210 + (240 * (r.p - 100)) / 400) * Math.PI) / 180; out.push(line('fig-ink', 370, 110, 420, 110), dot('fig-member', 458, 110, 42), line('fig-line-moment', 458, 110, f1(458 + 32 * Math.cos(a)), f1(110 + 32 * Math.sin(a))), dot('fig-ink-fill', 458, 110, 4), inkText(512, 116, `${n0(r.p)} kPa`), dimText(305, 28, 'air', 'middle'), dimText(120, 270, r.on ? 'pump on' : 'pump off', 'middle'), dimText(24, 28, `tank ${v.VT} L`), inkText(224, 200, `${n3(r.water)} L`, 'end'));
  const saw = []; for (let c = 0; c * r.cycle < 30; c++) for (const [t, p] of [[0, r.p2], [r.tDown, v.p1], [r.cycle, r.p2]]) saw.push([c * r.cycle + t, p]);
  const cut = []; for (const [i, [t, p]] of saw.entries()) { if (t <= 30) cut.push([X(t), Y(p)]); else { const [t0, p0] = saw[i - 1]; if (t0 < 30) cut.push([X(30), Y(p0 + ((p - p0) * (30 - t0)) / (t - t0))]); break; } }
  out.push(line('fig-dim', x, y, x + w, y), poly('fig-line-shear', cut), dimText(x, y + 34, '0'), dimText(x + w, y + 34, '30 min', 'end'), dimText(x + w / 2, y + 34, 'pressure', 'middle'), line('fig-guide', f1(X(v.t)), y - h, f1(X(v.t)), y), handle('time', f1(X(v.t)), y));
  return svgFigure({ height: 462, label: `Pressure tank of ${v.VT} L with ${n3(r.water)} L of water at ${n0(r.p)} kPa. The pump is ${r.on ? 'running' : 'off'}.`, body: out.join('') });
}

// ---------- Roof tank and the floors below ----------
const RP = { y: 404, k: 5.1, x: 250 };
export const roofHeight = (py, v) => (RP.y - py) / RP.k - 3 * (v.n - 1) - 1;
export function figLiveRoofpressure(v, r) {
  const { y, k, x } = RP; const Y = (m) => y - m * k; const tapAt = (i) => 3 * i + 1; const surf = tapAt(v.n - 1) + v.h; const roof = 3 * v.n; const flat = Math.max(roof, surf - 2); const px = 0.4; const out = [];
  out.push(rect('fig-member', 90, f1(Y(roof)), 150, f1(roof * k)), ground(30, 620, y)); for (let i = 1; i < v.n; i++) out.push(line('fig-thin', 90, f1(Y(3 * i)), 240, f1(Y(3 * i))));
  if (surf - 2 > roof) out.push(line('fig-ink', 122, f1(Y(flat)), 114, f1(Y(roof))), line('fig-ink', 208, f1(Y(flat)), 216, f1(Y(roof))));
  out.push(pipe([[196, Y(Math.min(flat, surf - 0.5))], [196, Y(1)]], { w: 5, speed: 20 + 24 * r.V }), rect('fig-member', 110, f1(Y(surf + 0.8)), 110, f1(2.8 * k)), rect('fig-water', 111, f1(Y(surf)), 108, f1(2 * k)));
  for (let i = 0; i < v.n; i++) { const p = 9.81 * (surf - tapAt(i)); const cls = p > 550 ? 'fig-moment' : p < 55 ? 'fig-moment' : 'fig-shear'; out.push(rect(cls, x, f1(Y(tapAt(i)) - 5), f1(p * px), 10)); }
  out.push(line('fig-guide', x + 550 * px, 60, x + 550 * px, y), dimText(x + 550 * px, 50, '550', 'middle'), rect('fig-ink-fill', x, f1(Y(tapAt(v.n - 1)) - 5), f1(Math.max(1, r.top * px)), 10));
  out.push(inkText(f1(Math.min(x + r.top0 * px + 12, 470)), f1(Y(tapAt(v.n - 1)) + (v.n < 4 ? -8 : 6)), `${n0(r.top)} kPa`), inkText(f1(Math.min(x + r.low0 * px + 12, 540)), y - 1 + (v.n < 4 ? 28 : 0), `${n0(r.low0)} kPa`), dimText(616, 28, 'solid bar: top tap, water running', 'end'), handle('tank', 165, f1(Y(surf))));
  return svgFigure({ height: 440, label: `Building of ${v.n} floors with a roof tank whose water stands ${v.h} m above the top tap. The lowest tap has ${n0(r.low0)} kPa, the top tap ${n0(r.top)} kPa while water runs.`, body: out.join('') });
}
