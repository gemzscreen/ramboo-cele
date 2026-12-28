// More plumbing Live Figures: lift pit, drain field, hose in a pail, grease trap, water heater, gutter, flat roof, well near a septic tank, faucets used at once.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, inkText, line, rect, ground, verticalDimension } from './parts.js';
import { handle, tag } from './liveStructures.js';
import { f1, poly, area, dot, steps, clamp, flow, pipe, pump } from './plumbingParts.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const n0 = (v) => Math.round(v).toLocaleString('en-US');
const only = (kind, s) => s.replace('fig-flow', `fig-flow is-${kind}`);

// ---------- Sewage lift pit ----------
const LP = { x: 60, w: 540, y: 420, h: 60, bot: 312, k: 100 };
export const pitTime = (px) => ((px - LP.x) / LP.w) * 30;
export function figLiveLiftpit(v, r) {
  const { x, w, y, h, bot, k } = LP; const top = 0.3 + v.V / 1200; const Y = (m) => bot - m * k; const lv = Y(r.level); const late = r.te === null; const out = [];
  out.push(rect('fig-soil', 0, 84, 640, 250), ground(0, 640, 84), rect('fig-wall', 200, 76, 156, 246), rect('fig-hole', 212, 76, 132, bot - 76), rect('fig-waste', 212, f1(lv), 132, f1(bot - lv)), line('fig-line-ink', 212, f1(lv), 344, f1(lv)));
  out.push(pipe([[0, 100], [222, 112]], { w: 12, speed: 20 + 12 * v.qi, waste: true }), flow([[228, 114], [234, 124], [234, lv]], 60, true), pipe([[300, bot - 16], [300, 58], [600, 58]], { w: 9, waste: true, speed: r.on ? 30 + 12 * v.qp : 0 }), pump(300, bot - 18, r.on, 14), rect('fig-ink-fill', 424, 50, 5, 16), `<polygon class="fig-ink-fill" points="410,50 410,66 424,58"/>`, dimText(420, 40, 'check valve', 'middle'));
  for (const [m, name] of [[top, 'on'], [0.3, 'off']]) out.push(line('fig-guide', 344, f1(Y(m)), 380, f1(Y(m))), dimText(386, f1(Y(m) + 6), `pump ${name}`)); out.push(dot('fig-load-ball', 326, Math.max(lv, Y(top)) - 1, 8), dimText(24, 28, `${v.qi.toFixed(1)} L/s in`), tag(r.on ? 'fig-shear-text' : '', 616, 28, r.on ? 'pump runs' : 'pump rests', 'end'), inkText(188, 220, `${n3(r.level)} m`, 'end'));
  const X = (t) => x + (w * t) / 30; const G = (vol) => y - (h * vol) / (v.V + (late ? 600 : 0)); const saw = [[X(0), y]];
  if (late) { const full = Math.min(30, r.tf); const spillAt = r.tf + 10 / (v.qi - v.qp || 1e-9); saw.push([X(full), G(v.qi * 60 * full)]); if (r.tf < 30) saw.push([X(Math.min(30, spillAt)), G(v.V + (v.qi - v.qp) * 60 * (Math.min(30, spillAt) - r.tf))]); if (spillAt < 30) saw.push([X(30), G(v.V + 600)]); } else for (let c = 0; c * (r.tf + r.te) < 30; c++) { const t0 = c * (r.tf + r.te); const put = (t, vol, a, va) => { if (a >= 30) return; const e = Math.min(30, t); saw.push([X(e), G(va + ((vol - va) * (e - a)) / (t - a))]); }; put(t0 + r.tf, v.V, t0, 0); put(t0 + r.tf + r.te, 0, t0 + r.tf, v.V); }
  out.push(line('fig-dim', x, y, x + w, y), poly('fig-line-shear', saw), dimText(x, y + 34, 'level in the pit'), dimText(x + w, y + 34, '30 min', 'end'), line('fig-guide', f1(X(v.t)), y - h, f1(X(v.t)), y), handle('time', f1(X(v.t)), y));
  return svgFigure({ height: 462, label: `Sewage pit with ${n3(r.level)} m of waste water. ${v.qi} L/s come in and the pump, which gives ${v.qp} L/s, is ${r.on ? 'running' : 'off'}.`, body: out.join('') });
}

