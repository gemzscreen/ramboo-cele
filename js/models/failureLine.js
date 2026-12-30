// Failure points plotted as q = (s1 - s3)/2 against p = (s1 + s3)/2 (effective stresses) lie on q = a + p tan t.
//   a  kPa, t  degrees;  s3  least principal stress of another sample, kPa
// Pure function. f, friction angle, degrees;  c, cohesion, kPa;  q, half the difference, s1, largest principal stress at failure, kPa.
export function failureLine({ a, t, s3 }) {
  if (!([a, t, s3].every((x) => Number.isFinite(x) && x > 0) && t < 45)) throw new RangeError('inputs out of range');
  const s = Math.tan((t * Math.PI) / 180); const f = Math.asin(s); const q = (a + s3 * s) / (1 - s); return { s, f: (f * 180) / Math.PI, c: a / Math.cos(f), q, s1: s3 + 2 * q };
}
