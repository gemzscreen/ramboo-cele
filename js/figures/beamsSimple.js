// Simple beams with their cross-sections, welded lap, eccentric footing and
// cable. Exam figures: givens only.
import { BEAM_BOTTOM, GEOMETRY, simplySupportedBeam, uniformLoad } from './beamParts.js';
import { metres as m, sub, svgFigure, dimensionLine, verticalDimension, dimText, inkText, line, rect, ground, loadArrow } from './parts.js';

const { x0, x1 } = GEOMETRY;

export function figSteelBeam({ L, Z, Ix, wL }) {
  const out = [simplySupportedBeam(), uniformLoad({ top: 56, label: `live load ${wL} kN/m`, labelSide: 'left' })];
  out.push(dimensionLine({ y: BEAM_BOTTOM + 58, xs: [x0, x1], above: [], below: `L = ${m(L)} m` }));
  const y = BEAM_BOTTOM + 112; const cx = 130;
  out.push(rect('fig-member', cx - 34, y, 68, 10), rect('fig-member', cx - 4, y + 10, 8, 84), rect('fig-member', cx - 34, y + 94, 68, 10));
  out.push(inkText(200, y + 28, `${sub('Z', 'x')}= ${Z} × 10³ mm³`), inkText(200, y + 58, `${sub('I', 'x')}= ${Ix} × 10⁶ mm⁴`), inkText(200, y + 88, `${sub('F', 'y')}= 248 MPa`));
  return svgFigure({ height: y + 118, label: `Simply supported steel W beam, span ${m(L)} m, with a service live load of ${wL} kN/m. Zx ${Z} thousand mm³, Ix ${Ix} million mm⁴, Fy 248 MPa.`, body: out.join('') });
}

export function figTimberBeam({ b, h, L, w, E }) {
  const out = [simplySupportedBeam(), uniformLoad({ top: 56, label: `w = ${w} kN/m`, labelSide: 'left' })];
  out.push(dimensionLine({ y: BEAM_BOTTOM + 58, xs: [x0, x1], above: [], below: `L = ${m(L)} m` }));
  const k = 0.32; const y = BEAM_BOTTOM + 112; const x = 110;
  out.push(rect('fig-member', x, y, b * k, h * k), dimensionLine({ y: y + h * k + 22, xs: [x, x + b * k], above: [], below: `${b} mm` }), verticalDimension({ x: x + b * k + 22, ys: [y, y + h * k], labels: [`${h} mm`] }));
  out.push(inkText(340, y + (h * k) / 2 + 6, `timber, E = ${E} GPa`));
  return svgFigure({ height: y + h * k + 58, label: `Simply supported timber beam, span ${m(L)} m, under a uniform load of ${w} kN/m. Section ${b} mm wide and ${h} mm deep, modulus of elasticity ${E} GPa.`, body: out.join('') });
}

export function figWeldedLap({ b, t, w, Pu }) {
  const h = b * 0.8; const y = 60; const cy = y + h / 2;
  const out = [rect('fig-wall', 40, y - 30, 250, h + 60), rect('fig-member', 130, y, 340, h), inkText(50, cy + 6, 'gusset')];
  for (const [yy, dir] of [[y, -1], [y + h, 1]]) for (let x = 136; x < 286; x += 10) out.push(line('fig-ink', x, yy, x + 5, yy + 9 * dir));
  out.push(loadArrow(470, cy, 540, cy, `${Pu} kN`, 548, cy + 7), verticalDimension({ x: 330, ys: [y, y + h], labels: [`${b} mm`] }));
  out.push(inkText(40, y + h + 64, `bar ${t} mm thick, ${w} mm fillet weld along each edge`));
  return svgFigure({ height: y + h + 78, label: `Flat bar ${b} mm wide and ${t} mm thick lapped on a gusset plate with a ${w} mm fillet weld along each edge, pulled by a factored load of ${Pu} kN.`, body: out.join('') });
}

export function figEccentricFooting({ B, L, P, M }) {
  const k = 62; const w = L * k; const cx = 180; const left = cx - w / 2; const top = 150; const th = 34;
  const out = [rect('fig-member', cx - 18, top - 66, 36, 66), rect('fig-wall', left, top, w, th), ground(left - 24, left + w + 24, top + th)];
  out.push(loadArrow(cx, 26, cx, top - 67, `P = ${P} kN`, cx + 14, 42));
  out.push(`<path class="fig-load-arc" d="M${cx - 44},${top - 14} A46,46 0 0 1 ${cx - 28},${top - 78}"/>`, `<g class="fig-load"><polygon points="${cx - 18},${top - 86} ${cx - 34},${top - 84} ${cx - 25},${top - 71}"/><text x="${cx - 56}" y="${top - 54}" text-anchor="end">M</text></g>`);
  out.push(dimensionLine({ y: top + th + 34, xs: [left, left + w], above: [], below: `${m(L)} m` }));
  const px = 352; const kp = 48; const py = top + th - B * kp;
  out.push(rect('fig-member', px, py, L * kp, B * kp), rect('fig-wall', px + (L * kp) / 2 - 11, py + (B * kp) / 2 - 11, 22, 22), inkText(px + (L * kp) / 2, py - 12, 'plan', 'middle'));
  out.push(dimensionLine({ y: top + th + 34, xs: [px, px + L * kp], above: [], below: `${m(L)} m` }), verticalDimension({ x: px + L * kp + 16, ys: [py, py + B * kp], labels: [`${m(B)} m`] }));
  out.push(inkText(40, top + th + 94, `M = ${M} kN·m; P and M act at the footing base`));
  return svgFigure({ height: top + th + 108, label: `Rectangular footing ${m(B)} m by ${m(L)} m carrying a vertical load of ${P} kN and a moment of ${M} kN·m in the direction of the ${m(L)} m side.`, body: out.join('') });
}

export function figCable({ L, s, w }) {
  const a = 90; const b = 550; const top = 56; const sag = Math.max(60, (460 * s) / L); const deck = top + sag + 44; const mid = (a + b) / 2;
  const yAt = (x) => top + sag * (1 - ((x - mid) / (mid - a)) ** 2);
  const out = [rect('fig-wall', a - 12, top - 8, 12, deck - top + 60), rect('fig-wall', b, top - 8, 12, deck - top + 60), rect('fig-member', a, deck, b - a, 10)];
  for (let x = a + 46; x < b - 10; x += 46) out.push(line('fig-thin', x, yAt(x), x, deck));
  out.push(`<path class="fig-ink-line" d="M${a},${top} Q${mid},${top + 2 * sag} ${b},${top}"/>`, line('fig-guide', a, top, b, top));
  out.push(verticalDimension({ x: mid + 23, ys: [top, top + sag], labels: [`sag ${m(s)} m`] }));
  out.push(`<g class="fig-load"><text x="${mid}" y="${deck + 38}" text-anchor="middle">w = ${w} kN/m</text></g>`);
  out.push(dimensionLine({ y: deck + 82, xs: [a, b], above: [], below: `L = ${m(L)} m` }));
  return svgFigure({ height: deck + 114, label: `Cable between two towers ${m(L)} m apart with its ends level and a midspan sag of ${m(s)} m, carrying a load of ${w} kN per horizontal metre through hangers.`, body: out.join('') });
}
