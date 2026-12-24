// Shear box test on dry sand: the Mohr circle at failure.
//   n  normal stress, t  shear stress on the level failure plane, kPa
// Pure function. phi, friction angle, degrees;  s1, s3, principal stresses, kPa;  a, angle of the plane of the largest principal stress with the level failure plane, degrees.
export function shearBoxCircle({ n, t }) {
  if (!([n, t].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const f = Math.atan(t / n); const C = n + (t * t) / n; const R = t / Math.cos(f); return { phi: (f * 180) / Math.PI, C, R, s1: C + R, s3: C - R, a: 45 + (f * 90) / Math.PI };
}
