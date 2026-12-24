// People who leave a floor by stairs of equal width: the last one starts down the stairs when all others have gone through.
//   N  people;  k  stairs;  w  clear width, m;  f  flow, people per meter of width in a minute;  s  way on the stairs, m;  v  walking speed on it, m/min
// Pure function. t1, time to pass, t2, time on the stairs, t, together, min.
export function exitTime({ N, k, w, f, s, v }) {
  if (!([N, k, w, f, s, v].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const t1 = N / (k * w * f); const t2 = s / v; return { t1, t2, t: t1 + t2 };
}
