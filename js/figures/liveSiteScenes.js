// Live Figures from real jobs: steel floor beam, welded bracket, bridge girder, roof in a typhoon, street canal, building on clay, concrete pour, height of a building.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, inkText, line, rect, ground, metres as m } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';
import { f1, poly, area, dot, steps, clamp, flow } from './plumbingParts.js';
import { person, span } from './liveBuildingParts.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const n0 = (v) => Math.round(v).toLocaleString('en-US');
const minus = (s) => s.replace('-', '−');

// ---------- Steel floor beam ----------
const SB = { x: 36, y: 96, k: 34, d: 0.1, sx: 560, sy: 74, sk: 0.25 };
export const steelSpan = (px) => (px - SB.x) / SB.k;
export const steelDepth = (py) => (py - SB.sy) / SB.sk;
export function figLiveSteelbeam(v, r) {
  const { x, y, k, d, sx, sy, sk } = SB; const w = v.L * k; const e = x + w; const h = v.h * d; const out = []; const over = r.used > 1;
  const sag = (s) => Math.min(46, r.sag * 0.8) * (16 / 5) * (s - 2 * s ** 3 + s ** 4);
  out.push(rect('fig-wall', x - 16, y - 60, 16, 214), rect('fig-wall', f1(e), y - 60, 16, 214), ground(x - 30, e + 30, y + 154));
  out.push(area('fig-soil', [...steps(24, (s) => [x + s * w, y - 14 + sag(s)]), ...steps(24, (s) => [e - s * w, y + sag(1 - s)])]), area(over ? 'fig-moment' : 'fig-shear', [...steps(24, (s) => [x + s * w, y + sag(s)]), ...steps(24, (s) => [e - s * w, y + h + sag(1 - s)])]));
  out.push(poly('fig-ink-line', steps(24, (s) => [x + s * w, y + 3 + sag(s)])), poly('fig-ink-line', steps(24, (s) => [x + s * w, y + h - 3 + sag(s)])));
  for (const s of [0.2, 0.42, 0.62, 0.8]) out.push(person(x + s * w, y - 14 + sag(s), 32));
  out.push(dimText(x + w / 2, y + 144, 'sag drawn larger', 'middle'), span(x, e, y + 176, `${m(v.L)} m`));
  const H = v.h * sk; const b = 50; const t = v.tf * sk; out.push(rect('fig-shear', sx - b / 2, sy, b, f1(t)), rect('fig-shear', sx - b / 2, f1(sy + H - t), b, f1(t)), rect('fig-shear', sx - 2, f1(sy + t), 4, f1(H - 2 * t)), dimText(sx, sy - 14, '200 mm', 'middle'), dimText(sx - 34, f1(sy + H / 2 + 6), `${v.h}`, 'end'), dimText(sx, y + 200, `flange ${v.tf} mm`, 'middle'));
  out.push(handle('span', f1(e), y + 100), handle('depth', sx, f1(sy + H)));
  return svgFigure({ height: y + 214, label: `Steel I beam ${v.h} mm deep over ${m(v.L)} m under a concrete floor. It uses ${n3(100 * r.used)} percent of its bending strength and sags ${n3(r.sag)} mm under the people.`, body: out.join('') });
}

