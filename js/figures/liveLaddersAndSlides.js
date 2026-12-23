// Three reservoirs, T section, slip circle, area under a curve, ladder on a wall and a car that brakes, for the Live Figures.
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

// ---------- Three reservoirs ----------
const RS = { y: 330, k: 4.4, jx: 318, jy: 366 };
export const levelAt = (py) => (RS.y - py) / RS.k;
export function figLiveReservoirs(v, r) {
  const { y, k, jx, jy } = RS; const Y = (z) => y - z * k; const tanks = [['A', 40, v.zA, v.DA, r.QA], ['B', 440, v.zB, v.DB, r.QB], ['C', 540, v.zC, v.DC, r.QC]]; const out = [];
  for (const z of [0, 20, 40, 60]) out.push(line('fig-guide', 36, Y(z), 604, Y(z)), dimText(30, Y(z) + 5, `${z}`, 'end'));
  for (const [name, x, z, D, Q] of tanks) {
    const w = 64; const mid = x + w / 2; const top = Y(z); const foot = y + 14; const wide = (2 + D / 60).toFixed(1);
    out.push(rect('fig-water', x, top, w, foot - top), `<path class="fig-ink-line" d="M${x},${Y(64)} V${foot} H${x + w} V${Y(64)}"/>`, line('fig-line-shear', x, top, x + w, top), `<path class="fig-ink-line" stroke-width="${wide}" style="stroke-width:${wide}" d="M${mid},${foot} V${jy + (name === 'C' ? 26 : 0)} H${jx}${name === 'C' ? ` V${jy}` : ''}"/>`, inkText(mid, Y(64) - 10, name, 'middle'));
    const row = jy + (name === 'C' ? 26 : 0); const at = name === 'A' ? 190 : name === 'B' ? 398 : 430; const toJ = Q > 0; const right = name === 'A' ? toJ : !toJ;
    if (Math.abs(Q) > 0.05) out.push(arrowTo('fig-arrow-v', at + (right ? -22 : 22), row, at + (right ? 22 : -22), row));
    out.push(tag('fig-shear-text', name === 'A' ? 190 : name === 'B' ? 398 : 430, name === 'C' ? row + 28 : row - 14, `${n3(Math.abs(Q))} L/s`));
  }
  out.push(line('fig-ink', jx - 7, jy - 4, jx - 7, Y(64)), line('fig-ink', jx + 7, jy - 4, jx + 7, Y(64)), rect('fig-moment', jx - 6, Y(r.HJ), 12, jy - 4 - Y(r.HJ)), tag('fig-moment-text', jx - 16, clamp(Y(r.HJ), 66, y) + 5, `${n3(r.HJ)} m`, 'end'), dot('fig-ink-fill', jx, jy, 6), inkText(jx, Y(64) - 10, 'tube at J', 'middle'), handle('a', 72, Y(v.zA)), handle('b', 472, Y(v.zB)), handle('c', 572, Y(v.zC)));
  return svgFigure({ height: 436, label: `Reservoirs A at ${v.zA} m, B at ${v.zB} m and C at ${v.zC} m joined at J, where water rises to ${n3(r.HJ)} m. Flows toward J in L/s: ${n3(r.QA)}, ${n3(r.QB)} and ${n3(r.QC)}.`, body: out.join('') });
}

