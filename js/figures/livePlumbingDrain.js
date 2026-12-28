// Drainage for the plumbing Live Figures: P-trap, S-trap, soil stack, sloping drain, toilet tank, septic tank.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, inkText, line, rect, ground, verticalDimension } from './parts.js';
import { handle, tag } from './liveStructures.js';
import { f1, poly, area, dot, steps, clamp, flow, pipe } from './plumbingParts.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const gas = (list) => flow(list, 45).replace('fig-flow', 'fig-flow is-gas');

// ---------- P-trap ----------
const TR = { y: 162, k: 1.15, cx: 320, s: 0.9, g: 410 };
export const trapPressure = (px) => (px - TR.cx) / TR.s;
export function figLivePtrap(v, r) {
  const { y, k, cx, s, g } = TR; const dip = y + v.H * k; const low = dip + 56; const [L, O] = [y - r.xf * k, y - r.xo * k]; const out = [];
  const water = [[172, Math.min(L, dip)], [228, Math.min(L, dip)], [228, dip], [312, dip], [312, Math.min(O, dip)], [368, Math.min(O, dip)], [368, low - 20], [348, low], [192, low], [172, low - 20]];
  out.push(area('fig-pipe-fill', water), poly('fig-line-ink', [[170, 30], [170, low - 20], [190, low + 2], [350, low + 2], [370, low - 20], [370, y], [520, y], [520, 372]]), poly('fig-line-ink', [[230, 30], [230, dip], [310, dip], [310, 104], [520, 104], [520, 40]]), poly('fig-line-ink', [[584, 40], [584, 372]]), line('fig-line-ink', 130, 30, 170, 30), line('fig-line-ink', 230, 30, 270, 30));
  if (r.xo >= -0.01 && v.s > 2 * r.a + 1) out.push(flow([[352, y - 5], [505, y - 5], [532, y + 20], [532, 366]], 60));
  if (r.open) out.push(gas(v.s >= r.suck && r.a < v.H ? [[200, 36], [200, dip + 8], [340, dip + 8], [340, 126], [550, 126]] : [[550, 200], [550, 132], [340, 132], [340, dip + 8], [200, dip + 8], [200, 14]]));
  out.push(line('fig-guide', 130, y, 170, y), line('fig-guide', 130, dip, 230, dip), verticalDimension({ x: 118, ys: [y, dip], labels: [`${v.H} mm`], side: 'left' }), dimText(510, 60, 'vent', 'end'), dimText(510, 340, 'drain', 'end'), tag(r.open ? 'fig-moment-text' : 'fig-shear-text', 290, 26, r.open ? 'sewer gas gets in' : 'the water keeps the gas out', 'start'));
  out.push(line('fig-line-ink', cx - 150 * s, g, cx + 150 * s, g), line('fig-ink', cx, g - 8, cx, g + 8), dimText(cx - 150 * s - 14, g + 6, 'push', 'end'), dimText(cx + 150 * s + 14, g + 6, 'suction'), handle('pressure', f1(cx + v.s * s), g));
  return svgFigure({ height: 432, label: `Trap with a seal of ${v.H} mm after ${v.days} days without use, with ${Math.abs(v.s)} mm of ${v.s < 0 ? 'push' : 'suction'} in the drain. ${r.open ? 'Gas passes the trap.' : 'The water closes the trap.'}`, body: out.join('') });
}