// ---------- Drain field ----------
const DF = { x: 70, w: 500, bot: 208, k: 52, m: 96 };
export const fieldWater = (py) => (py - DF.bot) / DF.k;
export const fieldLength = (px) => ((px - DF.x) / DF.w) * 100;
export function figLiveDrainfield(v, r) {
  const { bot, k, m } = DF; const out = []; const cx = 240; const half = 72; const top = bot - 132; const stand = Math.min(1, r.h / 0.55) * 132; const gw = bot + v.g * k; const over = r.h > 0.45;
  out.push(rect('fig-soil', 0, 44, 640, 336), rect('fig-water', 0, f1(gw), 640, f1(380 - gw)), line('fig-line-shear', 0, f1(gw), 640, f1(gw)), ground(0, 640, 44), rect('fig-member', cx - half, top, 2 * half, 132));
  for (let a = 0; a < 6; a++) for (let b = 0; b < 5; b++) out.push(`<circle class="fig-stone" cx="${cx - 58 + a * 23 + (b % 2) * 6}" cy="${top + 18 + b * 25}" r="9"/>`);
  if (r.h > 0) out.push(rect(over ? 'fig-moment' : 'fig-water', cx - half, f1(bot - stand), 2 * half, f1(stand))); out.push(dot('fig-hole', cx, top + 30, 15), flow([[cx - 6, top + 46], [cx - 20, top + 70], [cx - 20, bot - 4]], 30), flow([[cx + 6, top + 46], [cx + 20, top + 70], [cx + 20, bot - 4]], 30));
  if (gw > bot + 12) for (const d of [-48, -16, 16, 48]) out.push(flow([[cx + d, bot + 6], [cx + d * 1.25, gw]], 14 + 0.2 * v.s)); if (r.h > 0) for (const e of [-1, 1]) out.push(flow([[cx + e * (half + 3), bot - stand / 2], [cx + e * (half + 40), bot - stand / 2 + 22], [cx + e * (half + 46), Math.max(gw, bot)]], 14 + 0.2 * v.s));
  if (v.g > 0.35) out.push(verticalDimension({ x: 430, ys: [bot, f1(gw)].map(Number), labels: [`${v.g.toFixed(1)} m of soil`] })); out.push(line('fig-guide', cx + half, bot, 430, bot), dimText(400, 120, 'gravel and pipe'), tag('fig-shear-text', 24, f1(gw + 26), 'ground water', 'start'), handle('water', 560, f1(gw)));
  // The trench from above, 100 m to the edge.
  const X = (q) => DF.x + (DF.w * Math.min(q, 100)) / 100; const y = 424; out.push(rect('fig-member', DF.x, y - 9, f1(X(v.L) - DF.x), 18), rect('fig-waste', DF.x, y - 9, f1((X(v.L) - DF.x) * r.wet), 18), line('fig-line-moment', f1(X(r.need)), y - 18, f1(X(r.need)), y + 18), dimText(DF.x, y + 38, `trench ${v.L} m`), tag('fig-moment-text', DF.x + DF.w, y + 38, `needed ${n0(r.need)} m`, 'end'), handle('length', f1(X(v.L)), y));
  return svgFigure({ height: 474, label: `Drain field with ${v.L} m of trench for ${n0(v.Q)} L a day. It needs ${n0(r.need)} m. The ground water lies ${v.g} m below the trench.`, body: out.join('') });
}

