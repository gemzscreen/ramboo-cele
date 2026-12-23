// Exam figures: raft in clay, pile in sand, inclining test, fire hose nozzle, full tank on a truck, penetration test,
// extra fill on clay, round and ring loads, cut in clay and viscometer. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const water = (x1, x2, y) => line('fig-shear', x1, y, x2, y) + line('fig-shear', (x1 + x2) / 2 - 9, y + 6, (x1 + x2) / 2 + 9, y + 6);

export function figFloatingRaft({ Q, B, L, D, y: g, c }) {
  const y = 120; const h = 24 + D * 16;
  return svgFigure({ height: 300, label: `Building of ${Q} kN on a raft ${B} by ${L} m, ${m(D)} m deep in clay of ${g} kN/m³ with a strength of ${c} kPa.`,
    body: rect('fig-soil', 30, y, 540, 150) + ground(30, 140, y) + ground(400, 570, y) + rect('fig-hole', 140, y - 1, 260, h) + rect('fig-member', 146, 40, 248, y - 40 + h - 14) + rect('fig-wall', 140, y + h - 14, 260, 14) + [66, 92].map((q) => line('fig-ink', 146, q, 394, q)).join('') + inkText(270, 28, `${Q} kN with the raft`, 'middle') + verticalDimension({ x: 424, ys: [y, y + h], labels: [`${m(D)} m`] }) + inkText(270, 236, `raft ${B} m × ${L} m`, 'middle') + inkText(270, 262, `clay ${g} kN/m³, strength ${c} kPa`, 'middle') });
}

export function figPileInSand({ b, L, zc, y: g }) {
  const y = 50; const e = 270; const c = y + ((e - y) * zc) / L; const px = 380;
  return svgFigure({ height: 316, label: `Square pile ${m(b)} m on a side driven ${L} m into dry sand of ${g} kN/m³. The overburden pressure stops growing at ${zc} m.`,
    body: rect('fig-soil', 30, y, 540, 246) + ground(30, 570, y) + rect('fig-member', 170, y - 22, 26, e - y + 22) + verticalDimension({ x: 134, ys: [y, e], labels: [`${L} m`], side: 'left' }) + inkText(214, y - 14, `${m(b)} m square`) + line('fig-ink', px, y, px, e) + path('fig-line-shear', `M${px},${y} L${px + 90},${n(c)} V${e}`) + line('fig-guide', 200, n(c), px + 90, n(c)) + verticalDimension({ x: px - 24, ys: [y, c], labels: [`${zc} m`], side: 'left' }) + dimText(px + 8, y - 14, 'pressure that counts') + inkText(214, e + 6, `sand ${g} kN/m³`) });
}

export function figIncliningTest({ B, d, w, x, q }) {
  const cx = 300; const cy = 150; const W = 320; const h = 110; const a = -4 * Math.PI / 180; const P = (u, v) => [cx + u * Math.cos(a) + v * Math.sin(a), cy - u * Math.sin(a) + v * Math.cos(a)];
  const box = (u, v, bw, bh, cls) => poly(cls, [P(u, v), P(u + bw, v), P(u + bw, v + bh), P(u, v + bh)]);
  return svgFigure({ height: 272, label: `Barge ${B} m wide with a draft of ${m(d)} m heels ${m(q)} degrees after a weight of ${w} kN is moved ${m(x)} m across its deck.`,
    body: rect('fig-water', 30, cy, 540, 96) + box(-W / 2, -46, W, h, 'fig-member') + box(94, -72, 36, 26, 'fig-wall') + box(-36, -72, 36, 26, 'fig-hole-open') + water(40, 120, cy) + line('fig-line-shear', 30, cy, 138, cy) + line('fig-line-shear', 462, cy, 570, cy) + dimText(n(P(38, -90)[0]), n(P(38, -90)[1]), `moved ${m(x)} m`, 'middle') + inkText(n(P(142, -62)[0]), n(P(142, -62)[1]), `${w} kN`) + inkText(cx, cy + 40, `${B} m wide, draft ${m(d)} m`, 'middle') + inkText(cx, 262, `heel ${m(q)}°, drawn larger`, 'middle') });
}