// ---------- S-trap that empties itself ----------
const ST = { y: 210, k: 0.9, h: 0.15 };
export const siphonDrop = (py) => (py - ST.y - 34) / ST.h;
export function figLiveStrap(v, r) {
  const { y, k, h } = ST; const dip = y + v.H * k; const low = dip + 34; const end = y + 34 + v.h * h; const run = r.Q > 0; const pulling = !v.vent && !run && r.part < 1 && v.h > 0; const wl = y + (v.H - r.seal) * k; const out = [];
  const inside = [[170, 118], [170, low - 12], [182, low], [256, low], [268, low - 12], [268, y + 2], [296, y + 2], [296, end], [330, end], [330, y - 14], [316, y - 30], [250, y - 30], [234, y - 14], [234, dip], [204, dip], [204, 118]];
  out.push(area('fig-member', [[90, 26], [90, 118], [284, 118], [284, 26]]), r.y > 0 ? rect('fig-water', 91, f1(117 - 0.56 * r.y), 192, f1(0.56 * r.y)) : '', run ? area('fig-pipe-fill', inside) : area('fig-pipe-fill', [[171, Math.min(wl, dip)], [203, Math.min(wl, dip)], [203, dip], [235, dip], [235, Math.min(wl, dip)], [267, Math.min(wl, dip)], [267, low - 12], [256, low], [182, low], [171, low - 12]]));
  out.push(poly('fig-line-ink', [[170, 118], [170, low - 12], [182, low], [256, low], [268, low - 12], [268, y + 2], [296, y + 2], [296, end]]), poly('fig-line-ink', [[204, 118], [204, dip], [234, dip], [234, y - 14], [250, y - 30], ...(v.vent ? [[288, y - 30], [288, 24]] : [[316, y - 30]])]), poly('fig-line-ink', v.vent ? [[312, 24], [312, y - 30], [330, y - 14], [330, end]] : [[316, y - 30], [330, y - 14], [330, end]]));
  const way = [[187, 122], [187, dip + 17], [251, dip + 17], [251, y - 12], [313, y - 12], [313, end + 14]]; if (run) out.push(flow(way, 60 + 60 * r.Q)); if (pulling) out.push(flow(way.slice(1), 90)); if (r.seal < 0.5) out.push(gas([...way].reverse()));
  if (v.vent) out.push(run ? flow([[300, 28], [300, y - 18]], 40).replace('fig-flow', 'fig-flow is-gas') : '', dimText(330, 44, 'vent')); else out.push(line('fig-guide', 288, 24, 288, y - 34), line('fig-guide', 312, 24, 312, y - 34), dimText(330, 44, 'no vent'));
  const [gx, g, w, H] = [420, 330, 190, 200]; const S = (t) => (t < r.te ? v.H : v.H - Math.min(1, (t - r.te) / 1.5) * (v.H - r.left)); const G = (t, m) => [gx + (w * t) / 20, g - (H * m) / 100];
  out.push(line('fig-dim', gx, g, gx + w, g), line('fig-dim', gx, g, gx, g - H), poly(r.left < 25 ? 'fig-line-moment' : 'fig-line-shear', [0, r.te, Math.min(20, r.te + 1.5), 20].map((t) => G(t, S(t)))), dot('fig-ink-fill', ...G(v.t, r.seal), 5), dimText(gx, g - H - 14, 'seal'), dimText(gx + w, g + 26, '20 s', 'end'), inkText(gx + w, g - H - 14, `${n3(r.seal)} mm`, 'end'), ground(20, 390, 402), dimText(350, f1(Math.min(388, end)), v.h ? `${v.h} mm` : ''), handle('drop', 313, f1(end)));
  return svgFigure({ height: 418, label: `Basin that empties through a trap into a pipe that drops ${v.h} mm, ${v.vent ? 'with' : 'without'} a vent. After ${v.t} s the seal is ${n3(r.seal)} mm deep.`, body: out.join('') });
}

