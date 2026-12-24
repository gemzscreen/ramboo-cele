// Volume of hot asphalt brought to 15 degrees C.
//   V  hot volume, L;  T  degrees C;  c  change for each degree, parts in 10 000;  d  density at 15 degrees C, kg/L
// Pure function. f, factor;  V15, L;  m, mass, t.
export function hotAsphalt({ V, T, c, d }) {
  if (!([V, T, c, d].every((x) => Number.isFinite(x) && x > 0) && T > 15 && (c * (T - 15)) / 1e4 < 1)) throw new RangeError('inputs out of range');
  const f = 1 - (c * (T - 15)) / 1e4; return { f, V15: V * f, m: (V * f * d) / 1000 };
}
