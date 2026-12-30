// Progress when the rate of work rises evenly in the first third, stays the same in the second, and falls evenly to zero in the last.
//   T  length of the job, t  days gone
// Pure function. m, highest rate, percent a day;  p, percent done.
export function workCurve({ T, t }) {
  if (!([T, t].every((x) => Number.isFinite(x) && x > 0) && t <= T)) throw new RangeError('inputs out of range');
  const m = 150 / T; const x = t / T; const p = x <= 1 / 3 ? 225 * x * x : x <= 2 / 3 ? 25 + 150 * (x - 1 / 3) : 100 - 225 * (1 - x) ** 2; return { m, x, p };
}
