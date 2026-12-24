// Exam figures: sector gate, oil over water, gate on three beams, clay below a lake, fill on soft clay, swelling clay, short pipe with fittings, hinged pole. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const dot = (x, y, r = 5) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const level = (x, y) => poly('fig-ink-fill', [[x, y], [x - 7, y - 11], [x + 7, y - 11]]);

export function figSectorGate({ R, q, b }) {
  const k = 290; const t = (q * Math.PI) / 180; const [cx, cy] = [440, 60]; const at = (a, r = k) => [cx - r * Math.cos(a), cy + r * Math.sin(a)]; const [sx, sy] = at(t);
  const arc = Array.from({ length: 21 }, (_, i) => at((t * i) / 20)); const mid = at(t * 0.45, k * 0.55); const lab = at(t / 2, 78);
  return svgFigure({ height: Math.round(sy + 60), label: `Sector gate with a radius of ${m(R)} m. The radius to the sill is ${q}° below the level line through the hinge and the water surface.`,
    body: poly('fig-water', [[50, cy], ...arc, [50, sy]]) + `<polyline class="fig-line-ink" points="${arc.map((p) => p.map(n).join(',')).join(' ')}"/>` + line('fig-ink', cx, cy, n(sx), n(sy)) + line('fig-guide', 150, cy, cx, cy) + ground(50, 540, Math.round(sy)) + dot(cx, cy, 7) + level(90, cy) + dimText(cx + 14, cy + 5, 'hinge') + inkText(n(mid[0] + 80), n(sy * 0.55 + 60), `${m(R)} m`) + dimText(n(lab[0] - 4), n(lab[1] + 5), `${q}°`, 'end') + dimText(76, cy + 50, 'water') + dimText(550, n(sy + 40), `gate ${m(b)} m wide`, 'end') });
}

export function figOilOverWaterWall({ a, s, c, b }) {
  const k = 190 / (a + c); const y = 50 + a * k;
  return svgFigure({ height: 290, label: `Tank with ${m(a)} m of oil on ${m(c)} m of water. The wall is ${m(b)} m long.`,
    body: rect('fig-member', 120, 50, 260, n(a * k)) + rect('fig-water', 120, n(y), 260, n(c * k)) + line('fig-line-ink', 120, 34, 120, 240) + line('fig-line-ink', 120, 240, 380, 240) + line('fig-line-ink', 380, 34, 380, 240) + level(160, 50) + inkText(250, n(50 + (a * k) / 2 + 6), `oil, specific gravity ${s}`, 'middle') + inkText(250, n(y + (c * k) / 2 + 6), 'water', 'middle') + verticalDimension({ x: 420, ys: [50, Math.round(y), 240], labels: [`${m(a)} m`, `${m(c)} m`] }) + dimText(380, 268, `wall ${m(b)} m long`, 'middle') });
}

export function figThreeBeamGate({ H, b }) {
  const beam = (y) => rect('fig-member', 312, y - 9, 34, 18); const ys = [40 + 200 * 0.385, 40 + 200 * 0.704, 40 + 200 * 0.911];
  return svgFigure({ height: 290, label: `Upright gate ${m(H)} m high and ${m(b)} m wide on three level beams, with water at its top edge.`,
    body: rect('fig-water', 60, 40, 240, 200) + rect('fig-wall', 300, 34, 12, 206) + ys.map(beam).join('') + ground(60, 540, 240) + level(100, 40) + dimText(180, 146, 'water', 'middle') + dimText(360, n(ys[0] + 5), 'beam 1') + dimText(360, n(ys[1] + 5), 'beam 2') + dimText(360, n(ys[2] + 5), 'beam 3') + verticalDimension({ x: 470, ys: [40, 240], labels: [`${m(H)} m`] }) + dimText(300, 276, `gate ${m(b)} m wide`, 'middle') });
}

export function figLakeClay({ d, G, z, a }) {
  const k = 200 / (d + z); const y = 40 + d * k; const p = y + z * k;
  return svgFigure({ height: 310, label: `Lake ${m(d)} m deep over clay. The point is ${m(z)} m below the bed. Later the water table lies ${m(a)} m below the bed.`,
    body: rect('fig-water', 60, 40, 360, n(d * k)) + rect('fig-member', 60, n(y), 360, n(280 - y)) + level(100, 40) + inkText(240, n(40 + (d * k) / 2 + 6), 'lake', 'middle') + inkText(150, n((y + p) / 2 + 26), `clay, ${m(G)} kN/m³`, 'middle') + line('fig-guide', 210, n(y + a * k), 420, n(y + a * k)) + dimText(414, n(y + a * k + 19), 'water table later', 'end') + dot(330, p) + dimText(344, n(p + 5), 'point') + verticalDimension({ x: 450, ys: [40, Math.round(y), Math.round(p)], labels: [`${m(d)} m`, `${m(z)} m`] }) + dimText(60, 304, `later depth of the water table: ${m(a)} m below the bed`) });
}

