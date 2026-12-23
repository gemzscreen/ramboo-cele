// Banked curve, retaining wall check, two cost lines, trapezoidal channel, swaying building and spinning tank, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { metres as m, svgFigure, dimText, inkText, line, rect } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const poly = (cls, list) => `<polyline class="${cls}" points="${pts(list)}"/>`;
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

// ---------- Car on a banked curve ----------
const BK = { x: 50, w: 540, top: 150, bar: 46, px: 110, py: 262, len: 420, tilt: 2, fx: 320, fk: 480, fy: 330 };
export const speedAt = (px) => ((px - BK.x) / BK.w) * BK.top;
export const bankAt = (py) => ((BK.py - py) / BK.len / BK.tilt) * 100;
export const gripAt = (px) => (px - BK.fx) / BK.fk;
export function figLiveBank(v, r) {
  const { x, w, top, bar, px, py, len, tilt, fx, fk, fy } = BK; const X = (q) => x + (clamp(q, 0, top) / top) * w; const s = (v.e / 100) * tilt; const a = Math.atan(s); const at = (d, up = 0) => [px + d - up * Math.sin(a), py - d * s - up * Math.cos(a)];
  const holds = r.need <= v.f + 1e-9 && r.need >= -v.f - 1e-9; const c = 210; const deg = (-a * 180) / Math.PI; const [cx, cy] = at(c); const F = (q) => fx + clamp(q, -0.55, 0.55) * fk; const arrow = clamp(r.need * 330, -170, 170);
  const [f1, f2] = [at(c - Math.sign(arrow) * 66, 10), at(c - Math.sign(arrow) * 66 - arrow, 10)];
  const out = [rect('fig-moment', x, bar - 6, w, 12), rect('fig-shear', X(r.low), bar - 6, Math.max(0, X(r.top) - X(r.low)), 12), dimText(x, bar - 18, '0'), dimText(x + w, bar - 18, `${top} km/h`, 'end'), line('fig-ink', X(r.free), bar - 12, X(r.free), bar + 12), dimText(X(r.free), bar + 32, 'no friction needed', X(r.free) < 130 ? 'start' : 'middle'), handle('speed', X(v.V), bar),
    area('fig-soil', [at(0), at(len), [px + len, py + 22], [px, py + 22]]), poly('fig-line-ink', [at(0), at(len)]), line('fig-guide', px, py, px + len, py),
    `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${deg.toFixed(2)})">${rect('fig-member', -46, -46, 92, 32, 6)}${rect('fig-member', -32, -74, 64, 30, 8)}${rect('fig-ink-fill', -42, -18, 18, 18, 3)}${rect('fig-ink-fill', 24, -18, 18, 18, 3)}</g>`,
    Math.abs(arrow) > 4 ? arrowTo(holds ? 'fig-arrow-v' : 'fig-arrow-m', ...f1, ...f2) : '', dimText(px - 14, py + 6, 'inside', 'end'), handle('edge', ...at(len)), tag(holds ? 'fig-shear-text' : 'fig-moment-text', px + 10, py - 128, holds ? 'the car holds the curve' : r.need > 0 ? 'the car slides out' : 'the car slides in', 'start'),
    rect('fig-moment', F(-0.55), fy - 6, 1.1 * fk, 12), rect('fig-shear', F(-v.f), fy - 6, 2 * v.f * fk, 12), line('fig-line-ink', F(r.need), fy - 16, F(r.need), fy + 16), dimText(F(0), fy + 40, 'side friction: needed (black mark), available (blue)', 'middle'), handle('grip', F(v.f), fy)];
  return svgFigure({ height: fy + 54, label: `Car at ${v.V} km/h on a curve of ${v.R} m banked ${v.e}%. It needs a side friction of ${n3(r.need)} and has ${v.f}. ${holds ? 'It holds the curve.' : 'It slides.'}`, body: out.join('') });
}

