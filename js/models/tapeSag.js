// Shortening of a tape that hangs between its ends.
//   w  weight, N/m;  L  length between supports, m;  P  pull, N
// Pure function. C = w^2 L^3/(24 P^2), mm.
export function tapeSag({ w, L, P }) {
  if (!([w, L, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { C: (1000 * w * w * L ** 3) / (24 * P * P) };
}
