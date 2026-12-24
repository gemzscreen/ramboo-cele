// Pumps that empty a flooded pit while water keeps coming in.
//   A  plan, m^2;  h  depth of water, m;  n  pumps, q  each, L/s;  i  inflow, L/s
// Pure function. V, m^3;  N, net rate, L/s;  t, hours.
export function pitPumping({ A, h, n, q, i }) {
  if (!([A, h, n, q, i].every((x) => Number.isFinite(x) && x > 0) && Number.isInteger(n) && n * q > i)) throw new RangeError('inputs out of range');
  const V = A * h; const N = n * q - i; return { V, N, t: V / (3.6 * N) };
}
