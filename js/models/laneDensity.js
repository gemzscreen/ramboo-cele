// Density of a freeway lane in the busiest 15 minutes.
//   V  veh/h one way;  f  peak-hour factor;  N  lanes one way;  p  trucks, percent;  e  cars that one truck counts for;  S  mean speed, km/h
// Pure function. fh;  v, cars/h in a lane;  D, cars/km in a lane.
export function laneDensity({ V, f, N, p, e, S }) {
  if (!([V, f, N, e, S].every((x) => Number.isFinite(x) && x > 0) && f <= 1 && p >= 0 && p < 100)) throw new RangeError('inputs out of range');
  const fh = 1 / (1 + (p / 100) * (e - 1)); const v = V / (f * N * fh); return { fh, v, D: v / S };
}