// ---------- Hose in a pail ----------
const BS = { y: 344, k: 27, px: 470 };
export const hoseHeight = (py) => (BS.y - py) / BS.k;
export function figLiveBackflow(v, r) {
  const { y, k, px } = BS; const f = y - v.h * k; const pail = f + 13.5; const back = r.Q < 0; const s = clamp(r.V * 45, -160, 160); const out = [];
  out.push(ground(0, 640, y + 26), pipe([[0, y], [640, y]], { w: 16, wet: v.p > -20, speed: v.p > 0 ? 40 : 0 }), rect('fig-member', px - 34, f1(pail - 8), 68, 58), rect(back ? 'fig-waste' : 'fig-water', px - 33, f1(pail), 66, 49), rect('fig-ink-fill', px - 44, f1(pail + 50), 88, 4));
  const run = [[230, y - 8], [230, f], [390, f], [430, f - 16], [px, f - 4], [px, pail + 36]]; out.push(pipe(run, { w: 8, wet: !r.air, waste: back, speed: 0 }), flow(run, s, back)); if (r.air) out.push(only('gas', flow([[330, f - 34], [330, f - 6], [230, f], [230, y - 10]], 40)));
  if (v.b) out.push(rect('fig-shear', 318, f1(f - 30), 24, 22, 4), dimText(330, f1(f - 42), 'vacuum breaker', 'middle')); out.push(line('fig-line-ink', 384, f1(f - 12), 396, f1(f - 12)), line('fig-line-ink', 390, f1(f - 12), 390, f));
  const a = ((-210 + (240 * (v.p + 100)) / 300) * Math.PI) / 180; out.push(line('fig-ink', 90, y - 10, 90, y - 34), dot('fig-member', 90, y - 66, 32), line('fig-line-moment', 90, y - 66, f1(90 + 24 * Math.cos(a)), f1(y - 66 + 24 * Math.sin(a))), inkText(90, y - 110, `${v.p} kPa`.replace('-', '−'), 'middle'), dimText(616, y + 54, 'water main', 'end'), tag(back ? 'fig-moment-text' : 'fig-shear-text', 24, 28, back ? 'dirty water goes into the main' : r.air ? 'air comes in, the pail stays full' : r.H > 0.005 ? 'clean water runs out' : 'nothing moves', 'start'), dimText(218, f1((y + f) / 2 + 6), `${v.h.toFixed(1)} m`, 'end'), handle('faucet', 230, f1(f)));
  return svgFigure({ height: 412, label: `Hose in a pail, ${v.h} m above a main with ${v.p} kPa. ${back ? `${n3(-r.Q)} L of dirty water a minute flow back into the main.` : 'No water flows back.'}`, body: out.join('') });
}

// ---------- Grease trap ----------
const GT = { x: 80, y: 120, k: 180, d: 130 };
export const trapLength = (px) => (px - GT.x) / GT.k;
export function figLiveGreasetrap(v, r) {
  const { x, y, k, d } = GT; const w = v.L * k; const e = x + w; const out = []; const speed = clamp(8 * r.u, 10, 120); const slope = r.vs / r.u;
  out.push(rect('fig-wall', x - 8, y - 26, f1(w + 16), d + 36), rect('fig-hole', x, y - 18, f1(w), d + 18), rect('fig-water', x, y, f1(w), d), rect('fig-scum', x, y, f1(w), 7), pipe([[0, y - 8], [x + 12, y - 8], [x + 12, y + 40]], { w: 9, waste: true, speed: 50 }), pipe([[e - 12, y + d - 16], [e - 12, y - 2], [Math.max(e + 60, 628), y - 2]], { w: 9, speed: 45 }));
  // Paths of drops that start at five depths; the drawing keeps the true ratio of rise to travel.
  const go = w - 40; for (const q of [0.12, 0.32, 0.54, 0.76, 0.96]) { const rise = ((slope * go) / k) * (d / 0.6); const y0 = y + d * q; const hit = Math.min(1, (y0 - y - 8) / Math.max(1e-9, rise)); const end = [x + 22 + go * hit, y0 - rise * hit]; const caught = q <= r.part + 1e-9; out.push(caught ? '' : line('fig-guide', x + 22, f1(y0), f1(end[0]), f1(end[1])), flow([[x + 22, y0], end], speed, true), caught ? '' : flow([end, [e - 12, y + d - 18]], speed, true)); }
  const g = 370; const W = 420; out.push(rect('fig-member', 110, g - 24, W, 24), rect(r.part < 0.8 ? 'fig-moment' : 'fig-shear', 110, g - 24, f1(W * r.part), 24), inkText(110, g - 36, `${n3(100 * r.part)}% of these drops are caught`), dimText(24, 28, `${v.Q.toFixed(1)} L/s at ${v.T} °C`), dimText(616, 28, `drops of ${n3(v.d / 1000)} mm`, 'end'), dimText(110, g + 28, `the water crosses in ${n3(r.stay)} min`), handle('length', f1(e), y + 66));
  return svgFigure({ height: 414, label: `Grease trap ${v.L} m long with ${v.Q} L/s at ${v.T} degrees. It catches ${n3(100 * r.part)}% of the drops of ${v.d} thousandths of a millimeter.`, body: out.join('') });
}

