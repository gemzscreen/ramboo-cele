// Exam figures: waxed lump of soil, fill with a water truck, pipe with a valve, impulse wheel, broad-crested weir,
// sewer partly full, wall with rising backfill, triangular gate, pile through a fill, canal and river. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const path = (cls, d) => `<path class="${cls}" fill="none" d="${d}"/>`;
const dot = (x, y, r = 4) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const ring = (cls, x, y, r) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const level = (x1, x2, y) => line('fig-thin', x1, y, x2, y) + poly('fig-ink-fill', [[(x1 + x2) / 2 - 6, y - 10], [(x1 + x2) / 2 + 6, y - 10], [(x1 + x2) / 2, y - 1]]);
const flow = (x1, x2, y) => line('fig-ink', x1, y, x2 - 8, y) + poly('fig-ink-fill', [[x2 - 9, y - 5], [x2 - 9, y + 5], [x2, y]]);

export function figWaxLump({ M, Mw, Mi }) {
  return svgFigure({ height: 270, label: `A lump of soil of ${M} g, sealed in wax to ${Mw} g, hangs in water from a balance that reads ${Mi} g.`,
    body: rect('fig-member', 190, 24, 120, 34) + inkText(250, 46, `${Mi} g`, 'middle') + line('fig-ink', 250, 58, 250, 142) + rect('fig-water', 160, 104, 180, 136) + line('fig-line-ink', 160, 84, 160, 240) + line('fig-line-ink', 340, 84, 340, 240) + line('fig-line-ink', 160, 240, 340, 240) + level(160, 224, 104) + `<ellipse class="fig-hole" cx="250" cy="176" rx="46" ry="34"/>` + `<ellipse class="fig-wall" cx="250" cy="176" rx="38" ry="26"/>` + inkText(250, 181, 'soil', 'middle') + dimText(366, 140, 'wax all round') + line('fig-guide', 292, 160, 360, 138) + dimText(366, 184, `soil ${M} g`) + dimText(366, 208, `with wax ${Mw} g`) + dimText(366, 74, 'balance') });
}

export function figWettingFill({ V, d, w1, w2, T }) {
  return svgFigure({ height: 200, label: `Fill of ${V} cubic meters at ${d} kg per cubic meter dry. A truck of ${m(T)} cubic meters brings water to raise the water content from ${w1} to ${w2} percent.`,
    body: ground(50, 550, 160) + poly('fig-wall', [[250, 160], [290, 116], [510, 116], [550, 160]]) + inkText(400, 146, `${V.toLocaleString('en-US')} m³`, 'middle') + rect('fig-member', 80, 100, 100, 40) + rect('fig-member', 182, 112, 30, 28) + ring('fig-member', 104, 149, 11) + ring('fig-member', 156, 149, 11) + ring('fig-member', 198, 149, 11) + inkText(130, 125, `${T} m³`, 'middle') + dimText(130, 86, 'water truck', 'middle') + dimText(400, 70, `now ${w1}% water, wanted ${w2}%`, 'middle') + dimText(400, 96, `${d.toLocaleString('en-US')} kg/m³ dry`, 'middle') });
}

export function figValvePipe({ D, t, V, L }) {
  const y = 150;
  return svgFigure({ height: 232, label: `Steel pipe ${L} m long, ${D} mm inside and with a wall of ${t} mm, from a reservoir to a valve. The water moves at ${m(V)} m/s.`,
    body: rect('fig-water', 40, 74, 90, 94) + line('fig-line-ink', 40, 56, 40, 168) + line('fig-line-ink', 40, 168, 130, 168) + line('fig-line-ink', 130, 56, 130, y - 12) + level(40, 130, 74) + rect('fig-water', 130, y - 12, 320, 24) + line('fig-line-ink', 130, y - 12, 450, y - 12) + line('fig-line-ink', 130, y + 12, 450, y + 12) + flow(230, 300, y) + dimText(265, y - 24, `${m(V)} m/s`, 'middle') + rect('fig-member', 450, y - 20, 14, 40) + rect('fig-member', 444, y - 32, 26, 10) + inkText(457, y - 42, 'valve', 'middle') + dimensionLine({ y: 196, xs: [130, 450], above: [], below: `${L.toLocaleString('en-US')} m` }) + inkText(400, 60, `${D} mm inside`, 'middle') + dimText(400, 84, `wall ${t} mm`, 'middle') });
}