// ---------- Welded bracket ----------
const WB = { cx: 170, cy: 198, k: 0.62 };
export const bracketReach = (px) => (px - WB.cx) / WB.k;
export const bracketWeld = (py) => ((py - WB.cy) * 2) / WB.k;
export function figLiveWeld(v, r) {
  const { cx, cy, k } = WB; const half = (v.Lw * k) / 2; const g = 75 * k; const lx = cx + v.e * k; const out = []; const tone = r.used > 1 ? 'fig-moment' : 'fig-shear';
  out.push(rect('fig-wall', cx - 74, 10, 148, 356), area('fig-member', [[cx - g, cy - half], [lx + 26, cy - half], [lx + 26, cy - half + Math.min(40, half)], [cx + g + 6, cy + half], [cx - g, cy + half]]));
  const t = 3 + v.w * 0.7; for (const x of [cx - g, cx + g]) out.push(rect('fig-moment', f1(x - t / 2), f1(cy - half), f1(t), f1(2 * half)));
  const s = 58 / Math.max(r.f, r.strength); const qx = cx + g; const qy = cy - half; out.push(arrowTo('fig-arrow-m', qx, qy, qx + r.fx * s, qy + (r.direct + r.fy) * s), dot('fig-ink-fill', cx, cy, 4), dimText(cx, cy + 26, '150 mm', 'middle'));
  const top = cy - half; out.push(arrowTo('fig-arrow-v', lx, top - 42, lx, top - 2), tag('fig-shear-text', lx + 16, top - 20, `${v.P} kN`, 'start'));
  const gx = 500; const gy = 300; const tall = 210; const big = Math.max(r.f, r.strength) * 1.02; const bar = (x, q, cls, name) => rect(cls, x, f1(gy - (tall * q) / big), 42, f1((tall * q) / big)) + inkText(x + 21, f1(gy - (tall * q) / big - 8), n0(q), 'middle') + dimText(x + 21, gy + 24, name, 'middle');
  out.push(line('fig-ink', gx - 16, gy, gx + 128, gy), bar(gx, r.f, tone, 'force'), bar(gx + 74, r.strength, 'fig-member', 'weld'), dimText(gx + 56, gy + 50, 'N per mm', 'middle'), dimText(cx + 84, 356, `leg ${v.w} mm`), handle('load', f1(lx), f1(top - 42)), handle('weld', f1(cx - g), f1(cy + half)));
  return svgFigure({ height: 374, label: `Bracket held by two welds ${v.Lw} mm long with a leg of ${v.w} mm. A load of ${v.P} kN at ${v.e} mm gives ${n0(r.f)} newtons per millimeter at the corner and the weld takes ${n0(r.strength)}.`, body: out.join('') });
}

// ---------- Bridge girder, in the yard and under traffic ----------
const BG = { cx: 320, y: 62, k: 18, d: 60 / 1143, kx: 5 };
export const strandLow = (py) => (py - BG.y) / BG.d - 628;
export function figLiveGirder(v, r) {
  const { cx, y, k, d, kx } = BG; const half = (v.L * k) / 2; const h = 1143 * d; const ye = y + (628 + v.e) * d; const out = [];
  out.push(rect('fig-member', f1(cx - half), y, f1(2 * half), h), line('fig-thin', f1(cx - half), y + 11, f1(cx + half), y + 11), line('fig-thin', f1(cx - half), y + h - 13, f1(cx + half), y + h - 13), line('fig-tendon', f1(cx - half), f1(ye), f1(cx + half), f1(ye)));
  for (const s of [-1, 1]) out.push(rect('fig-wall', f1(cx + s * (half - 12) - 14), y + h, 28, 26));
  // A truck on the deck.
  out.push(rect('fig-wall', f1(cx - half), y - 9, f1(2 * half), 9), rect('fig-shear', cx - 66, y - 48, 84, 30), rect('fig-member', cx + 20, y - 40, 26, 22), ...[-50, -28, 32].map((a) => dot('fig-ink-fill', cx + a, y - 16, 7)), dimText(cx + half - 4, y + h + 50, `${m(v.L)} m`, 'end'));
  const yt = 210; const yb = 310; const block = (x, t, b, name) => { const X = (s) => x + clamp(s, -20, 34) * kx; const zero = t * b < 0 ? yt + ((yb - yt) * t) / (t - b) : null; const part = (s, list) => area(s >= 0 ? 'fig-shear' : 'fig-moment', list);
    const shape = zero === null ? part(t + b, [[x, yt], [X(t), yt], [X(b), yb], [x, yb]]) : part(t, [[x, yt], [X(t), yt], [x, zero]]) + part(b, [[x, yb], [X(b), yb], [x, zero]]);
    const word = (s, yy) => tag(s >= 0 ? 'fig-shear-text' : 'fig-moment-text', Math.max(X(s), x) + 8, yy, minus(n3(s)), 'start'); return shape + line('fig-ink', x, yt, x, yb) + word(t, yt + 8) + word(b, yb + 4) + dimText(x - 20, yb + 34, name); };
  out.push(block(80, r.t1, r.b1, 'in the yard'), block(390, r.t2, r.b2, 'under traffic'), dimText(320, yb + 60, 'stress in MPa, pressed to the right', 'middle'), handle('strand', cx, f1(ye)));
  return svgFigure({ height: 380, label: `Prestressed girder of ${m(v.L)} m. In the yard the top has ${n3(r.t1)} and the bottom ${n3(r.b1)} MPa. Under traffic the top has ${n3(r.t2)} and the bottom ${n3(r.b2)} MPa. Compression is positive.`, body: out.join('') });
}

