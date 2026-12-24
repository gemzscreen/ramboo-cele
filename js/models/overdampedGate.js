// Overdamped motion x'' + b x' + c x = 0 from rest at x0.
//   b, 1/s;  c, 1/s^2;  x0, mm;  t, s
// Pure function. p, q, the two decay rates (p < q), 1/s;  x, position at time t, mm.
export function overdampedGate({ b, c, x0, t }) {
  if (!([b, c, x0, t].every((x) => Number.isFinite(x) && x > 0) && b * b > 4 * c)) throw new RangeError('inputs out of range');
  const w = Math.sqrt(b * b - 4 * c); const p = (b - w) / 2; const q = (b + w) / 2; const E = Math.exp(-p * t); const F = Math.exp(-q * t); return { p, q, E, F, x: (x0 * (q * E - p * F)) / (q - p) };
}