export function figBucketWheel({ H, d, u, a }) {
  const cx = 330; const cy = 138; const r = 74;
  const cups = Array.from({ length: 12 }, (_, i) => { const q = (i * Math.PI) / 6; return ring('fig-wall', cx + (r + 9) * Math.sin(q), cy + (r + 9) * Math.cos(q), 9); }).join('');
  return svgFigure({ height: 268, label: `A jet ${d} mm in diameter under a head of ${H} m strikes the buckets of a wheel. The buckets move at ${m(u)} m/s and turn the water through ${a} degrees.`,
    body: ring('fig-member', cx, cy, r) + cups + dot(cx, cy, 5) + poly('fig-member', [[60, cy + r - 6], [140, cy + r + 2], [140, cy + r + 16], [60, cy + r + 24]]) + rect('fig-water', 140, n(cy + r + 5), n(cx - 150), 8) + dimText(60, cy + r + 46, `jet ${d} mm`) + dimText(60, cy + r - 18, `head ${H} m`) + flow(cx + 24, cx + 92, cy + r + 40) + inkText(cx + 100, cy + r + 45, `buckets ${m(u)} m/s`) + dimText(cx + r + 34, cy + 5, `water turned ${a}°`) });
}

export function figBroadCrest({ L, H }) {
  const c = 150; const g = 210; const k = 74; const s = c - k;
  return svgFigure({ height: 250, label: `Broad-crested weir. The still water upstream stands ${m(H)} m above the crest, which is ${m(L)} m long across the canal.`,
    body: poly('fig-water', [[50, s], [225, s], [262, c - 49], [400, c - 47], [440, c + 20], [540, c + 34], [540, g], [50, g]]) + rect('fig-wall', 240, c, 160, g - c) + path('fig-ink', `M50,${s} L225,${s} Q250,${s + 6} 262,${c - 49} L400,${c - 47} Q424,${c - 30} 440,${c + 20} L540,${c + 34}`) + ground(50, 540, g) + verticalDimension({ x: 200, ys: [s, c], labels: [`${m(H)} m`], side: 'left' }) + line('fig-guide', 200, c, 240, c) + poly('fig-ink-fill', [[84, s - 10], [96, s - 10], [90, s - 1]]) + dimText(330, c + 34, 'crest', 'middle') + flow(300, 350, c - 24) + dimText(420, 60, `crest ${m(L)} m long,`) + dimText(420, 80, 'across the canal') });
}

export function figSewerPart({ D, y }) {
  const r = 86; const cx = 250; const cy = 118; const yw = cy + r - (2 * r * y) / D; const w = Math.sqrt(Math.max(0, r * r - (yw - cy) ** 2)); const big = y > D / 2 ? 1 : 0;
  return svgFigure({ height: 248, label: `Round sewer ${m(D)} m in diameter with water ${m(y)} m deep.`,
    body: ring('fig-hole', cx, cy, r) + `<path class="fig-water" d="M${n(cx - w)},${n(yw)} A${r},${r} 0 ${big} 0 ${n(cx + w)},${n(yw)} Z"/>` + ring('fig-hole-open', cx, cy, r) + level(n(cx - w) * 1, n(cx + w) * 1, n(yw) * 1) + verticalDimension({ x: cx + r + 28, ys: [yw, cy + r], labels: [`${m(y)} m`] }) + line('fig-guide', n(cx + w), n(yw), cx + r + 28, n(yw)) + line('fig-guide', cx, cy + r, cx + r + 28, cy + r) + verticalDimension({ x: cx - r - 28, ys: [cy - r, cy + r], labels: [`${m(D)} m`], side: 'left' }) });
}

export function figSlopedBackfill({ H, g: unit, f, b }) {
  const top = 110; const foot = 244; const s = Math.tan((b * Math.PI) / 180); const x = 200; const x2 = 440;
  return svgFigure({ height: 284, label: `Wall ${m(H)} m high with a vertical back. Dry sand of ${m(unit)} kN/m³ and ${f} degrees rises behind it at ${b} degrees.`,
    body: poly('fig-wall', [[x, top], [x2, top - (x2 - x) * s], [x2, foot], [x, foot]]) + poly('fig-member', [[x - 26, top], [x, top], [x, foot], [x - 60, foot]]) + line('fig-guide', x, top, x2 + 6, top) + path('fig-thin', `M${x + 90},${top} A90,90 0 0 0 ${n(x + 90 * Math.cos((b * Math.PI) / 180))},${n(top - 90 * Math.sin((b * Math.PI) / 180))}`) + dimText(x + 100, n(top - 100 * Math.tan((b * Math.PI) / 360) + 6), `${b}°`) + ground(100, 460, foot) + verticalDimension({ x: x - 84, ys: [top, foot], labels: [`${m(H)} m`], side: 'left' }) + inkText(330, 178, `${m(unit)} kN/m³`, 'middle') + inkText(330, 204, `φ = ${f}°`, 'middle') });
}

