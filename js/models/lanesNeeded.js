// Lanes in one direction for a design hour.
//   Q  vehicles a day in both directions;  K, D  percent in the design hour and in the heavier direction;  p  peak-hour factor;  h  heavy vehicles, percent, each as 2 cars;  c  cars an hour for a lane
// Pure function. V, vehicles an hour one way;  fhv;  v, cars an hour;  x, lanes, N, whole lanes.
export function lanesNeeded({ Q, K, D, p, h, c }) {
  if (!([Q, K, D, p, c].every((x) => Number.isFinite(x) && x > 0) && h >= 0 && p <= 1)) throw new RangeError('inputs out of range');
  const V = (Q * K * D) / 10000; const fhv = 1 / (1 + h / 100); const v = V / (p * fhv); return { V, fhv, v, x: v / c, N: Math.ceil(v / c - 1e-9) };
}
