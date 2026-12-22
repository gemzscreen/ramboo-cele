// Square footings. Exam figures: givens only (no critical sections, no soil
// pressure).
import { metres as m, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

// Elevation and plan of a footing under a square column.
export function figFootingShear({ B, c, d, PD, PL }) {
  const k = 200 / B;                       // drawing units per metre
  const cw = (c / 1000) * k; const depth = (d / 1000) * k;
  const cover = 0.1 * k;                   // drawn only; the stem gives d, not the full thickness
  const ex = 140; const top = 170; const base = top + depth + cover;
  const px = 490; const pTop = 58;
  const out = [];

  out.push(rect('fig-member', ex - 100, top, 200, depth + cover));
  out.push(rect('fig-member', ex - cw / 2, top - 74, cw, 74));
  out.push(line('fig-bar', ex - 90, top + depth, ex + 90, top + depth));
  out.push(loadArrow(ex, 30, ex, top - 76));
  out.push(inkText(ex + 24, 36, `dead ${PD} kN`), inkText(ex + 24, 62, `live ${PL} kN`));
  out.push(ground(ex - 124, ex + 100, base));
  out.push(verticalDimension({ x: ex + 116, ys: [top, top + depth], labels: [`d = ${d} mm`] }));

  out.push(rect('fig-member', px - 100, pTop, 200, 200));
  out.push(rect('fig-wall', px - cw / 2, pTop + 100 - cw / 2, cw, cw));
  out.push(dimText(px, pTop + 100 + cw / 2 + 24, `${c} mm square`, 'middle'));
  out.push(dimensionLine({ y: pTop + 220, xs: [px - 100, px + 100], above: [], below: `B = ${m(B)} m` }));
  out.push(inkText(ex, base + 36, 'Elevation', 'middle'), inkText(px, pTop - 16, 'Plan', 'middle'));

  return svgFigure({
    height: pTop + 256,
    label: `Elevation and plan of a square footing ${m(B)} m on a side with a ${c} mm square column at its centre. Effective depth ${d} mm. Column loads: dead ${PD} kN, live ${PL} kN.`,
    body: out.join(''),
  });
}

// Footing below the ground surface, with the soil properties beside it.
export function figFootingBearing({ c, gamma, Df, B }) {
  const k = 75; const cx = 240; const gy = 78;
  const base = gy + Df * k; const half = (B * k) / 2;
  const out = [];
  out.push(rect('fig-soil', 20, gy, 600, Df * k + 74), ground(20, 620, gy));
  out.push(rect('fig-member', cx - 17, gy - 26, 34, base - gy));
  out.push(rect('fig-member', cx - half, base - 26, 2 * half, 26));
  out.push(loadArrow(cx, 6, cx, gy - 28, 'P', cx + 16, 26));
  out.push(verticalDimension({ x: 104, ys: [gy, base], labels: [`${m(Df)} m`], side: 'left' }), line('fig-guide', 104, base, cx - half, base));
  out.push(dimensionLine({ y: base + 24, xs: [cx - half, cx + half], above: [], below: `B = ${m(B)} m, square` }));
  out.push(inkText(440, gy + 38, `c = ${c} kPa`), inkText(440, gy + 66, 'φ = 30°'), inkText(440, gy + 94, `γ = ${gamma} kN/m³`));
  return svgFigure({
    height: base + 76,
    label: `Square footing ${m(B)} m wide with its base ${m(Df)} m below the ground surface. Soil: cohesion ${c} kPa, friction angle 30 degrees, unit weight ${gamma} kN/m³.`,
    body: out.join(''),
  });
}
