// Final temperature of a hot metal piece dropped in water, no heat lost.
//   m, T1, cs  mass, temperature and specific heat of the metal
//   M, T2, cw  the same for the water          (kg, deg C, J/kg.K)
// Pure function; no boiling considered.
export function quenchTemp({ m, T1, cs, M, T2, cw }) {
  if (![m, cs, M, cw].every((x) => Number.isFinite(x) && x > 0) || ![T1, T2].every(Number.isFinite)) throw new RangeError('invalid heat input');
  const Cs = m * cs; const Cw = M * cw;
  return { Cs, Cw, Tf: (Cs * T1 + Cw * T2) / (Cs + Cw) };
}
