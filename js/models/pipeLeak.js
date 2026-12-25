// Free jet from a small round hole in a pipe under pressure, fresh water.
//   d  hole, mm;  p  gauge pressure, kPa;  C  discharge coefficient;  x  wanted reduction of the leak, %
// Pure function. a, hole, mm^2;  V, speed of the jet, m/s;  Q, leak, L/min;  W, loss in 30 days, m^3;  n, new pressure, kPa.
export function pipeLeak({ d, p, C, x }) {
  if (!([d, p, C, x].every((x) => Number.isFinite(x) && x > 0) && x < 100 && C <= 1)) throw new RangeError('inputs out of range');
  const a = (Math.PI * d * d) / 4; const V = Math.sqrt(2 * p); const Q = (C * a * V * 60) / 1000; return { a, V, Q, W: 43.2 * Q, n: p * (1 - x / 100) ** 2 };
}
