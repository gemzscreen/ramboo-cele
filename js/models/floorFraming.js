// Floor beams at the third points of a girder, slab one-way across the beams, beams on both sides of the girder.
//   s  spacing of the beams, m;  B  span of the beams, m;  D, L  service dead and live load, kPa
// Pure function. Factored 1.2D + 1.6L: qu, kPa;  w, kN/m on a beam;  P, kN on the girder from the two beams;  M, largest girder moment, kN.m.
export function floorFraming({ s, B, D, L }) {
  if (!([s, B, D, L].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const qu = 1.2 * D + 1.6 * L; const w = qu * s; const P = w * B; return { qu, w, P, M: P * s };
}
