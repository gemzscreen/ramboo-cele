// Simply supported rectangular beam under a uniform load.
//   b, h  width and depth (mm)   L  span (m)   w  load (kN/m)   E  modulus (GPa)
// Pure function.
export function timberJoist({ b, h, L, w, E }) {
  if (![b, h, L, w, E].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const M = (w * L * L) / 8; const V = (w * L) / 2;
  const S = (b * h * h) / 6; const I = (b * h ** 3) / 12;
  return { M, V, S, I, fb: (M * 1e6) / S, fv: (1.5 * V * 1000) / (b * h), defl: (5 * w * (L * 1000) ** 4) / (384 * E * 1000 * I) };
}
