// Beam that needs compression steel. f'c = 28 MPa, fy = 415 MPa, tension steel kept at a net tensile strain of 0.005. NSCP 2015 Section 422.2.
//   b  width, d  effective depth, dp  depth of the compression steel, mm;  Mu  factored moment, kN m
// Pure function. c, a, mm;  C, concrete force, kN;  M1, design moment without compression steel, kN m;  fs, stress in it, MPa;  Ap, compression steel, A1, tension steel for the concrete, A, all tension steel, mm^2. Displaced concrete neglected.
export function twoSteels({ b, d, dp, Mu }) {
  if (!([b, d, dp, Mu].every((x) => Number.isFinite(x) && x > 0) && dp < d)) throw new RangeError('inputs out of range');
  const c = 0.375 * d; const a = 0.85 * c; const C = (0.85 * 28 * b * a) / 1000; const M1 = (0.9 * C * (d - a / 2)) / 1000; const M2 = Mu / 0.9 - M1 / 0.9; if (!(M2 > 0)) throw new RangeError('no compression steel needed'); const fs = Math.min(415, (600 * (c - dp)) / c); if (!(fs > 0)) throw new RangeError('bars below the neutral axis'); const Ap = (1e6 * M2) / (fs * (d - dp)); const A1 = (1000 * C) / 415; return { c, a, C, M1, M2, fs, Ap, A1, A: A1 + (Ap * fs) / 415 };
}