// ---------- Water heater ----------
const HT = { y: 300, k: 2.6 };
export const heaterDegrees = (py) => 20 + (HT.y - py) / HT.k;
export function figLiveHeater(v, r) {
  const { y, k } = HT; const out = []; const blow = r.lost > 0; const Y = (T) => y - (T - 20) * k; const air = v.C ? clamp((v.C - Math.min(r.dV, v.C * (1 - (v.p0 + 101.3) / 1101.3))) / v.C, 0.1, 1) : 0; const s = 30 + 2.2 * v.C;
  out.push(pipe([[0, 340], [250, 340], [250, 322]], { w: 9 }), pipe([[300, 96], [300, 60], [620, 60]], { w: 9 }), `<polygon class="fig-ink-fill" points="92,330 92,350 110,340"/>`, rect('fig-ink-fill', 110, 330, 5, 20), dimText(100, 376, 'check valve', 'middle'), rect('fig-hole', 210, 96, 130, 226, 26), `<path class="${v.T > 60 ? 'fig-moment' : 'fig-pipe-fill'}" d="M212,122 A24,24 0 0 1 236,98 H314 A24,24 0 0 1 338,122 V296 A24,24 0 0 1 314,320 H236 A24,24 0 0 1 212,296 Z"/>`);
  if (v.T > 20.5) out.push(...[[240, 300, 118], [275, 306, 112], [308, 300, 118]].map(([a, b, c]) => only('gas', flow([[a, b], [a, c]], 8 + 0.5 * (v.T - 20)))));
  if (v.C) { const b = 262 - 2 * s; out.push(pipe([[170, 334], [170, 262]], { w: 7 }), rect('fig-hole', 170 - s / 1.6, f1(b), f1((2 * s) / 1.6), f1(2 * s), 16), rect('fig-pipe-fill', f1(171 - s / 1.6), f1(b + 2 * s * air), f1((2 * s) / 1.6 - 2), f1(Math.max(0, 2 * s * (1 - air) - 1))), line('fig-line-ink', f1(170 - s / 1.6), f1(b + 2 * s * air), f1(170 + s / 1.6), f1(b + 2 * s * air)), dimText(170, f1(b + s * air + 6), 'air', 'middle')); } else out.push(dimText(110, 200, 'no tank', 'middle'));
  out.push(rect('fig-ink-fill', 344, 122, 14, 16), pipe([[358, 130], [392, 130], [392, 306]], { w: 6, wet: blow }), blow ? flow([[352, 130], [392, 130], [392, 340]], 60) : '', dimText(404, 190, 'relief'));
  const a = ((-210 + (240 * r.p) / 1200) * Math.PI) / 180; out.push(line('fig-ink', 488, 66, 488, 102), dot('fig-member', 488, 146, 44), line('fig-line-moment', 488, 146, f1(488 + 34 * Math.cos(a)), f1(146 + 34 * Math.sin(a))), dot('fig-ink-fill', 488, 146, 4), tag(blow ? 'fig-moment-text' : '', 488, 222, `${n0(r.p)} kPa`), line('fig-dim', 590, Y(20), 590, Y(95)), dimText(580, Y(20) + 5, '20 °C', 'end'), inkText(576, f1(Math.min(Y(v.T) + 5, Y(20) - 18)), v.T > 20 ? `${v.T} °C` : '', 'end'), dimText(24, 28, `heater ${v.V} L`), handle('heat', 590, f1(Y(v.T))));
  return svgFigure({ height: 392, label: `Water heater of ${v.V} L at ${v.T} degrees with ${v.C ? `an expansion tank of ${v.C} L` : 'no expansion tank'}. The pressure is ${n0(r.p)} kPa${blow ? ' and the relief valve drips' : ''}.`, body: out.join('') });
}

