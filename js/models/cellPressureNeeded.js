// Drained triaxial sample of a soil with cohesion: c in kPa, f in degrees.
//   s3  cell pressure, A  a larger axial stress, kPa
// Pure function. s1, axial stress at failure, kPa;  t, shear stress on the failure plane then, kPa;  m, least cell pressure that holds A, kPa.
export function cellPressureNeeded({ c, f, s3, A }) {
  if (!([c, f, s3, A].every((x) => Number.isFinite(x) && x > 0) && f < 90)) throw new RangeError('inputs out of range');
  const N = Math.tan(((45 + f / 2) * Math.PI) / 180) ** 2; const a = 2 * c * Math.sqrt(N); const s1 = N * s3 + a; const m = (A - a) / N; if (!(m > 0)) throw new RangeError('no cell pressure is needed'); return { N, a, s1, t: ((s1 - s3) / 2) * Math.cos((f * Math.PI) / 180), m };
}
