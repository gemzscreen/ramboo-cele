// Strength of a soil from two drained triaxial tests.
//   s1, d1  cell pressure and added axial stress at failure in the first test, kPa;  s2, d2  second test;  s3  cell pressure of a third, kPa
// Pure function. N = tan^2(45 + phi/2);  phi, degrees;  c, kPa;  d3  added axial stress at failure in the third, kPa.
export function twoDrainedTests({ s1, d1, s2, d2, s3 }) {
  if (!([s1, d1, s2, d2, s3].every((x) => Number.isFinite(x) && x > 0) && s2 > s1 && d2 > d1)) throw new RangeError('inputs out of range');
  const N = 1 + (d2 - d1) / (s2 - s1); const c = (s1 + d1 - N * s1) / (2 * Math.sqrt(N)); if (c < 0) throw new RangeError('negative cohesion'); return { N, phi: (2 * Math.atan(Math.sqrt(N)) * 180) / Math.PI - 90, c, d3: d1 + (N - 1) * (s3 - s1) };
}
