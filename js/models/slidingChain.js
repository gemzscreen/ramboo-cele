// Chain that slides off a smooth table: L x'' = g x, from rest with the part x0 hanging.
//   L  chain, x0  hanging part, m
// Pure function. t, time until the end leaves the edge, s;  v, speed then, m/s.
export function slidingChain({ L, x0 }) {
  if (!([L, x0].every((x) => Number.isFinite(x) && x > 0) && x0 < L)) throw new RangeError('inputs out of range');
  return { t: Math.sqrt(L / 9.81) * Math.acosh(L / x0), v: Math.sqrt((9.81 * (L * L - x0 * x0)) / L) };
}