export function figTriangleGate({ b, h, y }) {
  const k = Math.min(150 / (y + h), 170 / b, 60); const s = 40; const cx = 300; const t = s + y * k; const g = t + h * k;
  return svgFigure({ height: Math.round(g + 62), label: `Vertical triangular gate with its point ${m(y)} m below the water surface. It is ${m(h)} m high with a base of ${m(b)} m, hinged along the base.`,
    body: rect('fig-water', 130, s, 340, n(g - s + 14)) + level(130, 230, s) + poly('fig-member', [[cx, t], [cx + (b * k) / 2, g], [cx - (b * k) / 2, g]]) + line('fig-line-ink', n(cx - (b * k) / 2 - 8), n(g), n(cx + (b * k) / 2 + 8), n(g)) + dimText(n(cx + (b * k) / 2 + 14), n(g + 5), 'hinge') + dot(cx, t, 5) + dimText(cx + 14, n(t + 1), 'latch') + verticalDimension({ x: 110, ys: [s, t, g], labels: [`${m(y)} m`, `${m(h)} m`], side: 'left' }) + line('fig-guide', 110, n(t), n(cx - 6), n(t)) + dimensionLine({ y: Math.round(g + 30), xs: [cx - (b * k) / 2, cx + (b * k) / 2], above: [], below: `${m(b)} m` }) });
}

export function figDragPile({ d, H, g: unit, L, c }) {
  const s = 56; const k = 190 / (H + L); const y1 = s + H * k; const y2 = y1 + L * k; const cx = 260;
  return svgFigure({ height: Math.round(y2 + 40), label: `Round pile ${m(d)} m in diameter through ${m(H)} m of settling fill of ${m(unit)} kN/m³ and ${m(L)} m into clay with a strength of ${c} kPa.`,
    body: rect('fig-hole', 110, s, 300, n(y1 - s)) + rect('fig-wall', 110, n(y1), 300, n(y2 + 24 - y1)) + line('fig-line-ink', 110, s, 410, s) + rect('fig-member', cx - 10, s - 14, 20, n(y2 - s + 14)) + loadArrow(cx, 4, cx, s - 18, 'load', cx + 14, 24) + verticalDimension({ x: 90, ys: [s, y1, y2], labels: [`${m(H)} m`, `${m(L)} m`], side: 'left' }) + line('fig-guide', 90, n(y2), cx - 10, n(y2)) + inkText(426, n((s + y1) / 2 + 5), `fill ${m(unit)} kN/m³`) + inkText(426, n((y1 + y2) / 2 + 5), `clay ${c} kPa`) + dimText(cx + 18, n(y2 - 8), `${m(d)} m round`) });
}

export function figCanalRiver({ b, L, h }) {
  const y0 = 60; const y1 = 104; const a = 142; const z = 190;
  return svgFigure({ height: 256, label: `A canal and a river ${L} m apart with ${m(h)} m between their water levels, joined by a level layer of sand ${m(b)} m thick between layers of clay.`,
    body: rect('fig-hole', 130, 44, 300, a - 44) + rect('fig-water', 50, y0, 80, z - y0) + rect('fig-water', 430, y1, 90, z - y1) + rect('fig-wall', 130, a, 300, z - a) + rect('fig-hole', 50, z, 470, 24) + line('fig-line-ink', 130, 44, 430, 44) + line('fig-line-ink', 130, 44, 130, a) + line('fig-line-ink', 430, 44, 430, a) + line('fig-line-ink', 50, z, 520, z) + level(50, 130, y0) + level(430, 520, y1) + line('fig-guide', 130, y0, 548, y0) + verticalDimension({ x: 544, ys: [y0, y1], labels: [`${m(h)} m`] }) + inkText(90, 118, 'canal', 'middle') + inkText(475, 134, 'river', 'middle') + inkText(280, 96, 'clay', 'middle') + dimText(280, 206, 'clay', 'middle') + inkText(200, 171, 'sand', 'middle') + flow(250, 320, 166) + verticalDimension({ x: 396, ys: [a, z], labels: [`${m(b)} m`], side: 'left' }) + dimensionLine({ y: 232, xs: [130, 430], above: [], below: `${L} m` }) });
}
