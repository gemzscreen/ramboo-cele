// Final settlement from three readings at equal times: what is left shrinks by the same ratio each time.
//   s1, s2, s3  readings, mm;  dt  time between them, months
// Pure function. b, ratio;  Sf, final settlement, mm;  U, share reached at the third reading, %;  t, months after it until 95% is reached.
export function threeReadings({ s1, s2, s3, dt }) {
  if (!([s1, s2, s3, dt].every((x) => Number.isFinite(x) && x > 0) && s2 > s1 && s3 > s2 && s3 - s2 < s2 - s1)) throw new RangeError('inputs out of range');
  const b = (s3 - s2) / (s2 - s1); const Sf = (s2 * s2 - s1 * s3) / (2 * s2 - s1 - s3); const U = (100 * s3) / Sf; if (U >= 95) throw new RangeError('already past 95%'); return { b, Sf, U, t: (dt * Math.log(5 / (100 - U))) / Math.log(b) };
}