export function figHoseNozzle({ D, d, Q }) {
  const y = 90;
  return svgFigure({ height: 196, label: `Fire hose ${D} mm in diameter with a nozzle of ${d} mm that throws ${Q} liters of water a second.`,
    body: poly('fig-water', [[30, y - 30], [280, y - 30], [420, y - 10], [560, y - 10], [560, y + 10], [420, y + 10], [280, y + 30], [30, y + 30]]) + path('fig-ink-line', `M30,${y - 30} H280 L420,${y - 10}`) + path('fig-ink-line', `M30,${y + 30} H280 L420,${y + 10}`) + rect('fig-wall', 252, y - 42, 12, 84) + rect('fig-wall', 266, y - 42, 12, 84) + loadArrow(80, y, 160, y) + inkText(174, y + 6, `${Q} L/s`) + dimText(130, y + 62, `hose ${D} mm`, 'middle') + dimText(420, y + 62, `tip ${d} mm`, 'middle') + dimText(266, y - 54, 'coupling', 'middle') + dimText(500, y - 24, 'open air', 'middle') });
}

export function figFullTruckTank({ L, H, b, G, a }) {
  const x = 90; const y = 60; const W = 380; const h = 110;
  return svgFigure({ height: 278, label: `Closed tank ${L} m long, ${m(H)} m high and ${m(b)} m wide, full of liquid, on a truck that speeds up at ${m(a)} m/s². A small hole is at the top of the front end.`,
    body: rect('fig-water', x, y, W, h) + rect('fig-hole-open', x, y, W, h) + rect('fig-hole', x + W - 14, y - 6, 8, 10) + dimText(x + W - 10, y - 14, 'small hole', 'middle') + poly('fig-member', [[x + W + 6, y + 40], [x + W + 50, y + 40], [x + W + 72, y + 76], [x + W + 72, y + h + 14], [x + W + 6, y + h + 14]]) + rect('fig-wall', x - 10, y + h, W + 82, 14) + [x + 50, x + 100, x + W + 40].map((q) => ring('fig-wall', q, y + h + 26, 16)).join('') + ground(30, 590, y + h + 42) + loadArrow(x + 130, 28, x + 230, 28, `${m(a)} m/s²`, x + 120, 34, 'end')
      + inkText(x + W / 2, y + 50, `specific gravity ${m(G)}`, 'middle') + inkText(x + W / 2, y + 80, `${m(b)} m wide`, 'middle') + verticalDimension({ x: x - 24, ys: [y, y + h], labels: [`${m(H)} m`], side: 'left' }) + dimensionLine({ y: y + h + 70, xs: [x, x + W], above: [], below: `${L} m` }) });
}

export function figBlowCount({ N, z, zw, yt, ys }) {
  const y = 86; const k = 180 / z; const w = y + zw * k;
  return svgFigure({ height: 300, label: `Penetration test at ${m(z)} m in sand, with the water table at ${m(zw)} m. ${N} blows.`,
    body: rect('fig-soil', 30, y, 540, 204) + ground(30, 570, y) + rect('fig-water', 30, n(w), 540, n(290 - w)) + water(40, 140, w) + rect('fig-member', 248, 28, 10, y + 180 - 28) + rect('fig-wall', 234, 14, 38, 26) + rect('fig-wall', 244, y + 160, 18, 30) + inkText(284, 34, 'hammer') + inkText(278, y + 184, `N = ${N}`) + verticalDimension({ x: 216, ys: [y, y + 180], labels: [`${m(z)} m`], side: 'left' }) + verticalDimension({ x: 420, ys: [y, w], labels: [`${m(zw)} m`] }) + dimText(300, n((y + w) / 2 + 6), `${yt} kN/m³`) + dimText(300, n(w + 34), `${ys} kN/m³`) });
}

