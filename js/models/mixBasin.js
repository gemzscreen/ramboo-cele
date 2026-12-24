// Slow mixing basin (flocculator) with paddles; water 1000 kg/m^3, viscosity 0.001 Pa s, drag coefficient of the paddles 1.8.
//   Q  m^3/day;  t  min;  G  velocity gradient, 1/s;  u  speed of the paddles relative to the water, m/s
// Pure function. V  m^3;  N, power put into the water, W;  A, area of the paddles, m^2.
export function mixBasin({ Q, t, G, u }) {
  if (!([Q, t, G, u].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const V = (Q * t) / 1440; const N = G * G * 0.001 * V; return { V, N, A: N / (900 * u ** 3) };
}
