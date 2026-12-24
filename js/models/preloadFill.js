// Clay that is preloaded, so that the settlement of the final load is over when the extra fill is taken off.
//   H  clay, drained at top and bottom, m;  Cc, e0;  p0  effective stress at the middle, pf  final load, ps  extra fill, kPa;  cv  m^2/year
// Pure function. S1, S2, settlements under pf and under pf + ps, mm;  U, degree of consolidation needed, %;  Tv;  t, months.
export function preloadFill({ H, Cc, e0, p0, pf, ps, cv }) {
  if (!([H, Cc, e0, p0, pf, ps, cv].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k = (1000 * Cc * H) / (1 + e0); const S1 = k * Math.log10((p0 + pf) / p0); const S2 = k * Math.log10((p0 + pf + ps) / p0); const U = (100 * S1) / S2; const Tv = U <= 60 ? (Math.PI / 4) * (U / 100) ** 2 : 1.781 - 0.933 * Math.log10(100 - U); return { S1, S2, U, Tv, t: (12 * Tv * (H / 2) ** 2) / cv };
}
