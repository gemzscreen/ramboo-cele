// Two Euler steps for dv/dt = 9.81 - c v, v(0) = 0.
//   c  drag constant (1/s)   h  step (s)
// Pure function.
export function eulerFall({ c, h }) {
  if (![c, h].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const v1 = 9.81 * h; const a1 = 9.81 - c * v1; const v2 = v1 + h * a1;
  return { v1, a1, v2, exact: (9.81 / c) * (1 - Math.exp(-2 * c * h)) };
}