// ---------- Rain on a roof: gutter and downspout ----------
const rainOn = (x1, x2, y1, yAt, i) => { let s = ''; for (let q = x1, j = 0; q <= x2; q += 34, j++) s += flow([[q + 8, y1 - (j % 2) * 7], [q, yAt(q)]], 60 + 0.4 * i); return s; };
const GD = { x: 350, y: 150, k: 0.55 };
export const gutterDepth = (py) => (py - GD.y) / GD.k;
export function figLiveDownspout(v, r) {
  const { x, y, k } = GD; const g = v.G * k; const w = 96; const c = x + w / 2; const d = v.D * k; const lv = Math.min(1, r.h / v.G); const over = r.h > v.G; const out = []; const sp = 60 + 14 * Math.min(r.Q, r.Qmax);
  out.push(rainOn(40, 330, 30, (q) => 104 + (q - 40) * 0.13, v.i), poly('fig-line-ink', [[20, 104], [x + 8, 147]]), poly('fig-line-ink', [[20, 118], [x - 6, 160]]), flow([[24, 100], [x + 6, 142], [x + 16, y + g - 6]], 30 + v.i / 3), rect('fig-wall', 250, 158, 22, 222), ground(180, 640, 380));
  out.push(rect('fig-water', x, f1(y + g * (1 - lv)), w, f1(g * lv)), poly('fig-line-ink', [[x, y], [x, y + g], [c - d / 2, y + g], [c - d / 2, 300]]), poly('fig-line-ink', [[c + d / 2, 300], [c + d / 2, y + g], [x + w, y + g], [x + w, y]]), flow([[c - d / 4, y + g], [c - d / 4, 312]], sp), flow([[c + d / 4, y + g], [c + d / 4, 312]], sp)); if (over) out.push(flow([[x + w - 4, y - 3], [x + w + 12, y + 6], [x + w + 16, 376]], 90), flow([[x + w - 4, y - 5], [x + w + 20, y + 8], [x + w + 26, 376]], 90));
  out.push(rect('fig-hole', 330, 306, 136, 74), rect('fig-water', 331, 336, 134, 43), dimText(398, 364, 'rain tank', 'middle'), verticalDimension({ x: 500, ys: [y, y + g], labels: [`${v.G} mm`] }), dimText(616, 28, `${v.i} mm/h on ${v.A} m²`, 'end'), tag(over ? 'fig-moment-text' : 'fig-shear-text', 616, 60, over ? 'the gutter runs over' : `${n3(r.h)} mm over the outlet`, 'end'), dimText(c + d / 2 + 12, 282, `${v.D} mm`), handle('gutter', x, f1(y + g)));
  return svgFigure({ height: 400, label: `Gutter ${v.G} mm deep with an outlet of ${v.D} mm. ${n3(r.Q)} L/s come from the roof. ${over ? 'It runs over.' : `The water stands ${n3(r.h)} mm over the outlet.`}`, body: out.join('') });
}