export function figSoftClayFill({ G, z, PI, gf }) {
  return svgFigure({ height: 290, label: `Wide fill of ${m(gf)} kN/m³ on soft clay of ${m(G)} kN/m³. The strength is taken ${m(z)} m below the ground.`,
    body: poly('fig-wall', [[60, 90], [100, 40], [420, 40], [460, 90]]) + rect('fig-member', 40, 90, 440, 180) + inkText(260, 71, `fill, ${m(gf)} kN/m³`, 'middle') + level(470, 90) + inkText(200, 134, `clay, ${m(G)} kN/m³`, 'middle') + dimText(200, 158, `plasticity index ${PI}%`, 'middle') + dot(260, 220) + verticalDimension({ x: 500, ys: [90, 220], labels: [`${m(z)} m`] }) + line('fig-guide', 260, 220, 500, 220) });
}

export function figSwellClay({ Gs, w1, w2 }) {
  const f = 66; const box = (x, w, t) => rect('fig-water', x, n(190 - f - w * 1.78), 110, n(w * 1.78)) + rect('fig-member', x, 190 - f, 110, f) + inkText(x + 55, 190 - f / 2 + 6, 'solids', 'middle') + inkText(x + 55, n(190 - f - w * 0.89 + 6), 'water', 'middle') + dimText(x + 55, 214, t, 'middle') + inkText(x + 55, 238, `${w}% water`, 'middle');
  return svgFigure({ height: 280, label: `Saturated clay with ${w1}% of water before and ${w2}% after swelling. Specific gravity of the solids ${Gs}.`,
    body: box(120, w1, 'before') + box(350, w2, 'after') + line('fig-line-ink', 252, 150, 322, 150) + poly('fig-ink-fill', [[320, 145], [320, 155], [330, 150]]) + dimText(290, 268, `specific gravity of the solids ${Gs}`, 'middle') });
}

export function figFittingLosses({ H, L, D, kv, kb }) {
  return svgFigure({ height: 300, label: `Two tanks whose water levels differ by ${m(H)} m, joined by a pipe ${L} m long and ${D} mm wide with two bends and a valve.`,
    body: rect('fig-water', 40, 50, 110, 80) + line('fig-line-ink', 40, 34, 40, 130) + line('fig-line-ink', 40, 130, 150, 130) + line('fig-line-ink', 150, 34, 150, 130) + rect('fig-water', 440, 150, 110, 90) + line('fig-line-ink', 440, 134, 440, 240) + line('fig-line-ink', 440, 240, 550, 240) + line('fig-line-ink', 550, 134, 550, 240)
      + rect('fig-water', 150, 104, 100, 14) + rect('fig-water', 236, 104, 14, 114) + rect('fig-water', 236, 204, 204, 14) + line('fig-ink', 150, 104, 250, 104) + line('fig-ink', 150, 118, 236, 118) + line('fig-ink', 250, 104, 250, 204) + line('fig-ink', 236, 118, 236, 218) + line('fig-ink', 250, 204, 440, 204) + line('fig-ink', 236, 218, 440, 218)
      + poly('fig-ink-fill', [[332, 198], [332, 224], [350, 211]]) + poly('fig-ink-fill', [[368, 198], [368, 224], [350, 211]]) + dimText(350, 188, `valve, ${m(kv)}`, 'middle') + dimText(262, 134, `bend, ${m(kb)}`) + dimText(224, 236, `bend, ${m(kb)}`, 'end') + inkText(300, 262, `pipe ${L} m, ${D} mm`, 'middle') + line('fig-guide', 150, 50, 420, 50) + verticalDimension({ x: 410, ys: [50, 150], labels: [`${m(H)} m`], side: 'left' }) + line('fig-guide', 400, 150, 440, 150) });
}

export function figHingedPole({ L, h, s, A }) {
  const k = 330 / L; const t = Math.asin(h / (L * Math.sqrt(s))); const [x, y] = [110, 270]; const top = y - h * k; const [ex, ey] = [x + 330 * Math.cos(t), y - 330 * Math.sin(t)]; const o = Math.max(0, 34 - ey); const [sx, sy] = [6 * Math.sin(t), 6 * Math.cos(t)];
  return svgFigure({ height: Math.round(y + o + 40), label: `Pole ${m(L)} m long hinged at the bed of a pond ${m(h)} m deep.`,
    body: rect('fig-water', 50, n(top + o), 440, n(h * k)) + ground(50, 540, Math.round(y + o)) + poly('fig-member', [[x - sx, y + o - sy], [ex - sx, ey + o - sy], [ex + sx, ey + o + sy], [x + sx, y + o + sy]]) + dot(x, y + o, 6) + level(80, top + o) + dimText(x - 4, n(y + o + 28), 'hinge', 'middle') + dimText(368, n(y + o - 12), `area ${A} cm², specific gravity ${s}`, 'middle') + inkText(n(ex + 14), n(ey + o + 6), `${m(L)} m long`) + verticalDimension({ x: 500, ys: [Math.round(top + o), Math.round(y + o)], labels: [`${m(h)} m`] }) });
}