// ---------- Soil stack ----------
const SK = { x: 190, k: 1.15 };
export const stackWide = (px) => (2 * (px - SK.x)) / SK.k;
export function figLiveStack(v, r) {
  const { x, k } = SK; const a = (v.D * k) / 2; const f = r.film * k; const over = r.r > 7 / 24; const sp = 30 + 28 * r.v; const out = [];
  out.push(rect('fig-waste', f1(x - a), 96, f1(f), 294), rect('fig-waste', f1(x + a - f), 120, f1(f), 270), area('fig-waste', [[20, 84], [x - a, 96], [x - a, 108], [20, 96]]), area('fig-waste', [[x - a, 96], [x + a, 130], [x + a, 150], [x - a, 116]]));
  out.push(poly('fig-line-ink', [[20, 56], [x - a, 68], [x - a, 14]]), poly('fig-line-ink', [[20, 97], [x - a, 109], [x - a, 390]]), line('fig-line-ink', f1(x + a), 14, f1(x + a), 390), flow([[22, 89], [x - a, 101], [x - a + f / 2, 120], [x - a + f / 2, 390]], sp, true), flow([[x - a, 106], [x + a - f / 2, 140], [x + a - f / 2, 390]], sp, true));
  out.push(over ? '' : flow([[x, 16], [x, 390]], 40).replace('fig-flow', 'fig-flow is-air'), over ? [170, 250, 330].map((y) => area('fig-waste', [[x - a + f, y - 12], [x + a - f, y], [x + a - f, y + 10], [x - a + f, y + 2]])).join('') : '');
  const [cx, cy, s] = [470, 190, 1.35]; const R = (v.D * s) / 2; out.push(dot('fig-waste-ring', cx, cy, R), dot('fig-hole', cx, cy, R * Math.sqrt(1 - r.r)), `<circle class="fig-guide-arc" cx="${cx}" cy="${cy}" r="${f1(R * Math.sqrt(1 - 7 / 24))}"/>`, inkText(cx, cy + 6, 'air', 'middle'), dimText(cx, 320, `${v.D} mm stack from above`, 'middle'), dimText(cx, 346, 'dashed: 7/24 full', 'middle'), tag(over ? 'fig-moment-text' : 'fig-shear-text', 616, 28, `${n3(100 * r.r)}% water`, 'end'), dimText(24, 38, `${v.Q.toFixed(1)} L/s`), handle('wall', f1(x + a), 250));
  return svgFigure({ height: 396, label: `Soil stack of ${v.D} mm with ${v.Q} L/s. The water falls as a ring ${n3(r.film)} mm thick at ${n3(r.v)} m/s and takes ${n3(100 * r.r)}% of the pipe.`, body: out.join('') });
}

// ---------- Sloping drain ----------
const DS = { x: 40, w: 350, y: 170, k: 24 };
export const drainSlope = (py) => (py - DS.y) / DS.k;
export function figLiveDrainslope(v, r) {
  const { x, w, y, k } = DS; const fall = v.S * k; const t = 26 + v.D * 0.2; const out = []; const E = (q, h) => [x + w * q, y + fall * q - h]; const d = t * r.y;
  out.push(area('fig-waste', [E(0, 0), E(1, 0), E(1, d), E(0, d)]), line('fig-line-ink', ...E(0, 0).map(f1), ...E(1, 0).map(f1)), line('fig-line-ink', ...E(0, t).map(f1), ...E(1, t).map(f1)), line('fig-guide', x, y, x + w + 40, y));
  out.push(flow([E(0, d * 0.6), E(1, d * 0.6)], r.full ? 20 : 20 + 60 * r.V, true)); if (r.V < 0.6 && !r.full) out.push(...[0.12, 0.3, 0.48, 0.66, 0.84].map((q) => { const [a, b] = E(q, 3); return `<ellipse class="fig-solid" cx="${f1(a)}" cy="${f1(b)}" rx="11" ry="5"/>`; })); else if (!r.full) out.push(`<g class="fig-drift" style="--dx:${w - 24}px;--dy:${f1((fall * (w - 24)) / w)}px;--pace:${clamp(4.5 / r.V, 1.2, 8).toFixed(1)}s"><ellipse class="fig-solid" cx="${x + 12}" cy="${f1(y - d * 0.5)}" rx="10" ry="${f1(clamp(d * 0.35, 3, 7))}"/></g>`);
  const [cx, cy, R] = [520, 190, 40 + v.D * 0.2]; const c = clamp(r.y, 0.001, 0.9999); const th = Math.acos(1 - 2 * c); const [a, b] = [R * Math.sin(th), cy + R * Math.cos(th)];
  out.push(dot('fig-member', cx, cy, R), r.full ? dot('fig-waste-ring', cx, cy, R) : `<path class="fig-waste" d="M${f1(cx - a)},${f1(b)} A${f1(R)},${f1(R)} 0 ${c > 0.5 ? 1 : 0} 0 ${f1(cx + a)},${f1(b)} Z"/>`, line('fig-guide', cx - R - 12, cy, cx + R + 12, cy), inkText(cx, cy + R + 32, r.full ? 'full' : `${n3(100 * r.y)}% deep`, 'middle'), dimText(24, 28, `${v.D} mm, ${v.Q.toFixed(1)} L/s`), dimText(x + w + 44, y - 12, 'level', 'end'), inkText(x, 330, `falls ${v.S.toFixed(1)} cm in each meter`), dimText(x, 356, 'slope drawn 7 times too steep'), tag(r.V < 0.6 ? 'fig-moment-text' : 'fig-shear-text', 616, 28, `${n3(r.V)} m/s`, 'end'), handle('fall', x + w, f1(y + fall)));
  return svgFigure({ height: 372, label: `Drain of ${v.D} mm that falls ${v.S} percent and carries ${v.Q} L/s. ${r.full ? 'It runs full.' : `The water is ${n3(100 * r.y)}% of the diameter deep and runs at ${n3(r.V)} m/s.`}`, body: out.join('') });
}