export function figExtraFill({ H, p, x }) {
  return svgFigure({ height: 292, label: `Clay ${H} m thick between two layers of sand, under a permanent fill of ${p} kPa and an extra fill of ${x} kPa.`,
    body: poly('fig-wall', [[110, 60], [490, 60], [516, 100], [84, 100]]) + poly('fig-guide', [[136, 20], [464, 20], [490, 60], [110, 60]]).replace('/>', ' fill="none"/>') + rect('fig-soil', 30, 100, 540, 40) + rect('fig-member', 30, 140, 540, 96) + rect('fig-soil', 30, 236, 540, 40) + inkText(300, 46, `extra fill ${x} kPa, taken away later`, 'middle') + inkText(300, 87, `permanent fill ${p} kPa`, 'middle') + inkText(60, 127, 'sand') + inkText(60, 263, 'sand') + inkText(60, 194, 'clay') + verticalDimension({ x: 470, ys: [140, 236], labels: [`${H} m`] }) });
}

export function figRoundLoad({ q, R, Ri, z }) {
  const circ = (cx, hole) => { const name = hole ? 'B' : 'A'; const y = 84; const r = 96; const i = (r * Ri) / R; const load = (a, b) => rect('fig-wall', n(cx + a), y - 14, n(b - a), 14); return ground(cx - 124, cx + 124, y) + (hole ? load(-r, -i) + load(i, r) : load(-r, r)) + line('fig-guide', cx, y - 14, cx, y + 110) + dot(cx, y + 110) + inkText(cx - 22, y + 116, name, 'middle') + verticalDimension({ x: cx + 26, ys: [y, y + 110], labels: [`${m(z)} m`] }) + dimensionLine({ y: 40, xs: [cx, cx + r], above: [`${m(R)} m`] }) + (hole ? dimensionLine({ y: 56, xs: [cx - i, cx], above: [] }) + dimText(n(cx - i - 8), 52, `${m(Ri)} m`, 'end') : ''); };
  return svgFigure({ height: 250, label: `Round tank with a radius of ${m(R)} m and a ring with a hole of ${m(Ri)} m in radius, both with ${q} kPa on the ground.`,
    body: circ(150, false) + circ(440, true) + inkText(150, 232, `full circle, ${q} kPa`, 'middle') + inkText(440, 232, `ring, ${q} kPa`, 'middle') });
}

export function figClayCutNumber({ H, c, y: g, m: num }) {
  return svgFigure({ height: 276, label: `Cut ${m(H)} m high in clay with a strength of ${c} kPa and a unit weight of ${g} kN/m³. Its stability number is ${num}.`,
    body: poly('fig-soil', [[30, 60], [330, 60], [420, 220], [580, 220], [580, 254], [30, 254]]) + path('fig-ink-line', 'M30,60 H330 L420,220 H580') + path('fig-guide', 'M420,220 Q250,214 210,60') + verticalDimension({ x: 470, ys: [60, 220], labels: [`${m(H)} m`] }) + line('fig-guide', 330, 60, 480, 60) + inkText(48, 110, `clay ${g} kN/m³`) + inkText(48, 142, `strength ${c} kPa`) + inkText(48, 174, `m = ${num}`) });
}

export function figCupViscometer({ D, h, t, n: rpm, T }) {
  const x = 180; const y = 90;
  return svgFigure({ height: 300, label: `Cylinder ${D} mm in diameter turning at ${rpm} rev/min in a fixed cup with a gap of ${m(t)} mm filled with oil to a height of ${h} mm. Torque ${m(T)} N·m.`,
    body: rect('fig-water', x - 84, y + 30, 168, 140) + path('fig-ink-line', `M${x - 84},${y - 6} V${y + 170} H${x + 84} V${y - 6}`) + rect('fig-member', x - 68, y, 136, 152) + line('fig-line-ink', x, 30, x, y) + path('fig-line-moment', `M${x - 34},56 Q${x},76 ${x + 34},56`) + verticalDimension({ x: x + 108, ys: [y + 30, y + 152], labels: [`${h} mm`] }) + inkText(x, y + 88, `${D} mm`, 'middle')
      + inkText(370, 84, `${rpm} rev/min`) + inkText(370, 118, `torque ${m(T)} N·m`) + inkText(370, 152, `gap ${m(t)} mm`) + inkText(370, 186, 'oil in the gap') });
}