// ---------- Retaining wall check ----------
const RW = { x: 170, y: 356, k: 46 };
export const wallHeightAt = (py) => (RW.y - py) / RW.k;
export const wallWidthAt = (px) => (px - RW.x) / RW.k;
export function figLiveStability(v, r) {
  const { x, y, k } = RW; const X = (a) => x + a * k; const Y = (a) => y - a * k; const sf = v.T + 0.4; const push = Math.min(110, r.Pa * 0.8); const from = r.qt === 0 ? v.B - r.bear : 0; const to = r.qh === 0 ? r.bear : v.B; const falls = r.qt === null; const scale = Math.min(0.26, 76 / Math.max(1, r.qt, r.qh)); const q = (p) => p * scale;
  const out = [area('fig-soil', [[X(sf), Y(v.H)], [632, Y(v.H)], [632, y], [X(v.B), y], [X(v.B), Y(0.5)], [X(sf), Y(0.5)]]), line('fig-ink', X(sf), Y(v.H), 632, Y(v.H)), area('fig-wall', [[X(0), y], [X(0), Y(0.5)], [X(v.T), Y(0.5)], [X(v.T), Y(v.H)], [X(sf), Y(v.H)], [X(sf), Y(0.5)], [X(v.B), Y(0.5)], [X(v.B), y]]), line('fig-ink', 20, y, X(0), y),
    line('fig-guide', X(v.B), Y(0.5), X(v.B), Y(v.H)), arrowTo('fig-arrow-m', X(v.B) + 14 + push, Y(v.H / 3), X(v.B) + 4, Y(v.H / 3)), tag('fig-moment-text', X(v.B) + 20, Y(v.H / 3) - 16, `${n3(r.Pa)} kN`, 'start'),
    falls ? tag('fig-moment-text', X(v.B / 2), y + 44, 'it turns over') : area('fig-shear', [[X(from), y + 4], [X(to), y + 4], [X(to), y + 4 + q(r.qh)], [X(from), y + 4 + q(r.qt)]]),
    falls ? '' : arrowTo('fig-arrow-v', X(r.x), y + 88, X(r.x), y + 6), falls ? '' : tag('fig-shear-text', X(r.x) + 12, y + 104, `${n3(r.W)} kN`, 'start'), falls ? '' : dimText(X(0) - 12, y + 30, `${n3(r.qt)} kPa`, 'end'), falls ? '' : dimText(X(v.B) + 12, y + 30, `${n3(r.qh)} kPa`),
    handle('top', X(v.T + 0.2), Y(v.H)), handle('heel', X(v.B), Y(0.25)), handle('toe', X(v.T), Y(v.H * 0.5))];
  return svgFigure({ height: y + 122, label: `Cantilever retaining wall ${m(v.H)} m high on a base ${m(v.B)} m wide. ${falls ? 'It turns over.' : `Factor of safety ${n3(r.FSO)} against overturning and ${n3(r.FSS)} against sliding.`}`, body: out.join('') });
}

// ---------- Two cost lines ----------
const CO = { x: 66, y: 300, w: 510, h: 256, n: 2000, c: 800 };
export const unitsAt = (px) => ((px - CO.x) / CO.w) * CO.n;
export const costAt = (py) => ((CO.y - py) / CO.h) * CO.c;
export function figLiveCosts(v, r) {
  const { x, y, w, h, n, c } = CO; const X = (a) => x + (a / n) * w; const Y = (a) => y - (a / c) * h; const end = (F, q) => F + (q * n) / 1000; const E1 = end(v.F1, v.c1); const E2 = end(v.F2, v.c2); const seen = r.even !== null && r.even < n; const E = seen ? v.F1 + (v.c1 * r.even) / 1000 : 0; const gap = Y(E1) - Y(E2); const apart = Math.abs(gap) < 24 ? ((gap >= 0 ? 1 : -1) * (24 - Math.abs(gap))) / 2 : 0;
  const out = [line('fig-dim', x, y, x + w + 20, y), line('fig-dim', x, y, x, y - h - 8), ...[200, 400, 600, 800].map((a) => dimText(x - 10, Y(a) + 6, `${a}`, 'end')), ...[500, 1000, 1500, 2000].map((a) => dimText(X(a), y + 30, `${a}`, 'middle')), dimText(x + 10, y - h - 14, 'thousand pesos a month'),
    seen ? area('fig-moment', [[X(0), Y(v.F1)], [X(0), Y(v.F2)], [X(r.even), Y(E)]]) + area('fig-shear', [[X(r.even), Y(E)], [X(n), Y(E1)], [X(n), Y(E2)]]) : '', poly('fig-line-ink', [[X(0), Y(v.F1)], [X(n), Y(E1)]]), poly('fig-line-shear', [[X(0), Y(v.F2)], [X(n), Y(E2)]]),
    line('fig-guide', X(v.n), y, X(v.n), Y(Math.max(r.A, r.B))), seen ? line('fig-guide', X(r.even), y, X(r.even), Y(E)) + `<circle class="fig-ink-fill" cx="${X(r.even).toFixed(1)}" cy="${Y(E).toFixed(1)}" r="5"/>` : '',
    inkText(X(n) + 18, Y(E1) + 6 + apart, 'A'), inkText(X(n) + 18, Y(E2) + 6 - apart, 'B'), handle('units', X(v.n), y), handle('slopeA', X(n), Y(E1)), handle('slopeB', X(n), Y(E2)), handle('fixA', X(0), Y(v.F1)), handle('fixB', X(0), Y(v.F2))];
  return svgFigure({ height: y + 44, label: `Cost lines of two methods. At ${v.n} units A costs ${n3(r.A)} and B ${n3(r.B)} thousand pesos. ${r.even === null ? 'The lines do not cross.' : `They are equal at ${n3(r.even)} units.`}`, body: out.join('') });
}