// ---------- T section ----------
const TS = { x: 170, y: 40, k: 0.7 };
export const flangeHalf = (px) => (2 * (px - TS.x)) / TS.k;
export const teeDepth = (py) => (py - TS.y) / TS.k;
export function figLiveTee(v, r) {
  const { x, y, k } = TS; const f = (v.bf * k) / 2; const w = (v.bw * k) / 2; const t = y + v.tf * k; const b = y + v.h * k; const na = y + r.yt * k; const sx = 460; const big = Math.max(r.top, r.bottom, 0.001); const ks = 100 / big;
  const out = [area('fig-member', [[x - f, y], [x + f, y], [x + f, t], [x + w, t], [x + w, b], [x - w, b], [x - w, t], [x - f, t]]), line('fig-guide', 20, na, 610, na), dimText(612, na - 8, 'neutral axis', 'end'), line('fig-ink', sx, y, sx, b)];
  if (v.M > 0) out.push(area('fig-moment', [[sx, y], [sx - r.top * ks, y], [sx, na]]), area('fig-shear', [[sx, na], [sx + r.bottom * ks, b], [sx, b]]));
  out.push(tag('fig-moment-text', sx - 40, y - 14, `${n3(r.top)} MPa pushed`), tag('fig-shear-text', sx + 40, b + 26, `${n3(r.bottom)} MPa pulled`), dimText(x, b + 26, `${v.bw} mm`, 'middle'), dimText(x, y - 14, `${v.bf} mm`, 'middle'), handle('flange', x + f, y + (v.tf * k) / 2), handle('depth', x, b));
  return svgFigure({ height: b + 46, label: `T section with a flange ${v.bf} by ${v.tf} mm, a web ${v.bw} mm wide and a depth of ${v.h} mm. The neutral axis is ${n3(r.yt)} mm below the top. Stresses ${n3(r.top)} MPa at the top and ${n3(r.bottom)} MPa at the bottom.`, body: out.join('') });
}

// ---------- Slip circle ----------
const SC = { x: 150, y: 370, k: 14 };
export const centerAt = (px, py) => ({ xc: (px - SC.x) / SC.k, yc: (SC.y - py) / SC.k });
export function figLiveSlip(v, r) {
  const { x, y, k } = SC; const X = (a) => x + a * k; const Y = (z) => y - z * k; const wall = 620; const arc = steps(60, (q) => { const u = (r.end[0] * (1 - Math.cos(Math.PI * q))) / 2; return [X(u), Y(q === 0 ? 0 : q === 1 ? r.end[1] : r.arcAt(u))]; });
  const crest = [X(r.crest), Y(v.H)]; const C = [X(v.xc), Y(v.yc)]; const slides = r.FS < 1; const W = [X(r.worst.xc), Y(r.worst.yc)]; const right = W[0] > C[0] || W[0] < 80; const deep = y + Math.max(34, (r.R - v.yc) * k * (v.xc > 0 ? 1 : 0) + 14); const same = Math.hypot(W[0] - C[0], W[1] - C[1]) < 14;
  const out = [area('fig-soil', [[10, y], [x, y], crest, [wall, crest[1]], [wall, deep], [10, deep]]), poly('fig-line-ink', [[10, y], [x, y], crest, [wall, crest[1]]]), area(slides ? 'fig-moment' : 'fig-shear', [...arc, ...(r.end[0] > r.crest ? [crest] : [])]), line('fig-guide', C[0], C[1], x, y), line('fig-guide', C[0], C[1], X(r.end[0]), Y(r.end[1])),
    same ? '' : dot('fig-dot-moment', W[0], W[1], 6) + tag('fig-moment-text', W[0] + (right ? 16 : -16), W[1] + 5, 'worst', right ? 'start' : 'end'), tag(slides ? 'fig-moment-text' : 'fig-shear-text', 24, 30, `safety ${n3(r.FS)}`, 'start'), dimText(x - 12, y - 12, 'toe', 'end'), handle('center', C[0], C[1])];
  return svgFigure({ height: deep + 10, label: `Slope ${v.H} m high at ${v.b} degrees in clay of ${v.cu} kPa. The circle about the chosen center has a factor of safety of ${n3(r.FS)}, and the worst toe circle ${n3(r.worst.FS)}.`, body: out.join('') });
}

