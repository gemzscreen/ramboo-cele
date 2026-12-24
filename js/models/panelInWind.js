// Panel that hangs from a crane rope in a steady wind.
//   m  mass, kg;  A  area, m^2;  V  wind, km/h;  c  force coefficient;  L  rope, m
// Pure function. q, wind pressure, Pa;  F, force, W, weight, N;  a, angle of the rope, degrees;  s, sideways drift, m.
export function panelInWind({ m, A, V, c, L }) {
  if (!([m, A, V, c, L].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = 0.613 * (V / 3.6) ** 2; const F = q * c * A; const W = 9.81 * m; return { q, F, W, a: (Math.atan(F / W) * 180) / Math.PI, s: (L * F) / Math.hypot(F, W) };
}