// ---------- Flat roof with a drain and a scupper ----------
const FR = { x: 60, w: 540, y: 412, h: 74, k: 0.42 };
export const roofTime = (px) => ((px - FR.x) / FR.w) * 120;
export function figLiveFlatroof(v, r) {
  const { x, w, y, h, k } = FR; const slab = 220; const lv = slab - Math.min(320, r.y) * k; const out = []; const cx = 300;
  out.push(rainOn(110, 510, 40, () => Math.min(lv, slab) - 2, v.i), rect('fig-water', 96, f1(lv), 448, f1(slab - lv)), rect('fig-wall', 80, slab, cx - 100, 18), rect('fig-wall', cx + 20, slab, 540 - cx, 18), rect('fig-wall', 80, f1(slab - 300 * k), 16, 300 * k), rect('fig-wall', 544, f1(slab - 300 * k), 16, 300 * k), rect('fig-member', 80, slab + 18, 480, 60), poly('fig-line-ink', [[cx - 20, slab], [cx - 10, slab + 12], [cx - 10, slab + 78]]), poly('fig-line-ink', [[cx + 20, slab], [cx + 10, slab + 12], [cx + 10, slab + 78]]));
  if (v.c > 0) for (let q = 0; q < Math.ceil(v.c / 20); q++) out.push(`<ellipse class="fig-leaf" cx="${cx - 16 + q * 8}" cy="${slab - 3 - (q % 2) * 4}" rx="8" ry="3.5" transform="rotate(${q % 2 ? 24 : -20} ${cx - 16 + q * 8} ${slab - 3})"/>`);
  if (r.drain > 0.01) out.push(flow([[cx, slab + 4], [cx, slab + 76]], 40 + 14 * r.drain)); if (v.s) { out.push(rect('fig-hole', 543, f1(slab - 50 * k - 34), 18, 34)); if (r.scupper > 0.01) out.push(flow([[536, slab - 50 * k - 4], [566, slab - 50 * k - 3], [578, slab - 6], [582, slab + 76]], 60 + 10 * r.scupper)); } else if (r.spill > 0.01) out.push(...[[92, 64], [548, 576]].map(([a, b]) => flow([[a, slab - 300 * k - 4], [b, slab - 300 * k + 8], [b, slab + 76]], 80)));
  out.push(dimText(24, 28, `${v.i} mm/h on ${v.A} m²`), tag(r.load > 1 ? 'fig-moment-text' : 'fig-shear-text', 616, 28, `${n0(r.y)} mm = ${n3(r.load)} kPa`, 'end'), dimText(cx + 26, slab + 58, v.c ? `drain ${v.c}% clogged` : 'clean drain'));
  const big = Math.max(100, ...r.series.map((q) => q[1])); const X = (t) => x + (w * t) / 120; const G = (mm) => y - (h * mm) / big; out.push(line('fig-dim', x, y, x + w, y), poly('fig-line-shear', r.series.filter((_, q) => q % 10 === 0).map(([t, mm]) => [X(t), G(mm)])), dimText(x, y + 34, 'water on the roof'), dimText(x + w, y + 34, '2 hours', 'end'), line('fig-guide', f1(X(v.t)), y - h, f1(X(v.t)), y), handle('time', f1(X(v.t)), y));
  return svgFigure({ height: 454, label: `Flat roof of ${v.A} m² after ${v.t} minutes of rain. The water stands ${n0(r.y)} mm deep and weighs ${n3(r.load)} kPa.`, body: out.join('') });
}