// ---------- Area under a curve ----------
const AU = { x: 50, y: 300, kx: 46, ky: 28 };
export const limitAt = (px) => (px - AU.x) / AU.kx;
export function figLiveArea(v, r) {
  const { x, y, kx, ky } = AU; const X = (a) => x + a * kx; const Y = (f) => y - f * ky; const out = []; const marks = { mid: 'rectangles', trap: 'trapezoids', simpson: 'parabolas' };
  for (let i = 0; i < v.n; i++) { const a = v.a + i * r.h; const m = r.f(a + r.h / 2); const tops = v.rule === 1 ? [[X(a), Y(m)], [X(a + r.h), Y(m)]] : v.rule === 2 ? [[X(a), Y(r.f(a))], [X(a + r.h), Y(r.f(a + r.h))]] : steps(6, (q) => { const s = i % 2 ? a - r.h : a; const t = i % 2 ? 1 + q : q; const [p0, p1, p2] = [r.f(s), r.f(s + r.h), r.f(s + 2 * r.h)]; return [X(a + q * r.h), Y((p0 * (t - 1) * (t - 2)) / 2 - p1 * t * (t - 2) + (p2 * t * (t - 1)) / 2)]; }); out.push(area('fig-shear', [[X(a), y], ...tops, [X(a + r.h), y]])); }
  out.push(line('fig-ink', x, y, 616, y), line('fig-ink', x, y, x, 24), poly('fig-line-moment', steps(120, (q) => [X(12 * q), Y(r.f(12 * q))])), ...[0, 2, 4, 6, 8, 10, 12].map((q) => dimText(X(q), y + 48, `${q}`, 'middle')), tag('fig-moment-text', 604, 34, 'y = 4 + 2 sin x + x/4', 'end'), tag('fig-shear-text', 64, 34, `${v.n} ${Object.values(marks)[v.rule - 1]}`, 'start'), handle('a', X(v.a), y + 12), handle('b', X(v.b), y + 12));
  return svgFigure({ height: y + 60, label: `Curve y = 4 + 2 sin x + x/4 with ${v.n} strips from ${v.a} to ${v.b}. The exact area is ${formatSig(r.exact, 5)}.`, body: out.join('') });
}

// ---------- Ladder on a wall ----------
const LD = { x: 470, y: 392, k: 54 };
export const footAt = (px) => (LD.x - px) / LD.k;
export const personAt = (px, py, v) => { const top = Math.sqrt(36 - v.a * v.a); return ((LD.x - px) / LD.k * -v.a + (LD.y - py) / LD.k * top + v.a * v.a) / 6; };
export function figLiveLadder(v, r) {
  const { x, y, k } = LD; const fx = x - v.a * k; const ty = y - r.top * k; const at = (s) => [fx + ((s * v.a) / 6) * k, y - ((s * r.top) / 6) * k]; const P = at(v.s); const M = at(r.sMax); const slips = r.FS < 1; const push = 14 + Math.min(90, r.H / 7);
  const nx = -r.top / 6; const ny = -v.a / 6; const out = [ground(150, 560, y), rect('fig-wall', x, 24, 20, y - 24), line('fig-line-ink', fx, y, x, ty)];
  for (let i = 1; i < 12; i++) { const c = at(i / 2); out.push(line('fig-thin', c[0] - nx * 5, c[1] - ny * 5, c[0] + nx * 5, c[1] + ny * 5)); }
  out.push(`<g class="fig-compression" stroke-width="3">${line('', P[0], P[1] - 12, P[0], P[1] - 40)}<circle cx="${P[0].toFixed(1)}" cy="${(P[1] - 50).toFixed(1)}" r="9"/></g>`.replace(' class=""', ''), r.sMax < 6 ? dot('fig-dot-moment', M[0], M[1], 6) + tag('fig-moment-text', M[0] + 16, M[1] + 22, 'slips past here', 'start').replace('slips past here', M[0] > 330 ? 'limit' : 'slips past here') : '',
    arrowTo('fig-arrow-v', fx, y + 44, fx, y + 6), arrowTo('fig-arrow-v', fx - 10 - push, y - 8, fx - 10, y - 8), tag('fig-shear-text', fx - 14, y - 22, `${n3(r.H)} N`, 'end'), tag('fig-shear-text', fx + 12, y + 38, `${n3(r.N)} N`, 'start'), arrowTo('fig-arrow-v', x + 26 + push, ty, x + 22, ty), tag('fig-shear-text', x + 28, ty + (ty < 60 ? 28 : -14), `${n3(r.H)} N`, 'start'), tag(slips ? 'fig-moment-text' : 'fig-shear-text', 24, 34, slips ? 'the ladder slips' : 'the ladder holds', 'start'), handle('foot', fx, y), handle('person', P[0], P[1]));
  return svgFigure({ height: y + 56, label: `Ladder 6 m long with its foot ${v.a} m from a smooth wall and a person of ${v.W} N at ${v.s} m along it. The floor must hold ${n3(r.H)} N by friction. Safety against slipping ${n3(r.FS)}.`, body: out.join('') });
}