// ---------- Toilet tank ----------
const TT = { x: 60, w: 540, y: 446, h: 52 };
export const flushTime = (px) => ((px - TT.x) / TT.w) * 90;
export function figLiveToilettank(v, r) {
  const { x, w, y, h } = TT; const run = r.out > 0; const fill = !run && v.t < r.ready; const Y = (mm) => 186 - 0.54 * mm; const wl = Y(r.y); const out = []; const seal = 272;
  out.push(rect('fig-member', 330, 30, 170, 158), rect('fig-water', 331, f1(wl), 168, f1(187 - wl)), line('fig-line-shear', 331, f1(wl), 499, f1(wl)), line('fig-line-ink', 480, 188, 480, 60), line('fig-line-ink', 480, 72, 420, f1(wl - 4)), dot('fig-load-ball', 412, wl - 2, 13));
  out.push(v.t < r.ready ? flow([[480, 214], [480, 66], [494, 66], [494, wl]], 40 + 6 * v.q) : '', line('fig-line-ink', 352, 188, ...(run ? [366, 164] : [384, 188])), `<rect class="fig-hole" x="395" y="${f1(Y(250) - 6)}" width="10" height="${f1(194 - Y(250))}"/>`);
  // Bowl with its built-in trap, side view. While the siphon runs the whole passage is full.
  const low = [[160, 290], [215, 336], [250, 340], [285, 318], [318, 268]];
  out.push(area('fig-pipe-fill', run ? [[142, 244], ...low, [336, 268], [345, 366], [376, 366], [376, 262], [345, 236], [300, 240], [262, 296], [262, 262], [272, 244]] : [[151, 268], ...low, [281, 268], [262, 296], [262, 268]]), poly('fig-line-ink', [[130, 214], ...low, [336, 268], [345, 366]]), poly('fig-line-ink', [[290, 214], [262, 262], [262, 296], [300, 240], [345, 236], [376, 262], [376, 366]]), ground(40, 520, 366), pipe([[368, 192], [368, 206], [284, 206]], { w: 12, wet: run, speed: run ? 70 + 40 * r.out : 0 }), line('fig-line-ink', 120, 214, 146, 214));
  if (run) out.push(flow([[280, 212], [240, 262], [232, 318], [262, 322], [290, 290], [318, 252], [345, 252], [360, 275], [360, 362]], 60 + 40 * r.out, true)); else if (fill) out.push(flow([[400, Y(250)], [400, 186], [368, 194], [368, 206], [284, 206], [268, 262]], 30));
  const X = (t) => x + (w * t) / 90; const G = (mm) => y - (h * mm) / 250; const curve = r.curve.map(([t, mm]) => [X(t), G(mm)]);
  out.push(line('fig-dim', x, y, x + w, y), poly('fig-line-shear', curve), line('fig-guide', f1(X(v.t)), y - h - 6, f1(X(v.t)), y), dimText(x, y + 34, 'water in the tank'), dimText(x + w, y + 34, '90 s', 'end'), dimText(24, 28, run ? 'the tank empties' : fill ? 'the tank fills' : 'ready'), inkText(520, 116, `${n3(0.06 * r.y)} L`), handle('time', f1(X(v.t)), y));
  return svgFigure({ height: 488, label: `Toilet ${v.t} s after a flush of ${v.V} L. The water in the tank stands ${n3(r.y)} mm above the flush valve.`, body: out.join('') });
}

