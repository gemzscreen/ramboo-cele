// Constant-head test on sand, and the head that would lift the same sample in upward flow. Specific gravity of the grains 2.66.
//   d, L  diameter and length of the sample, mm;  h  head difference, mm;  V  water collected, cm^3;  t  time, s;  n  porosity, percent
// Pure function. i;  v, discharge velocity, k and vs, seepage velocity, mm/s;  hc, mm.
export function constantHead({ d, L, h, V, t, n }) {
  if (!([d, L, h, V, t, n].every((x) => Number.isFinite(x) && x > 0) && n < 60)) throw new RangeError('inputs out of range');
  const A = (Math.PI * d * d) / 4; const v = (1000 * V) / (t * A); const i = h / L; return { A, v, i, k: v / i, vs: (100 * v) / n, hc: 1.66 * (1 - n / 100) * L };
}
