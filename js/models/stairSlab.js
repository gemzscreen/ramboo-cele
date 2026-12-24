// Stair with a sloping slab that spans along its length between two landings beams, for 1 m of width.
//   R  riser, T  tread, t  slab, d  effective depth, mm;  L  level span, m;  f  finish, q  live load, kN/m^2;  fc, fy  MPa
// Pure function. D, dead load on a level square meter, kN/m^2;  Mu, kN m per m;  As, mm^2 per m.
export function stairSlab({ R, T, t, d, L, f, q, fc, fy }) {
  if (!([R, T, t, d, L, q, fc, fy].every((x) => Number.isFinite(x) && x > 0) && f >= 0 && d < t)) throw new RangeError('inputs out of range');
  const c = Math.hypot(R, T) / T; const D = (24 * t * c) / 1000 + (12 * R) / 1000 + f; const wu = 1.2 * D + 1.6 * q; const Mu = (wu * L * L) / 8; const Rn = (1e6 * Mu) / (0.9 * 1000 * d * d); const s = 1 - (2 * Rn) / (0.85 * fc); if (s <= 0) throw new RangeError('the slab is too thin'); const rho = ((0.85 * fc) / fy) * (1 - Math.sqrt(s)); return { c, D, wu, Mu, rho, As: rho * 1000 * d, Am: 1.8 * t };
}
