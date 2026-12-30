// Drained triaxial sample of sand that gets shorter and gives off water.
//   D  diameter, H  height, e  shortening, mm;  V  water pressed out, cm^3;  W  added load, N;  s3  effective cell pressure, kPa
// Pure function. A, area then, cm^2;  q, added axial stress, kPa;  f, friction angle, degrees.
export function shorterSample({ D, H, e, V, W, s3 }) {
  if (!([D, H, e, V, W, s3].every((x) => Number.isFinite(x) && x > 0) && e < H)) throw new RangeError('inputs out of range');
  const A0 = (Math.PI * D * D) / 400; const V0 = (A0 * H) / 10; if (V >= V0) throw new RangeError('too much water'); const A = (V0 - V) / ((H - e) / 10); const q = (10 * W) / A; return { A0, V0, A, q, f: (Math.asin(q / (q + 2 * s3)) * 180) / Math.PI };
}
