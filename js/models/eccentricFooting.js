// Rigid rectangular footing, load inside the middle third.
//   B  width (m)   L  length in the plane of the moment (m)   P  total vertical load at the base (kN)   M  moment (kN.m)
// Pure function. q = P/A (1 +/- 6e/L).
export function eccentricFooting({ B, L, P, M }) {
  if (![B, L, P, M].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const e = M / P;
  if (e > L / 6) throw new RangeError('resultant outside the middle third');
  const avg = P / (B * L); const bend = (6 * M) / (B * L * L);
  return { e, kern: L / 6, avg, bend, qmax: avg + bend, qmin: avg - bend };
}