// ---------- Roof in a typhoon ----------
const RT = { x0: 14, kv: 0.42, dx: 60, dy: 318, ks: 170, kg: 0.17 };
export const stormWind = (px) => 100 + (px - RT.x0) / RT.kv;
export const purlinGap = (px) => (px - RT.dx) / RT.ks;
export function figLiveRoof(v, r) {
  const { x0, kv, dx, dy, ks, kg } = RT; const out = []; const tan = Math.tan(Math.PI / 12); const eave = 176; const cx = 350; const run = 200; const ridge = eave - run * tan; const up = (x) => eave - (x - cx + run) * tan; const gone = r.used > 1;
  out.push(ground(0, 640, 262), rect('fig-member', cx - run + 24, eave - 6, 2 * run - 48, 262 - eave + 6), rect('fig-hole', cx + 60, 206, 34, 56), rect(v.open ? 'fig-hole' : 'fig-water', cx - 130, 204, 46, 34), `<rect class="fig-ink-line" x="${cx - 130}" y="204" width="46" height="34"/>`);
  if (v.open) out.push(arrowTo('fig-arrow-m', cx - 176, 221, cx - 96, 221), arrowTo('fig-arrow-m', cx - 60, 226, cx - 60, 176), arrowTo('fig-arrow-m', cx + 20, 226, cx + 20, 166));
  out.push(area('fig-wall', [[cx - run, eave], [cx, ridge], [cx + run, eave], [cx + run, eave + 9], [cx, ridge + 9], [cx - run, eave + 9]]));
  const [a, b] = [[cx - 130, cx - 60], [cx - run + 26, cx - run + 86], [cx - run, cx - run + 60]][v.zone - 1]; const tall = 12 + 48 * Math.min(1, Math.max(0, r.up) / 6);
  out.push(gone ? poly('fig-line-moment', steps(12, (s) => { const x = b - s * (b - a); return [x + 14 * s * s, up(x) - 4 - 74 * s * s]; })) : line('fig-line-moment', a, f1(up(a) - 2), b, f1(up(b) - 2)));
  if (!gone) for (const s of [0.15, 0.5, 0.85]) { const x = a + s * (b - a); out.push(arrowTo('fig-arrow-m', f1(x), f1(up(x) - 5), f1(x - tall * 0.26), f1(up(x) - 5 - tall))); }
  for (const yy of [60, 110, 160]) out.push(arrowTo('fig-arrow-v', 0, yy, x0 + (v.V - 100) * kv, yy)); out.push(tag('fig-shear-text', 6, 30, `${v.V} km/h`, 'start'), tag('fig-moment-text', 626, 30, `lifts ${n3(Math.max(0, r.up))} kPa`, 'end'), tag('fig-moment-text', 626, 58, ['middle', 'edge', 'corner'][v.zone - 1], 'end'));
  // The sheet from above: purlins, screws and the area that hangs on one screw.
  const h = 110; const gap = v.s * ks; const g = v.g * kg; out.push(rect('fig-soil', dx - 40, dy, 460, h)); const rows = Math.floor(h / g);
  out.push(rect('fig-moment', f1(dx + gap - gap / 2), dy, f1(gap), f1(g))); for (let i = 0; dx + i * gap < dx + 420; i++) { const x = dx + i * gap; out.push(line('fig-ink', f1(x), dy, f1(x), dy + h)); for (let j = 0; j < rows; j++) out.push(dot('fig-ink-fill', x, dy + (j + 0.5) * g, 4)); }
  out.push(dimText(dx - 40, dy - 14, 'sheet from above: purlins and screws'), inkText(632, dy + 34, `${n3(r.pull)} kN`, 'end'), dimText(632, dy + 60, 'on one screw', 'end'), handle('wind', f1(x0 + (v.V - 100) * kv), 110), handle('purlin', f1(dx + gap), dy + h));
  return svgFigure({ height: dy + h + 34, label: `House in a wind of ${v.V} km/h. The roof is lifted with ${n3(Math.max(0, r.up))} kPa and one screw is pulled with ${n3(r.pull)} kN.`, body: out.join('') });
}