// ---------- Car that brakes ----------
const CR = { x: 40, y: 190, k: 2.2 };
export const roadAt = (px) => (px - CR.x) / CR.k;
export const speedFor = (px, v) => { const X = Math.max(0, roadAt(px)); const a = 9.81 * (v.f + v.G / 100); return 3.6 * (Math.sqrt((a * v.t) ** 2 + 2 * a * X) - a * v.t); };
export function figLiveStop(v, r) {
  const { x, y, k } = CR; const X = (d) => x + d * k; const hits = r.spare < 0; const end = Math.min(r.stop, v.X); const u = v.V; const a = 9.81 * (v.f + v.G / 100); const speed = (d) => (d <= r.react ? u : 3.6 * Math.sqrt(Math.max(0, (u / 3.6) ** 2 - 2 * a * (d - r.react)))); const base = 356; const kv = 1.1;
  const line1 = steps(80, (q) => [X(q * r.stop), base - speed(q * r.stop) * kv]); const car = (px, cls) => `<g transform="translate(${(px - 44).toFixed(1)} ${y - 26})">${rect(cls, 0, 8, 44, 13, 3)}<path class="${cls}" d="M8,8 L14,-2 H30 L37,8 Z"/><circle class="fig-ink-fill" cx="11" cy="22" r="5"/><circle class="fig-ink-fill" cx="33" cy="22" r="5"/></g>`;
  const out = [line('fig-line-ink', 10, y, 630, y), rect('fig-moment', X(0), y + 4, Math.min(r.react, r.stop) * k, 12), rect('fig-shear', X(r.react), y + 4, r.brake * k, 12), dimText(X(0), y + 40, `reaction ${n3(r.react)} m`), tag('fig-shear-text', clamp(X(r.stop), 330, 620), y + 40, `braking ${n3(r.brake)} m`, 'end'), rect('fig-wall', X(v.X), y - 44, 12, 44), car(X(0) + 4, 'fig-hole-open'), car(X(end), 'fig-member'),
    tag(hits ? 'fig-moment-text' : 'fig-shear-text', 24, 34, hits ? `hits it at ${n3(r.hit)} km/h` : `stops with ${n3(r.spare)} m to spare`, 'start'), dimText(24, 60, `obstacle ${v.X} m ahead`), line('fig-ink', x, base, 620, base), line('fig-ink', x, base, x, base - 110), poly('fig-curve', line1), line('fig-guide', X(v.X), y, X(v.X), base), dimText(x + 10, base + 24, 'speed along the road'), handle('obstacle', X(v.X) + 6, y - 58), handle('stop', X(r.stop), y + 10)];
  return svgFigure({ height: base + 38, label: `Car at ${v.V} km/h that needs ${n3(r.stop)} m to stop, with an obstacle ${v.X} m ahead. ${hits ? `It hits at ${n3(r.hit)} km/h.` : 'It stops in time.'}`, body: out.join('') });
}
