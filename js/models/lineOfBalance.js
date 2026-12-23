// Two crews that go up a building floor by floor, the second never on a floor that is not finished.
//   n  floors;  d1, d2  days on each floor;  b  days between the crews on every floor
// Pure function. start2, days after the first crew starts, without stopping the second crew;  T, days in all.
export function lineOfBalance({ n, d1, d2, b }) {
  if (!([n, d1, d2].every((x) => Number.isFinite(x) && x > 0) && b >= 0)) throw new RangeError('inputs out of range');
  const start2 = Math.max(d1 + b, n * d1 + b - (n - 1) * d2); return { start2, T: start2 + n * d2, first: n * d1 };
}
