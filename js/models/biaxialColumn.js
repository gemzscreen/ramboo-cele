// Short square tied column with eccentricity in two directions, reciprocal formula of Bresler, fy = 415 MPa, phi = 0.65.
//   b  side, mm;  S  steel, mm^2;  f  concrete, MPa;  X, Y  nominal strengths with one eccentricity, kN;  U  factored load, kN
// Pure function. O, strength without eccentricity, N, with both, Z, strength needed about x for U, kN.
export function biaxialColumn({ b, S, f, X, Y, U }) {
  if (!([b, S, f, X, Y, U].every((x) => Number.isFinite(x) && x > 0) && S < b * b)) throw new RangeError('inputs out of range');
  const O = (0.85 * f * (b * b - S) + 415 * S) / 1000; const N = 1 / (1 / X + 1 / Y - 1 / O); const Z = 1 / (0.65 / U - 1 / Y + 1 / O);
  if (!(N > 0 && Z > 0)) throw new RangeError('strengths out of range');
  return { O, N, Z };
}
