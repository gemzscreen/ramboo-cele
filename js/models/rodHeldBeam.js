// Cantilever with a uniform load, its free end held by a vertical steel rod that is just snug before loading.
//   w  load, kN/m;  L  span, m;  Lr, d  length (m) and diameter (mm) of the rod;  I  of the beam, 10^6 mm^4.  E = 200 GPa for both
// Pure function. T, force in the rod, kN;  M, moment at the wall, kN.m;  drop, deflection of the free end, mm.
export function rodHeldBeam({ w, L, Lr, d, I }) {
  if (!([w, L, Lr, d, I].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const E = 200000; const EI = E * I * 1e6; const l = 1000 * L; const A = (Math.PI * d * d) / 4; const free = (w * l ** 4) / (8 * EI); const perKN = (1000 * l ** 3) / (3 * EI); const stretch = (1e6 * Lr) / (E * A);
  const T = free / (perKN + stretch); return { A, free, perKN, stretch, T, M: (w * L * L) / 2 - T * L, drop: T * stretch };
}
