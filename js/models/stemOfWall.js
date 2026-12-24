// Stem of a cantilever retaining wall, strip of 1 m, level dry sand, Rankine, load factor 1.6 (NSCP 2015).
//   H  height above the base, m;  t  thickness, d  effective depth, mm;  g  kN/m^3;  q  friction angle, degrees;  fc, fy  MPa
// Pure function. K;  Mu, factored moment at the base, kN m;  As, steel, mm^2 per m;  Vu, factored shear at d above the base, Vc, design shear strength, kN.
export function stemOfWall({ H, t, d, g, q, fc, fy }) {
  if (!([H, t, d, g, q, fc, fy].every((x) => Number.isFinite(x) && x > 0) && d < t && q < 60)) throw new RangeError('inputs out of range');
  const K = Math.tan(((45 - q / 2) * Math.PI) / 180) ** 2; const Mu = (1.6 * K * g * H ** 3) / 6; const Rn = (1e6 * Mu) / (0.9 * 1000 * d * d); const z = 1 - (2 * Rn) / (0.85 * fc); if (z <= 0) throw new RangeError('section too thin'); const rho = ((0.85 * fc) / fy) * (1 - Math.sqrt(z)); const h = H - d / 1000; return { K, Mu, Rn, rho, As: 1000 * rho * d, h, Vu: 0.8 * K * g * h * h, V0: 0.8 * K * g * H * H, Vc: 0.75 * 0.17 * Math.sqrt(fc) * d };
}
