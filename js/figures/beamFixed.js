// Beams with fixed ends. Exam figures: givens only.
import {
  GEOMETRY, BEAM_BOTTOM, metres as m, fixedWall, rollerAt, pointLoad, uniformLoad, dimensionLine, svgFigure,
} from './beamParts.js';

const { x0, x1, beamTop, beamHeight } = GEOMETRY;
const member = `<rect class="fig-member" x="${x0}" y="${beamTop}" width="${x1 - x0}" height="${beamHeight}"/>`;
const letter = (x, s) => `<text class="fig-letter" x="${x}" y="${beamTop + 14}" text-anchor="middle">${s}</text>`;

export function figBeamPropped({ L, w }) {
  const body = [
    fixedWall(x0, 'left'), member, rollerAt(x1), letter(x0 - 42, 'A'), letter(x1 + 26, 'B'),
    uniformLoad({ top: 56, label: `w = ${w} kN/m`, labelSide: 'right' }),
    dimensionLine({ y: BEAM_BOTTOM + 62, xs: [x0, x1], above: [], below: `L = ${m(L)} m` }),
  ].join('');
  return svgFigure({
    height: BEAM_BOTTOM + 94,
    label: `Beam AB, span ${m(L)} m, fixed to a wall at A and on a roller at B, carrying a uniform load of ${w} kN/m over the whole span.`,
    body,
  });
}

export function figBeamFixedUdlPoint({ L, w, P }) {
  const mid = (x0 + x1) / 2;
  const body = [
    fixedWall(x0, 'left'), fixedWall(x1, 'right'), member,
    uniformLoad({ top: 66, label: `w = ${w} kN/m`, labelSide: 'left' }),
    pointLoad({ x: mid, top: 26, label: `P = ${P} kN`, labelY: 24 }),
    dimensionLine({ y: BEAM_BOTTOM + 72, xs: [x0, mid, x1], above: [`${m(L / 2)} m`, `${m(L / 2)} m`], below: `L = ${m(L)} m` }),
  ].join('');
  return svgFigure({
    height: BEAM_BOTTOM + 104,
    label: `Beam fixed to walls at both ends, clear span ${m(L)} m, carrying a uniform load of ${w} kN/m over the whole span and a ${P} kN downward point load at midspan.`,
    body,
  });
}