// ---------- Well near a septic tank ----------
const WP = { x: 110, k: 4.6 };
export const wellAway = (px) => (px - WP.x) / WP.k;
export function figLiveWellplume(v, r) {
  const { x, k } = WP; const X = (m) => x + m * k; const slope = v.i * 1.4; const gw = (q) => 176 + (slope * (q - x)) / 460; const out = []; const bad = r.days < 50;
  out.push(rect('fig-soil', 0, 90, 640, 210), area('fig-water', [[0, gw(0)], [640, gw(640)], [640, 300], [0, 300]]), poly('fig-line-shear', [[0, gw(0)], [640, gw(640)]]), ground(0, 640, 90), rect('fig-wall', 46, 104, 64, 40), rect('fig-waste', 50, 112, 56, 28), dimText(78, 78, 'septic tank', 'middle'), flow([[70, 146], [74, gw(74)]], 25, true), flow([[96, 146], [100, gw(100)]], 25, true));
  // The cloud fades as the germs die; each slice is a tenth of the way.
  const far = Math.min(X(r.front), 636); const n = 12; for (let q = 0; q < n && far > x + 2; q++) { const [a, b] = [x - 20 + ((far - x + 20) * q) / n, x - 20 + ((far - x + 20) * (q + 1)) / n]; const age = Math.max(0, (a - x) / k / r.v); const o = 0.75 * Math.max(0.05, 1 - age / 60); const t = (z) => 12 + 34 * Math.sqrt((z - x + 20) / 540); out.push(`<polygon class="fig-plume" opacity="${o.toFixed(2)}" points="${f1(a)},${f1(gw(a) + 2)} ${f1(b)},${f1(gw(b) + 2)} ${f1(b)},${f1(gw(b) + t(b))} ${f1(a)},${f1(gw(a) + t(a))}"/>`); }
  out.push(...[200, 236, 272].map((yy) => flow([[4, yy], [636, yy + slope]], clamp(12 + 25 * r.v, 9, 90)))); const wx = X(v.x); out.push(rect('fig-hole', f1(wx - 9), 72, 18, 200), rect('fig-pipe-fill', f1(wx - 8), f1(gw(wx)), 16, f1(271 - gw(wx))), line('fig-line-ink', f1(wx - 16), 72, f1(wx + 16), 72), line('fig-dim', x, 326, f1(wx), 326), dimText(Math.max(x + 40, (x + wx) / 2), 350, `${v.x} m`, 'middle'), dimText(24, 28, `day ${v.t}`), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 616, 28, `${n0(r.days)} days to the well`, 'end'), handle('well', f1(wx), 72));
  return svgFigure({ height: 366, label: `Well ${v.x} m from a leaking septic tank. The ground water moves ${n3(r.v)} m a day and needs ${n0(r.days)} days. After ${v.t} days the dirty water has come ${n3(r.front)} m.`, body: out.join('') });
}

// ---------- Faucets used at the same time ----------
const FX = { x: 60, w: 540, y: 376, h: 96 };
export const busyTime = (px) => ((px - FX.x) / FX.w) * 60;
export function figLiveFixtures(v, r) {
  const { x, w, y, h } = FX; const out = []; const now = r.on.filter(Boolean).length; const per = 20; const rows = Math.ceil(v.n / per);
  for (let row = 0; row < rows; row++) out.push(pipe([[24, 60 + row * 62], [24 + 29 * Math.min(per, v.n - row * per), 60 + row * 62]], { w: 5, speed: r.on.slice(row * per, row * per + per).some(Boolean) ? 50 : 0 }));
  r.on.forEach((on, j) => { const [a, b] = [46 + (j % per) * 29, 64 + Math.floor(j / per) * 62]; out.push(line('fig-ink', a, b, a, b + 8), dot(on ? 'fig-shear' : 'fig-member', a, b + 14, 7), on ? flow([[a, b + 24], [a, b + 42]], 45) : ''); });
  const top = Math.max(r.m, 2, ...steps(240, (q) => r.count(60 * q))) + 1; const X = (t) => x + (w * t) / 60; const Y = (c) => y - (h * c) / top; const path = []; let last = null; for (let q = 0; q <= 600; q++) { const c = r.count(q / 10); if (last !== null && c !== last) path.push([X(q / 10), Y(last)]); if (c !== last || q === 600) path.push([X(q / 10), Y(c)]); last = c; }
  out.push(line('fig-dim', x, y, x + w, y), poly('fig-line-shear', path), line('fig-line-moment', x, f1(Y(r.m)), x + w, f1(Y(r.m))), tag('fig-moment-text', x + w, f1(Y(r.m) - 10), `design for ${r.m}`, 'end'), dimText(x, y + 34, 'faucets running'), dimText(x + w, y + 34, '1 hour', 'end'), dimText(24, 28, `${v.n} faucets`), tag('fig-shear-text', 616, 28, `${now} ${now === 1 ? 'runs' : 'run'} now`, 'end'), line('fig-guide', f1(X(v.t)), y - h, f1(X(v.t)), y), handle('time', f1(X(v.t)), y));
  return svgFigure({ height: 418, label: `${v.n} faucets, of which ${now} run now. The pipe is made for ${r.m} at once.`, body: out.join('') });
}
