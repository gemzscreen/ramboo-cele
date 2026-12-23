// Moving-vehicle method: hourly volume in one direction.
//   M  vehicles met while the test car runs against them;  O, P  vehicles that overtake it and that it passes while it runs with them;  Ta, Tw  the two travel times, min
// Pure function. q, veh/h;  T, mean travel time of the stream, min.
export function movingObserver({ M, O, P, Ta, Tw }) {
  if (!([M, Ta, Tw].every((x) => Number.isFinite(x) && x > 0) && O >= 0 && P >= 0)) throw new RangeError('inputs out of range');
  const q = (60 * (M + O - P)) / (Ta + Tw); return { q, T: Tw - (60 * (O - P)) / q };
}
