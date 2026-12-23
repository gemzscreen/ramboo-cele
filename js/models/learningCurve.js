// Learning curve: each time the number of units doubles, the time for a unit falls to r percent.
//   T1  time of the first unit, h;  r  percent;  n  unit
// Pure function. b, exponent;  T, time of unit n, h.
export function learningCurve({ T1, r, n }) {
  if (!([T1, r, n].every((x) => Number.isFinite(x) && x > 0) && r <= 100)) throw new RangeError('inputs out of range');
  const b = Math.log2(r / 100); return { b, T: T1 * n ** b };
}
