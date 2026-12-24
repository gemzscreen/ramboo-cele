// Tension member of two angles bolted through one leg each, one line of bolts (LRFD).
//   A  area of both angles, mm^2;  t  thickness, e  hole, x  distance from the gusset to the centroid, s  bolt spacing, mm;  n  bolts;  Fy, Fu  MPa
// Pure function. An, net area, Ae, effective net area, mm^2;  U, shear lag factor;  Py, Pr, design strengths, P, the smaller, kN.
export function twinAngleTie({ A, t, e, x, s, n, Fy, Fu }) {
  if (!([A, t, e, x, s, n, Fy, Fu].every((x) => Number.isFinite(x) && x > 0) && n >= 2 && x < s * (n - 1))) throw new RangeError('inputs out of range');
  const An = A - 2 * e * t; const U = 1 - x / (s * (n - 1)); const Ae = U * An; const Py = (0.9 * Fy * A) / 1000; const Pr = (0.75 * Fu * Ae) / 1000; return { An, U, Ae, Py, Pr, P: Math.min(Py, Pr) };
}