// ---------- Street canal in heavy rain ----------
const SC = { cx: 320, y: 150, k: 104 };
export const canalWidth = (px) => ((px - SC.cx) * 2) / SC.k;
export const canalDepth = (py) => (py - SC.y) / SC.k;
export function figLiveCanal(v, r) {
  const { cx, y, k } = SC; const a = cx - (v.b * k) / 2; const b = cx + (v.b * k) / 2; const bot = y + v.H * k; const lv = y + (v.H - r.y) * k; const wet = r.over > 0 ? 7 + 17 * Math.min(1, r.over / r.full) : 0; const out = [];
  out.push(rect('fig-soil', 0, y, 640, 254)); 
  const house = (x, w, h) => rect('fig-member', x, y - h, w, h) + area('fig-wall', [[x - 8, y - h], [x + w / 2, y - h - 30], [x + w + 8, y - h]]) + rect('fig-hole', x + w / 2 - 9, y - 34, 18, 34); out.push(house(20, 74, 62), house(546, 74, 62));
  out.push(area('fig-wall', [[a - 9, y], [a, y], [a, bot], [b, bot], [b, y], [b + 9, y], [b + 9, bot + 9], [a - 9, bot + 9]]), rect('fig-hole', f1(a), y - 1, f1(b - a), f1(bot - y + 1)), rect('fig-water', f1(a), f1(lv), f1(b - a), f1(bot - lv)), line('fig-line-shear', f1(a), f1(lv), f1(b), f1(lv)));
  const n = Math.round(4 + v.i / 16); for (let i = 0; i < n; i++) { const x = 12 + ((i * 616) / (n - 1)); out.push(flow([[x + 10, 4 + (i % 3) * 5], [x, y - 60 + (i % 4) * 8]], 90 + 0.5 * v.i)); }
  const deep = (bot - lv) / 3; for (const s of [0.5, 1.5, 2.5]) if (deep > 5) out.push(flow([[a + 6, lv + s * deep], [b - 6, lv + s * deep]], 26 * r.v));
  if (wet) out.push(rect('fig-water', 0, f1(y - wet), 640, f1(wet)), line('fig-line-shear', 0, f1(y - wet), 640, f1(y - wet))); out.push(person(118, y, 44));
  out.push(dimText(14, 392, `${m(v.b)} m wide, ${m(v.H)} m deep`), tag('fig-shear-text', 626, 392, `${n3(r.Q)} m³/s comes`, 'end'), handle('wall', f1(b), f1(y + 40)), handle('bed', cx, f1(bot)));
  return svgFigure({ height: 404, label: `Street canal ${m(v.b)} m wide and ${m(v.H)} m deep in rain of ${v.i} mm an hour. The water is ${n3(r.y)} m deep${r.over > 0 ? ' and runs over the street' : ''}.`, body: out.join('') });
}

