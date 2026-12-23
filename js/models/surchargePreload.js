// Clay layer drained on both faces, normally consolidated, hurried by an extra fill that is taken away later.
//   H  thickness, m;  Cc, e0;  s0  effective stress at the middle, p  permanent load, x  extra load, kPa;  cv  m^2 a year
// Pure function. S, settlement under the permanent load, mm;  U, share of consolidation under both loads that gives it, percent;  T;  t, months.
export function surchargePreload({ H, Cc, e0, s0, p, x, cv }) {
  if (!([H, Cc, e0, s0, p, x, cv].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const lg = Math.log10((s0 + p) / s0); const all = Math.log10((s0 + p + x) / s0); const U = (100 * lg) / all; const T = U <= 60 ? (Math.PI / 4) * (U / 100) ** 2 : 1.781 - 0.933 * Math.log10(100 - U); return { S: (1000 * Cc * H * lg) / (1 + e0), U, T, t: (12 * T * (H / 2) ** 2) / cv };
}
