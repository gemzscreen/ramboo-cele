// Travel time on a road that fills up, Bureau of Public Roads formula.
//   L  length, km;  V  free speed, km/h;  v  volume, c  capacity, vehicles an hour
// Pure function. t0, free time, min;  x, v/c;  t, min;  S, mean speed, km/h.
export function linkTime({ L, V, v, c }) {
  if (!([L, V, v, c].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const t0 = (60 * L) / V; const x = v / c; const t = t0 * (1 + 0.15 * x ** 4); return { t0, x, t, S: (60 * L) / t };
}
