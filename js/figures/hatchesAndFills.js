// Exam figures: hatch below compressed air, gate that opens by itself, lever jack, fill on clay, two wall loads, shear box, saturated sample, pipe with a nozzle. Givens only.
import { metres as m, svgFigure, verticalDimension, dimensionLine, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const n = (x) => x.toFixed(1);
const poly = (cls, pts) => `<polygon class="${cls}" points="${pts.map((p) => p.map(n).join(',')).join(' ')}"/>`;
const dot = (x, y, r = 5) => `<circle class="fig-ink-fill" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const flow = (x1, x2, y) => line('fig-ink', x1, y, x2 - 8, y) + poly('fig-ink-fill', [[x2 - 9, y - 5], [x2 - 9, y + 5], [x2, y]]);

export function figHatchUnderAir({ p, d, b, h }) {
  const k = 160 / (d + h); const [x, w] = [380, 90]; const [a, c] = [w + d * k, w + (d + h) * k];
  return svgFigure({ height: 310, label: `Closed tank with air at ${p} kPa above water. A hatch ${m(h)} m high and ${m(b)} m wide has its top edge ${m(d)} m below the water.`,
    body: rect('fig-water', 120, w, x - 120, 190) + line('fig-line-ink', 120, 40, x, 40) + line('fig-line-ink', 120, 40, 120, 280) + line('fig-line-ink', 120, 280, x, 280) + line('fig-line-ink', x, 40, x, n(a)) + line('fig-line-ink', x, n(c), x, 280) + rect('fig-member', x - 5, n(a), 10, n(c - a)) + dot(x, a) + dimText(x - 14, n(a - 6), 'hinge', 'end') + dimText(x - 14, n(c + 4), 'latch', 'end') + inkText(235, 71, `air, ${p} kPa (gauge)`, 'middle') + dimText(190, 200, 'water', 'middle') + verticalDimension({ x: 430, ys: [w, a, c].map(Math.round), labels: [`${m(d)} m`, `${m(h)} m`] }) + dimText(560, 30, `${m(b)} m wide`, 'end') });
}

export function figTippingGate({ h, b, a }) {
  const k = 130 / h; const [x, t] = [310, 120]; const e = t + 130; const s = e - a * k;
  return svgFigure({ height: 300, label: `Gate ${m(h)} m high and ${m(b)} m wide in a wall, on a shaft ${m(a)} m above its bottom edge.`,
    body: rect('fig-water', 60, 60, x - 60, e - 60) + rect('fig-wall', x, 40, 26, t - 40) + rect('fig-member', x + 4, t, 12, 130) + ground(60, 540, e) + dot(x + 10, s, 7) + rect('fig-wall', x + 18, e - 16, 12, 16) + dimText(x + 38, e - 5, 'stop') + dimText(x - 12, n(s + 5), 'shaft', 'end') + dimText(120, 170, 'water', 'middle') + verticalDimension({ x: 500, ys: [t, e], labels: [`${m(h)} m`] }) + verticalDimension({ x: 420, ys: [Math.round(s), e], labels: [`${m(a)} m`] }) + dimText(560, 60, `gate ${m(b)} m wide`, 'end') });
}

export function figLeverJack({ W, D, d, c, L }) {
  return svgFigure({ height: 290, label: `Jack with a load of ${W} kN on a piston of ${D} mm and a pump piston of ${d} mm worked by a lever.`,
    body: rect('fig-water', 60, 130, 130, 66) + rect('fig-water', 340, 150, 30, 46) + rect('fig-water', 60, 196, 310, 24) + line('fig-line-ink', 60, 90, 60, 220) + line('fig-line-ink', 60, 220, 370, 220) + line('fig-line-ink', 370, 110, 370, 220) + line('fig-line-ink', 190, 90, 190, 196) + line('fig-line-ink', 190, 196, 340, 196) + line('fig-line-ink', 340, 110, 340, 196)
      + rect('fig-member', 60, 112, 130, 20) + rect('fig-member', 340, 136, 30, 16) + loadArrow(125, 50, 125, 110) + inkText(140, 72, `${W} kN`) + line('fig-line-ink', 355, 74, 355, 136) + line('fig-line-ink', 290, 74, 550, 74) + dot(355, 74) + poly('fig-ink-fill', [[290, 74], [281, 90], [299, 90]]) + loadArrow(550, 24, 550, 70) + dimText(540, 40, 'hand', 'end') + dimText(125, 250, `${D} mm`, 'middle') + dimText(355, 250, `${d} mm`, 'middle') + dimText(262, 212, 'oil', 'middle')
      + dimText(290, 60, 'pivot', 'middle') + dimText(462, 104, `${c} mm to the pin`, 'middle') + dimText(462, 126, `${L} mm to the hand`, 'middle') });
}

export function figFillOnClay({ H, gc, hf, gf }) {
  const k = Math.min(16, 200 / (H + hf)); const t = 40 + hf * k; const b = t + H * k;
  return svgFigure({ height: Math.round(b + 60), label: `Fill ${m(hf)} m high on ${m(H)} m of clay over dense sand. The water table is at the surface of the clay.`,
    body: rect('fig-wall', 70, 40, 400, n(hf * k)) + rect('fig-member', 70, n(t), 400, n(H * k)) + rect('fig-wall', 70, n(b), 400, 40) + inkText(260, n(40 + (hf * k) / 2 + 6), `fill, ${m(gf)} kN/m³`, 'middle') + inkText(260, n(t + H * k * 0.32 + 5), `clay, ${m(gc)} kN/m³`, 'middle') + line('fig-guide', 70, n(t + (H * k) / 2), 470, n(t + (H * k) / 2)) + dimText(84, n(t + (H * k) / 2 + 20), 'middle of the clay') + dimText(260, n(b + 26), 'dense sand', 'middle') + poly('fig-ink-fill', [[92, t], [85, t - 11], [99, t - 11]]) + verticalDimension({ x: 495, ys: [40, t, b].map(Math.round), labels: [`${m(hf)} m`, `${m(H)} m`] }) });
}

export function figTwoLineLoads({ p, q, s, z }) {
  const k = Math.min(240 / s, 150 / z); const [a, c] = [290 - (s * k) / 2, 290 + (s * k) / 2]; const y = 90 + z * k;
  return svgFigure({ height: Math.round(y + 60), label: `Two walls ${m(s)} m apart with ${p} and ${q} kN/m. Stresses are asked ${m(z)} m below the ground.`,
    body: ground(60, 530, 90) + loadArrow(a, 40, a, 88) + loadArrow(c, 40, c, 88) + inkText(n(a + 14), 28, `A, ${p} kN/m`, 'end') + inkText(n(c - 14), 28, `B, ${q} kN/m`) + line('fig-guide', 60, n(y), 530, n(y)) + dot(a, y) + dot(290, y) + dimensionLine({ y: Math.round(y + 30), xs: [a, c], above: [], below: `${m(s)} m` }) + verticalDimension({ x: 60, ys: [90, Math.round(y)], labels: [`${m(z)} m`] }) });
}

export function figShearBoxCircle({ n: s, t }) {
  return svgFigure({ height: 240, label: `Shear box with sand. Normal stress ${s} kPa, shear stress ${t} kPa at failure.`,
    body: rect('fig-wall', 170, 80, 240, 100) + rect('fig-member', 190, 80, 200, 100) + rect('fig-member', 190, 66, 200, 14) + loadArrow(290, 20, 290, 64) + inkText(304, 40, `${s} kPa`) + line('fig-guide', 150, 130, 430, 130) + flow(80, 166, 106) + poly('fig-ink-fill', [[424, 149], [424, 159], [415, 154]]) + line('fig-ink', 424, 154, 500, 154) + inkText(124, 92, `${t} kPa`, 'middle') + dimText(290, 112, 'dry sand', 'middle') + dimText(290, 212, 'fails along the level plane', 'middle') });
}

export function figSoakedSample({ G, w }) {
  return svgFigure({ height: 220, label: `Saturated clay of ${m(G)} kN/m³ with a water content of ${w}%.`,
    body: rect('fig-water', 200, 40, 130, 60) + rect('fig-member', 200, 100, 130, 80) + inkText(265, 76, 'water', 'middle') + inkText(265, 146, 'solids', 'middle') + dimText(186, 76, 'voids', 'end') + inkText(350, 106, 'saturated') + inkText(350, 128, `${m(G)} kN/m³`) + dimText(265, 206, `water content ${w}%`, 'middle') });
}

export function figNozzleLine({ H, L, D, d }) {
  return svgFigure({ height: 270, label: `Pipe ${L} m long and ${D} mm wide from a reservoir to a nozzle of ${d} mm, ${H} m below the water surface.`,
    body: rect('fig-water', 40, 50, 100, 70) + line('fig-line-ink', 40, 36, 40, 120) + line('fig-line-ink', 40, 120, 128, 120) + line('fig-line-ink', 140, 36, 140, 104) + poly('fig-water', [[132, 104], [140, 104], [420, 204], [420, 220], [128, 118]]) + line('fig-line-ink', 140, 104, 420, 204) + line('fig-line-ink', 128, 120, 420, 220) + poly('fig-member', [[420, 202], [450, 208], [450, 216], [420, 222]]) + flow(454, 530, 212) + dimText(495, 238, 'jet', 'middle') + inkText(300, 124, `${L} m, ${D} mm`) + dimText(436, 190, `${d} mm`, 'middle') + line('fig-guide', 140, 50, 560, 50) + verticalDimension({ x: 550, ys: [50, 212], labels: [`${H} m`], side: 'left' }) });
}
