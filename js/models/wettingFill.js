// Water that a fill needs before it is rolled.
//   V  compacted volume, m^3;  d  dry density, kg/m^3;  w1  water content now, w2  wanted, percent;  x  part of the delivered water that dries up, percent;  T  truck, m^3
// Pure function. dry, t;  add, water that must stay in the soil, m^3;  out, water to deliver, m^3;  trips, whole.
export function wettingFill({ V, d, w1, w2, x, T }) {
  if (!([V, d, w1, T].every((x) => Number.isFinite(x) && x > 0) && w2 > w1 && x >= 0 && x < 100)) throw new RangeError('inputs out of range');
  const dry = (V * d) / 1000; const add = (dry * (w2 - w1)) / 100; const out = add / (1 - x / 100); return { dry, add, out, trips: Math.ceil(out / T - 1e-9) };
}