// ---------- Building on soft clay ----------
const CL = { x: 230, w: 180, y: 184, f: 14, k: 11.5 };
// How far the building is drawn below its first place, or above it when it floats.
const claySink = (r) => (r.lift ? -10 : clamp(r.S * 0.045, 0, 26));
export const clayFloors = (py, r) => (CL.y + claySink(r) - py) / CL.f;
export const clayBasement = (py, r) => (py - claySink(r) - CL.y) / CL.k;
export const clayBottom = (py, v) => (py - CL.y) / CL.k - v.D;
export function figLiveClay(v, r) {
  const { x, w, y, f, k } = CL; const base = y + v.D * k; const end = base + v.H * k; const lean = claySink(r); const s = Math.max(0, lean); const top = y - v.n * f; const out = [];
  out.push(rect('fig-soil', 0, y, 640, f1(end - y)), rect('fig-wall', 0, f1(end), 640, 14), line('fig-ink', 0, y, 640, y), line('fig-guide', 0, y + 7, x, y + 7), dimText(14, y + 30, 'soft clay'), dimText(14, f1(end + 34), 'firm ground'));
  if (r.net > 0) out.push(area('fig-moment', [[x, base], [x + w, base], [x + w + (end - base) / 2, end], [x - (end - base) / 2, end]]));
  if (s > 1) out.push(poly('fig-line-moment', [[x - 90, y], [x - 50, y + s * 0.2], [x - 18, y + s * 0.55], [x, y + s]]), poly('fig-line-moment', [[x + w, y + s], [x + w + 18, y + s * 0.55], [x + w + 50, y + s * 0.2], [x + w + 90, y]]));
  out.push(rect('fig-member', x, f1(top + lean), w, f1(base - top)), rect('fig-wall', x, f1(base + lean - 6), w, 9));
  for (let i = 1; i <= v.n; i++) { const yy = y - i * f + lean; out.push(line('fig-thin', x, f1(yy), x + w, f1(yy))); for (let j = 0; j < 6; j++) out.push(rect('fig-water', x + 12 + j * 28, f1(yy + 4), 16, f - 7)); }
  out.push(line('fig-ink', x, f1(y + lean), x + w, f1(y + lean)), dimText(x + w + 26, 30, `${v.n} ${v.n === 1 ? 'storey' : 'storeys'}`), tag('fig-moment-text', x + w + 26, 60, r.lift ? 'it floats' : `sinks ${n0(r.S)} mm`, 'start'), ...(r.S > 1 ? [dimText(x + w + 26, 88, 'drawn larger')] : []));
  out.push(handle('floors', x + 40, f1(top + lean)), handle('basement', x + 140, f1(base + lean)), handle('clay', 40, f1(end)));
  return svgFigure({ height: y + 21 * k + 44, label: `Building of ${v.n} storeys with a basement of ${m(v.D)} m on ${m(v.H)} m of soft clay. It settles ${n0(r.S)} mm.`, body: out.join('') });
}

// ---------- Pouring a floor ----------
const PO = { x: 70, k: 2.95, y: 262, row: 40, slab: 128, t: 0.18 };
export const tripTime = (px, v) => (px - PO.x) / PO.k - 360 / v.pump;
export function figLivePour(v, r) {
  const { x, k, y, row, slab, t } = PO; const out = []; const busy = r.gap < 0.01;
  const truck = (tx, ty, on) => rect('fig-member', tx + 58, ty - 34, 22, 26) + `<ellipse class="${on ? 'fig-shear' : 'fig-wall'}" cx="${tx + 30}" cy="${ty - 26}" rx="28" ry="15" transform="rotate(-8 ${tx + 30} ${ty - 26})"/>` + [12, 30, 68].map((a) => dot('fig-ink-fill', tx + a, ty - 6, 6)).join('');
  out.push(ground(0, 640, 182)); const th = v.t * t; for (const px of [360, 480, 600]) out.push(rect('fig-member', px, slab, 14, 54)); out.push(rect('fig-wall', 344, f1(slab - th), 290, f1(th)), person(560, slab - th, 40), person(600, slab - th, 40));
  out.push(truck(14, 182, true), poly('fig-line-ink', [[110, 172], [150, 40], [330, 24], [470, f1(slab - th - 26)]]), rect('fig-member', 98, 160, 44, 20), dimText(476, 28, `${n0(v.A)} m², ${v.t} mm`)); if (r.gap < 2) out.push(truck(170, 182, false));
  // Timeline: trucks at the pump, and the way of the first truck.
  const X = (min) => x + min * k; out.push(line('fig-dim', x, y, X(180), y)); for (let h = 0; h <= 3; h++) out.push(line('fig-dim', X(60 * h), y - 5, X(60 * h), y + row + 34), dimText(X(60 * h), y + row + 56, h === 0 ? 'start' : `${h} h`, h === 0 ? 'start' : h === 3 ? 'end' : 'middle'));
  for (let i = 0; i < r.loads && i * r.beat < 180; i++) { const a = i * r.beat; out.push(rect(i % v.N === 0 ? 'fig-shear' : 'fig-member', f1(X(a)), y - 20, f1((Math.min(180, a + r.u) - a) * k), 20)); if (!busy && i + 1 < r.loads && a + r.u < 180) out.push(rect('fig-moment', f1(X(a + r.u)), y - 12, f1((Math.min(180, a + r.beat) - a - r.u) * k), 12)); }
  const yy = y + 34; out.push(rect('fig-shear', x, yy - 10, f1(r.u * k), 20), line('fig-line-shear', f1(X(r.u)), yy, f1(X(r.u + v.trip)), yy), dimText(62, y - 4, 'pump', 'end'), dimText(62, yy + 6, 'truck 1', 'end'), handle('trip', f1(X(r.u + v.trip)), yy));
  return svgFigure({ height: y + row + 68, label: `Pour of ${n3(r.V)} cubic meters with ${v.N} trucks. ${busy ? 'The pump never waits.' : `The pump waits ${n3(r.gap)} minutes between trucks.`}`, body: out.join('') });
}

