// Trips of a zone from its households, by the cars they own.
//   H  households;  p0, p1  percent with no car and with one car, the rest have two or more;  t0, t1, t2  trips a household a day
// Pure function. p2, percent;  mean, trips a household;  T, trips a day.
export function householdTrips({ H, p0, p1, t0, t1, t2 }) {
  if (!([H, p0, p1, t0, t1, t2].every((x) => Number.isFinite(x) && x > 0) && p0 + p1 < 100)) throw new RangeError('inputs out of range');
  const p2 = 100 - p0 - p1; const mean = (p0 * t0 + p1 * t1 + p2 * t2) / 100; return { p2, mean, T: H * mean };
}
