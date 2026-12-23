// Farthest distance at which a light is seen over the sea, with curvature and refraction hc = 0.0675 K^2 (m, km).
//   h1  eye, m;  h2  light, m
// Pure function. K1, K2, distances to the horizon, km;  K, km.
export function seaHorizon({ h1, h2 }) {
  if (!([h1, h2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const K1 = Math.sqrt(h1 / 0.0675); const K2 = Math.sqrt(h2 / 0.0675); return { K1, K2, K: K1 + K2 };
}
