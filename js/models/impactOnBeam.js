// Weight dropped on the middle of a simple steel beam; the beam has no mass and nothing is lost. E = 200 GPa.
//   m  mass, kg;  h  drop, mm;  L  span, m;  I  moment of inertia, 10^6 mm^4;  d  depth, mm
// Pure function. dst, deflection under the resting weight, mm;  n, impact factor;  dmax, largest deflection, mm;  smax, largest bending stress, MPa.
export function impactOnBeam({ m, h, L, I, d }) {
  if (!([m, h, L, I, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const W = 9.81 * m; const dst = (W * (1000 * L) ** 3) / (48 * 200000 * I * 1e6); const n = 1 + Math.sqrt(1 + (2 * h) / dst); const sst = (W * 1000 * L * d) / (8 * I * 1e6);
  return { W, dst, n, dmax: n * dst, sst, smax: n * sst };
}
