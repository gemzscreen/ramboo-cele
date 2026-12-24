// Equal round culverts under a road, flowing full with both ends under water. Losses: 0.5 at the inlet, 1.0 at the outlet, friction f L/D.
//   D, L  m;  f;  h  difference of the water levels, m;  Q  flood, m^3/s
// Pure function. k, sum of the losses;  V, velocity, m/s, q, discharge of one pipe, m^3/s;  N, pipes needed;  h2, difference of the levels with N pipes and the flood, m.
export function roadCulverts({ D, L, f, h, Q }) {
  if (!([D, L, f, h, Q].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = (Math.PI * D * D) / 4; const k = 1.5 + (f * L) / D; const V = Math.sqrt((19.62 * h) / k); const q = V * A; const N = Math.ceil(Q / q - 1e-9); const V2 = Q / N / A; return { A, k, V, q, N, V2, h2: (k * V2 * V2) / 19.62 };
}