// ---------- Height of a building ----------
const HB = { x: 62, foot: 306, W: 440, H: 262 };
const heightScale = (v, r) => Math.min(HB.W / v.D, HB.H / Math.max(r.h, 1.6 + r.down));
export const roofAngle = (px, py, v, r) => { const k = heightScale(v, r); return (Math.atan2(HB.foot - r.down * k - py, v.D * k) * 180) / Math.PI; };
export function figLiveHeight(v, r) {
  const { x, foot } = HB; const k = heightScale(v, r); const wx = x + v.D * k; const eye = foot - r.down * k; const top = eye - r.up * k; const wide = Math.min(96, 640 - wx); const out = []; const rad = Math.PI / 180;
  const stand = Math.max(16, 1.5 * k); const low = Math.max(foot, eye + stand); out.push(line('fig-ink', 0, f1(eye + stand), x + 26, f1(eye + stand)), line('fig-ink', x + 26, f1(eye + stand), f1(wx), foot), line('fig-ink', f1(wx), foot, 640, foot));
  out.push(rect('fig-member', f1(wx), f1(top), f1(wide), f1(foot - top))); for (let h = 3; h < r.h && 3 * k > 3; h += 3) out.push(line('fig-thin', f1(wx), f1(foot - h * k), f1(wx + wide), f1(foot - h * k)));
  out.push(line('fig-guide', x, f1(eye), f1(wx), f1(eye)), line('fig-line-shear', x, f1(eye), f1(wx), f1(top)), line('fig-line-moment', x, f1(eye), f1(wx), foot));
  const R = 58; out.push(poly('fig-arc', steps(16, (s) => [x + R * Math.cos(s * v.a * rad), eye - R * Math.sin(s * v.a * rad)])), tag('fig-shear-text', x + R + 8, eye - Math.max(12, R * Math.sin(v.a * rad * 0.5) - 4), `${v.a.toFixed(1)}°`, 'start'));
  out.push(line('fig-ink', x, f1(eye), x - 9, f1(eye + stand)), line('fig-ink', x, f1(eye), x + 9, f1(eye + stand)), rect('fig-ink-fill', x - 9, f1(eye - 6), 18, 11, 3));
  out.push(span(x, wx, low + 22, `${v.D} m`), dimText(8, 26, `line down ${v.b.toFixed(1)}°`), inkText(f1(wx + wide / 2 + 8), f1(top - 12), `${n3(r.h)} m`, 'middle'), handle('roof', f1(wx), f1(top)));
  return svgFigure({ height: 392, label: `Instrument ${v.D} m from a building. The line to the roof rises ${v.a} degrees and the line to the foot falls ${v.b} degrees, so the building is ${n3(r.h)} m high.`, body: out.join('') });
}