// ---------- Septic tank ----------
const SP = { x: 90, k: 78, top: 150, d: 156 };
export const septicVolume = (px) => ((px - SP.x) / SP.k) * 1.8;
export function figLiveSeptic(v, r) {
  const { x, k, top, d } = SP; const w = (v.V / 1.8) * k; const share = r.S / v.V; const mud = d * share * 0.75; const scum = d * share * 0.25; const bot = top + d; const m = x + (w * 2) / 3; const out = []; const full = share > 0.999; const mid = (top + scum + bot - mud) / 2; const sp = clamp(900 / Math.max(5, r.hours), 10, 60);
  out.push(rect('fig-soil', 0, 96, 640, 260), ground(0, 640, 96), rect('fig-wall', x - 8, top - 30, f1(w + 16), d + 38), rect('fig-hole', x, top - 22, f1(w), d + 22), rect('fig-water', x, top, f1(w), d), rect('fig-solid', x, f1(bot - mud), f1(w), f1(mud)), rect('fig-scum', x, top, f1(w), f1(scum)), rect('fig-wall', f1(m - 4), top - 14, 8, f1(d * 0.5 + 14)), rect('fig-wall', f1(m - 4), f1(top + d * 0.68), 8, f1(d * 0.32)));
  out.push(area('fig-member', [[14, 92], [14, 52], [46, 28], [78, 52], [78, 92]]), pipe([[46, 92], [46, 126], [x + 10, 136], [x + 10, top + 34]], { w: 8, speed: 40, waste: true }), pipe([[x + w - 10, top + 34], [x + w - 10, 142], [Math.max(x + w + 40, 600), 158]], { w: 8, speed: 30, waste: full }), flow([[x + 10, top + 38], [x + 18, mid], [m, top + d * 0.59], [x + w - 14, mid], [x + w - 10, top + 38]], sp, true));
  for (let q = 0; q < 3; q++) if (x + w + 60 + 44 * q < 606) out.push(flow([[x + w + 60 + 44 * q, 168], [x + w + 60 + 44 * q, 230]], 22, full)); 
  if (w > 110) { out.push(mud > 26 ? `<text class="fig-text fig-on-solid" x="${f1(x + w / 3)}" y="${f1(bot - 8)}" text-anchor="middle">sludge</text>` : ''); } out.push(inkText(24, bot + 34, `${n3(100 * share)}% taken by sludge and scum`), dimText(616, 28, `${v.n} persons, ${v.V.toFixed(1)} m³`, 'end'), dimText(616, bot + 34, 'to the soil', 'end'), handle('size', f1(x + w), top + 90));
  return svgFigure({ height: 356, label: `Septic tank of ${v.V} m³ used by ${v.n} persons for ${v.yr} years. Sludge and scum fill ${n3(100 * share)}% of it, and the water stays ${n3(r.hours)} hours.`, body: out.join('') });
}
