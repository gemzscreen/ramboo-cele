// Thick-walled cylinder under internal pressure (Lame).
//   di  inside diameter, t  wall, mm;  p  pressure, S  allowable hoop stress, MPa
// Pure function. si, hoop stress at the inside, so, at the outside, MPa;  tm, least wall for S, mm.
export function thickPipe({ di, t, p, S }) {
  if (!([di, t, p, S].every((x) => Number.isFinite(x) && x > 0) && S > p)) throw new RangeError('inputs out of range');
  const a = di / 2; const b = a + t; const k = b * b - a * a; return { a, b, k, si: (p * (b * b + a * a)) / k, so: (2 * p * a * a) / k, bm: a * Math.sqrt((S + p) / (S - p)), tm: a * (Math.sqrt((S + p) / (S - p)) - 1) };
}