// ---------- Trapezoidal channel ----------
const CH = { x: 320, y: 214, k: 38, free: 0.5 };
export const channelDepth = (py) => (CH.y - py) / CH.k;
export const channelBottom = (px) => (2 * (px - CH.x)) / CH.k;
export const channelSide = (px, v) => ((px - CH.x) / CH.k - v.b / 2) / (v.y + CH.free);
export function figLiveChannel(v, r) {
  const { x, y, k, free } = CH; const shape = (b, d) => [[x - (b / 2 + v.z * d) * k, y - d * k], [x - (b / 2) * k, y], [x + (b / 2) * k, y], [x + (b / 2 + v.z * d) * k, y - d * k]]; const top = v.y + free; const q = Math.sqrt(1 + v.z * v.z); const yb = Math.sqrt(r.A / (2 * q - v.z)); const best = shape(2 * yb * (q - v.z), yb);
  const bank = shape(v.b, top); const out = [area('fig-soil', [[6, bank[0][1]], ...bank, [634, bank[3][1]], [634, y + 34], [6, y + 34]]), area('fig-water', shape(v.b, v.y)), poly('fig-line-ink', bank), line('fig-ink', 6, bank[0][1], bank[0][0], bank[0][1]), line('fig-ink', bank[3][0], bank[3][1], 634, bank[3][1]), poly('fig-guide-arc', best), line('fig-line-shear', x - (r.T / 2) * k, y - v.y * k, x + (r.T / 2) * k, y - v.y * k),
    dimText(x - (v.b / 2) * k, y + 26, `b = ${m(v.b)} m`), tag('fig-shear-text', 20, y + 66, `${n3(r.V)} m/s`, 'start'), arrowTo('fig-arrow-v', 130, y + 60, 130 + clamp(r.V * 52, 6, 480), y + 60), handle('surface', x - Math.min(60, (v.b / 2) * k * 0.6), y - v.y * k), handle('corner', x + (v.b / 2) * k, y), handle('side', bank[3][0], bank[3][1])];
  return svgFigure({ height: y + 84, label: `Channel ${m(v.b)} m wide at the bottom with water ${m(v.y)} m deep. It carries ${n3(r.Q)} cubic meters a second at ${n3(r.V)} m/s.`, body: out.join('') });
}

