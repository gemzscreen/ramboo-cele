// Hours a day that finish a late job on time with the same crew, 8 hours a day until now.
//   T  working days of the job, t  days used;  p  share done, %
// Pure function. h, hours a day for the rest.
export function longerDays({ T, t, p }) {
  if (!([T, t, p].every((x) => Number.isFinite(x) && x > 0) && t < T && p < 100)) throw new RangeError('inputs out of range');
  return { h: (8 * t * (100 - p)) / (p * (T - t)) };
}
