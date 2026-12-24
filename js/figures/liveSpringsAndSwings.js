// Curved bar, coil spring, elastic end connections, surge tank, slurry trench, swing fall, for the Live Figures.
import { formatSig } from '../engine/format.js';
import { svgFigure, dimText, inkText, line, rect, ground } from './parts.js';
import { handle, tag, arrowTo } from './liveStructures.js';

const n3 = (v) => formatSig(Math.abs(v) < 0.005 ? 0 : v, 3);
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const area = (cls, list) => `<polygon class="${cls}" points="${pts(list)}"/>`;
const path = (cls, list) => `<polyline class="${cls}" fill="none" points="${pts(list)}"/>`;
const dot = (cls, x, y, r) => `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
const many = (n, f) => [...Array(n + 1)].map((_, i) => f(i / n));
const f1 = (x) => x.toFixed(1);

// ---------- Curved bar ----------
const CB = { x: 90, y: 208, k: 0.66 };
export const curvedInside = (px) => (px - CB.x) / CB.k;
export const curvedOutside = (px, v) => (px - CB.x) / CB.k - v.ri;
export function figLiveCurved(v, r) {
  const { x, y, k } = CB; const arc = (q) => many(50, (t) => [x + q * k * Math.sin(Math.PI * t), y - q * k * Math.cos(Math.PI * t)]); const bad = +r.si.toPrecision(3) > 250; const m = r.R * k; const out = [];
  out.push(area(bad ? 'fig-moment' : 'fig-member', [...arc(r.ro), ...arc(v.ri).reverse()]), dot('fig-ink-fill', x, y, 4), line('fig-guide', x, y, 262, y), arrowTo('fig-load', x, f1(y - m), x, f1(y - m - 24 - v.P * 0.6)), arrowTo('fig-load', x, f1(y + m), x, f1(y + m + 24 + v.P * 0.6)));
  const [gx, w, gy] = [330, 220, 214]; const top = Math.max(r.si, r.line, r.so); const X = (q) => gx + (w * (q - v.ri)) / v.h; const Y = (s) => gy - (130 * s) / top; const S = (q) => (1000 * v.P) / r.A + (r.M * (r.rn - q)) / (r.A * r.e * q); const C = many(80, (t) => [X(v.ri + v.h * t), S(v.ri + v.h * t)]); const lo = (1000 * v.P) / r.A - (r.line - (1000 * v.P) / r.A);
  out.push(area('fig-moment', [[gx, gy], ...C.map(([a, s]) => [a, Y(Math.max(0, s))]), [gx + w, gy]]), area('fig-shear', [[gx, gy], ...C.map(([a, s]) => [a, Y(Math.min(0, s))]), [gx + w, gy]]), line('fig-guide', gx, f1(Y(r.line)), gx + w, f1(Y(lo))), line('fig-dim', gx, gy, gx + w, gy));
  out.push(tag('fig-moment-text', gx - 4, f1(Y(r.si) - 12), n3(r.si), 'start'), tag('fig-shear-text', gx + w, f1(Y(-r.so) + 24), n3(r.so), 'end'), dimText(gx, 378, 'inside'), dimText(gx + w, 378, 'outside', 'end'), dimText(gx + w / 2, 404, 'stress in the bar, MPa', 'middle'), dimText(24, 28, `radius ${v.ri} mm, depth ${v.h} mm`), dimText(578, 28, `load ${v.P} kN`, 'end'), handle('inside', f1(x + v.ri * k), y), handle('outside', f1(x + r.ro * k), y));
  return svgFigure({ height: 420, label: `Half ring with an inside radius of ${v.ri} mm and a depth of ${v.h} mm, pulled open by ${v.P} kN. The tension at the inside is ${n3(r.si)} MPa and the compression at the outside is ${n3(r.so)} MPa.`, body: out.join('') });
}

// ---------- Coil spring ----------
const CO = { x: 170, y: 330, k: 0.9 };
export const coilSide = (px) => (2 * (px - CO.x)) / CO.k;
export function figLiveCoil(v, r) {
  const { x, y, k } = CO; const shut = r.left <= 0; const len = (240 - Math.min(r.y, r.gap)) * k; const w = (v.D * k) / 2; const t = v.d * k; const s = (len - t) / 8; const bad = shut || +r.tau.toPrecision(3) > 600; const out = [];
  for (let i = 0; i < 8; i++) { const b = y - t / 2 - s * i; out.push(line('fig-dim', f1(x + w), f1(b - s / 2), f1(x - w), f1(b - s)), line('fig-ink', f1(x - w), f1(b), f1(x + w), f1(b - s / 2)), dot(bad ? 'fig-moment' : 'fig-member', x - w, b, f1(t / 2)), dot(bad ? 'fig-moment' : 'fig-member', x + w, b - s / 2, f1(t / 2))); }
  out.push(rect('fig-wall', x - 80, f1(y - len - 10), 160, 10), ground(x - 90, x + 90, y), line('fig-guide', x - 100, y - 240 * k, x + 100, y - 240 * k), arrowTo('fig-load', x, f1(y - len - 44 - v.P * 0.008), x, f1(y - len - 12)), inkText(x + 12, f1(y - len - 26), `${v.P} N`));
  const [gx, gy, H] = [430, 300, 190]; const top = Math.max(600, r.tau); const Y = (q) => gy - (H * q) / top; out.push(rect(bad ? 'fig-moment' : 'fig-shear', gx, f1(Y(r.tau)), 60, f1(gy - Y(r.tau))), line('fig-line-moment', gx - 24, f1(Y(600)), gx + 84, f1(Y(600))), line('fig-dim', gx - 30, gy, gx + 90, gy), tag('fig-moment-text', gx - 30, f1(Y(600) + 5), '600', 'end'), shut ? '' : inkText(gx + 30, f1(Y(r.tau) - 10), n3(r.tau), 'middle'), dimText(gx + 30, gy + 26, 'shear stress, MPa', 'middle'));
  out.push(dimText(24, 28, `coils ${v.D} mm, wire ${v.d.toFixed(1)} mm`), tag(shut ? 'fig-moment-text' : 'fig-shear-text', 578, 28, shut ? 'the coils touch' : `${n3(r.y)} mm shorter`, 'end'), handle('side', f1(x + w), y + 26));
  return svgFigure({ height: 378, label: `Coil spring with coils of ${v.D} mm and a wire of ${v.d} mm under ${v.P} N. ${shut ? 'The coils touch.' : `It is ${n3(r.y)} mm shorter, and the shear stress is ${n3(r.tau)} MPa.`}`, body: out.join('') });
}

// ---------- Elastic end connections ----------
const JO = { x: 70, y: 112, k: 38 };
export const jointSpan = (px) => (px - JO.x) / JO.k;
export function figLiveJoints(v, r) {
  const { x, y, k } = JO; const x2 = x + v.L * k; const bad = +r.s.toPrecision(3) > 250; const defl = many(60, (t) => { const s = v.L * t; return [x + s * k, y + 400 * ((v.w * s * (v.L ** 3 - 2 * v.L * s * s + s ** 3)) / (24 * r.EI) - (r.Me * s * (v.L - s)) / (2 * r.EI))]; }); const out = [];
  out.push(rect('fig-shear', x, y - 44, v.L * k, 12), dimText((x + x2) / 2, y - 54, `${v.w} kN/m`, 'middle'), ...[x - 26, x2 + 8].map((a) => rect('fig-wall', f1(a), y - 60, 18, 128)), line('fig-guide', x, y, x2, y), path(bad ? 'fig-line-moment' : 'fig-line-ink', defl), ...[x, x2].map((a) => dot('fig-member', a, y, 8)));
  const g = 256; const c = 66 / r.M; const M = many(80, (t) => [x + v.L * k * t, (v.w * v.L * v.L * t * (1 - t)) / 2 - r.Me]);
  out.push(area('fig-moment', [[x, g], ...M.map(([a, m]) => [a, g + Math.min(m, 0) * c]), [x2, g]]), area('fig-shear', [[x, g], ...M.map(([a, m]) => [a, g + Math.max(m, 0) * c]), [x2, g]]), line('fig-line-ink', x, g, x2, g), tag('fig-moment-text', x + 10, f1(g - r.Me * c - 8), n3(r.Me), 'start'), tag('fig-shear-text', (x + x2) / 2, f1(g + r.Mm * c + 24), n3(r.Mm)));
  out.push(dimText(24, 28, `connections ${v.k} MN·m/rad`), dimText(578, 28, `span ${v.L.toFixed(1)} m`, 'end'), dimText(24, 376, 'moments in kN·m'), dimText(578, 376, `sag ${n3(r.y)} mm`, 'end'), handle('end', f1(x2), y));
  return svgFigure({ height: 392, label: `Beam of ${v.L} m with ${v.w} kN/m and elastic connections of ${v.k} MN·m per radian. The ends carry ${n3(r.Me)} and the middle ${n3(r.Mm)} kN·m. It sags ${n3(r.y)} mm.`, body: out.join('') });
}

// ---------- Surge tank ----------
const SU = { x: 146, y: 170, k: 9 };
export const surgeWall = (px) => (px - SU.x) / SU.k;
export function figLiveSurge(v, r) {
  const { x, y, k } = SU; const x2 = x + v.D * k; const over = +r.z.toPrecision(3) > 8; const top = y - 8 * k; const lev = Math.max(top, y - r.z * k); const b = 268; const out = [];
  out.push(rect('fig-water', 14, y, 66, b - y + 20), rect('fig-water', 80, b, x2 - 80 + 14, 20), rect('fig-water', x, f1(lev), f1(v.D * k), f1(b - lev)), line('fig-line-ink', 80, y - 24, 80, b), line('fig-line-ink', 80, b, x, b), line('fig-line-ink', x, top, x, b), line('fig-line-ink', x2, top, x2, b), line('fig-line-ink', 14, b + 20, x2 + 14, b + 20), rect('fig-wall', x2 + 6, b - 8, 12, 36), line('fig-guide', 14, y, x2, y), line(over ? 'fig-line-moment' : 'fig-line-shear', x, f1(lev), x2, f1(lev)), dimText(47, y + 54, 'lake', 'middle'));
  const [gx, w, s] = [352, 220, Math.min(k, 110 / r.z)]; const Y = (z) => y - z * s; const wave = many(160, (t) => [gx + w * t, Y(r.z * Math.sin((2 * Math.PI * 600 * t) / r.T))]);
  out.push(line('fig-dim', gx, y, gx + w, y), line('fig-line-moment', gx, f1(Y(8)), gx + w, f1(Y(8))), path('fig-line-shear', wave), tag('fig-moment-text', gx + w, 52, 'red: top of the tank', 'end'), dimText(gx + w, y + 130, '600 s', 'end'), dimText(gx, y + 130, '0'), dimText(gx + w / 2, y + 130, 'level in the tank', 'middle'));
  out.push(dimText(24, 28, `tunnel ${v.L} m, ${v.V.toFixed(1)} m/s`), tag(over ? 'fig-moment-text' : 'fig-shear-text', 578, 28, `rise ${n3(r.z)} m`, 'end'), handle('wall', f1(x2), y + 40));
  return svgFigure({ height: 318, label: `Surge tank ${v.D} m in diameter on a tunnel ${v.L} m long. After a sudden stop from ${v.V} m/s the water rises ${n3(r.z)} m above the lake and swings with a period of ${n3(r.T)} s.`, body: out.join('') });
}

// ---------- Slurry trench ----------
const SL = { x: 150, y: 60, k: 15 };
export const slurryBottom = (py) => (py - SL.y) / SL.k;
export function figLiveSlurry(v, r) {
  const { x, y, k } = SL; const b = y + v.H * k; const bad = +r.FS.toPrecision(3) < 1; const out = [];
  out.push(rect('fig-soil', 24, y, 252, 330), rect('fig-water', x - 24, y, 48, f1(v.H * k)), path(bad ? 'fig-line-moment' : 'fig-line-ink', bad ? [[x - 24, y], [x - 8, y + v.H * k * 0.7], [x - 24, b], [x + 24, b], [x + 8, y + v.H * k * 0.7], [x + 24, y]] : [[x - 24, y], [x - 24, b], [x + 24, b], [x + 24, y]]), ground(24, x - 24, y), ground(x + 24, 276, y), dimText(36, y + 316, 'clay'), v.H > r.Hc ? line('fig-guide', 24, f1(y + r.Hc * k), 276, f1(y + r.Hc * k)) : '');
  const [gx, top] = [350, Math.max(17 * v.H - 2 * v.c, v.gs * v.H, 2 * v.c)]; const s = 180 / (top + 2 * v.c); const o = gx + 2 * v.c * s; const z0 = Math.min(v.H, (2 * v.c) / 17); const pc = 17 * v.H - 2 * v.c;
  out.push(line('fig-dim', f1(o), y, f1(o), f1(b)), area('fig-shear', [[o, y], [o + v.gs * v.H * s, b], [o, b]]), pc > 0 ? area('fig-moment', [[o, y + z0 * k], [o + pc * s, b], [o, b]]) : '', path('fig-line-moment', [[o - 2 * v.c * s, y], [o + pc * s, b]]), path('fig-line-shear', [[o, y], [o + v.gs * v.H * s, b]]));
  out.push(tag('fig-moment-text', gx, y - 10, 'clay', 'start'), tag('fig-shear-text', f1(Math.max(gx + 56, o + 6)), y - 10, 'slurry', 'start'), dimText(gx, 414, `bottom: ${n3(pc)} and ${n3(v.gs * v.H)} kPa`), dimText(24, 414, `depth ${v.H.toFixed(1)} m`), dimText(24, 28, `strength ${v.c} kPa`), tag(bad ? 'fig-moment-text' : 'fig-shear-text', 578, 28, bad ? 'the trench closes' : `safety ${n3(r.FS)}`, 'end'), handle('bottom', x, f1(b)));
  return svgFigure({ height: 430, label: `Trench ${v.H} m deep in clay of ${v.c} kPa, full of slurry of ${v.gs} kN/m³. The safety is ${n3(r.FS)}.`, body: out.join('') });
}

// ---------- Swing fall ----------
const FA = { x: 180, y: 62, k: 27 };
export const fallPoint = (px, py) => ({ x: (px - FA.x) / FA.k, h: (py - FA.y) / FA.k });
export function figLiveFall(v, r) {
  const { x, y, k } = FA; const [wx, wy] = [x + v.x * k, y + v.h * k]; const g = y + (v.h + v.f) * k; const hit = r.left < 0; const q = Math.atan2(v.x, v.h); const ly = y + r.L * k; const out = [];
  out.push(rect('fig-wall', x - 60, y - 24, 330, 12), line('fig-line-ink', x, y - 12, x, y), ground(24, 578, f1(g)), path('fig-guide', many(40, (t) => [x + r.L * k * Math.sin(q * (1 - 2 * t)), y + r.L * k * Math.cos(q * (1 - 2 * t))])), line('fig-guide', x, y, x, f1(ly)), line('fig-line-ink', x, y, f1(wx), f1(wy)), line('fig-line-ink', f1(wx), f1(wy - 0.5 * k), f1(wx), f1(wy + 1.5 * k)), dot('fig-ink-fill', wx, wy - 0.6 * k, 6), dot('fig-ink-fill', x, y, 5));
  out.push(line(hit ? 'fig-line-moment' : 'fig-line-shear', x, f1(ly - 0.5 * k), x, f1(Math.min(g, ly + 1.5 * k))), dot(hit ? 'fig-moment' : 'fig-shear', x, ly - 0.6 * k, 6), hit ? '' : arrowTo('fig-arrow-m', x - 8, f1(ly), x - 20 - 9 * r.v, f1(ly)));
  out.push(dimText(24, 28, `${v.x.toFixed(1)} m to the side`), tag(hit ? 'fig-moment-text' : 'fig-shear-text', 578, 28, hit ? 'hits the floor' : `${n3(r.v)} m/s`, 'end'), dimText(400, f1(y + 40), `line ${n3(r.L)} m`), dimText(400, f1(y + 66), `drop ${n3(r.y)} m`), handle('worker', f1(wx), f1(wy)));
  return svgFigure({ height: 384, label: `Worker on a lifeline ${v.x} m to the side of the anchor, which is ${v.h} m above the harness. A slip gives a drop of ${n3(r.y)} m and a speed of ${n3(r.v)} m/s. ${hit ? 'The feet hit the floor.' : `${n3(r.left)} m stay free under the feet.`}`, body: out.join('') });
}