// ---------- Swaying building ----------
const SW = { x: 160, y: 304, h: 220, w: 84, gx: 350, gw: 260, gy: 250, gh: 190, t0: 0.6, t1: 2.5, cap: 350 };
export const groundPeriodAt = (px) => SW.t0 + ((px - SW.gx) / SW.gw) * (SW.t1 - SW.t0);
export function figLiveSway(v, r, solve) {
  const { x, y, h, w, gx, gw, gy, gh, t0, t1, cap } = SW; const s = Math.min(1, 105 / (r.most + 20)); const g = x + r.ug * s; const at = (f) => g + r.u * s * f ** 1.3; const floors = [1, 2, 3, 4, 5].map((i) => i / 5);
  const side = (d, amp) => steps(20, (t) => [g + d + amp * s * t ** 1.3, y - t * h]); const live = (d) => steps(20, (t) => [at(t) + d, y - t * h]); const X = (T) => gx + ((T - t0) / (t1 - t0)) * gw; const Y = (a) => gy - (Math.min(a, cap) / cap) * gh;
  const out = [rect('fig-soil', g - 120, y, 240, 22), line('fig-ink', g - 120, y, g + 120, y), poly('fig-guide-arc', side(w / 2, r.most)), poly('fig-guide-arc', side(-w / 2, -r.most)), poly('fig-line-ink', live(-w / 2)), poly('fig-line-ink', live(w / 2)), ...floors.map((f) => rect('fig-member', at(f) - w / 2 - 5, y - f * h - 5, w + 10, 10)),
    line('fig-guide', x, y + 34, x, y - h - 30), tag('fig-moment-text', x, 34, `sway ${n3(Math.abs(r.u))} mm`), dimText(x, y + 46, `ground ${n3(Math.abs(r.ug))} mm`, 'middle'),
    line('fig-dim', gx, gy, gx + gw, gy), line('fig-dim', gx, gy, gx, gy - gh - 6), poly('fig-line-moment', [...steps(110, (q) => t0 + q * (t1 - t0)), v.Tg, clamp(v.T, t0, t1)].sort((a, b) => a - b).map((T) => [X(T), Y(solve({ ...v, Tg: T }).most)])), line('fig-guide', X(clamp(v.T, t0, t1)), gy, X(clamp(v.T, t0, t1)), gy - gh), dimText(gx, 36, 'largest sway, up to 350 mm'), dimText(gx, gy + 28, `${t0} s`), dimText(gx + gw, gy + 28, `${t1} s`, 'end'), dimText(gx + gw / 2, gy + 54, 'period of the ground', 'middle'), handle('ground', X(v.Tg), Y(r.most))];
  return svgFigure({ height: y + 62, label: `Building with a period of ${v.T} s on ground that moves with a period of ${v.Tg} s. The largest sway is ${n3(r.most)} mm for a ground motion of 20 mm.`, body: out.join('') });
}

// ---------- Spinning tank ----------
const SP = { x: 200, y: 344, k: 330, R: 0.3, H: 0.9, sx: 390, sw: 220, sy: 320, top: 200 };
export const stillAt = (py) => (SP.y - py) / SP.k;
export const spinAt = (px) => ((px - SP.sx) / SP.sw) * SP.top;
export function figLiveSpin(v, r) {
  const { x, y, k, R, H, sx, sw, sy, top } = SP; const Z = (z) => y - z * k; const z = (q) => Math.max(0, r.edge - r.k * (R * R - q * q)); const surface = steps(60, (t) => { const q = -R + 2 * R * t; return [x + q * k, Z(z(q))]; }); const wall = R * k; const full = r.spilled > 0.05;
  const out = [area('fig-water', [[x - wall, y], ...surface, [x + wall, y]]), poly('fig-line-shear', surface), `<path class="fig-ink-line" d="M${x - wall},${Z(H)} V${y} H${x + wall} V${Z(H)}"/>`, line('fig-guide', x, y + 20, x, 20), line('fig-guide', x - wall - 40, Z(v.h), x + wall + 14, Z(v.h)), dimText(x + wall + 12, Z(v.h) + 6, 'at rest'),
    r.dry > 0.003 ? line('fig-line-moment', x - r.dry * k, y, x + r.dry * k, y) : '', full ? tag('fig-moment-text', sx, 60, `${n3(r.spilled)} L spilled`, 'start') : dimText(sx, 60, 'nothing spilled'), r.dry > 0.003 ? tag('fig-moment-text', sx, 94, 'the bottom is bare', 'start') : dimText(sx, 94, `center ${n3(r.mid)} m deep`), tag('fig-shear-text', sx, 128, `wall ${n3(r.edge)} m deep`, 'start'),
    line('fig-dim', sx, sy, sx + sw, sy), dimText(sx, sy - 26, `${v.N} rpm`), dimText(sx, sy + 34, '0'), dimText(sx + sw, sy + 34, `${top}`, 'end'), `<path class="fig-ink-line" d="M${x - 26},${y + 24} a26,8 0 0 0 52,0"/>`, handle('still', x - wall - 40, Z(v.h)), handle('spin', sx + (v.N / top) * sw, sy)];
  return svgFigure({ height: y + 44, label: `Open tank turning at ${v.N} rpm. The water is ${n3(r.edge)} m deep at the wall and ${n3(r.mid)} m at the center. ${full ? `${n3(r.spilled)} liters spilled.` : 'Nothing spilled.'}`, body: out.join('') });
}
