// Drift of a storey in an earthquake, secondary moment and least stiffness (NSCP 2015, Section 208).
//   P  gravity load above, V  storey shear, kN;  h  storey, m;  ds  elastic drift, mm;  R  factor;  T  period, s
// Pure function. th, ratio of the secondary to the primary moment;  dm, inelastic drift, mm;  lim, allowed drift, mm;  k, least stiffness of the storey, kN/mm.
export function secondDrift({ P, V, h, ds, R, T }) {
  if (!([P, V, h, ds, R, T].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const f = T < 0.7 ? 0.025 : 0.02; const lim = 1000 * f * h; const dmax = lim / (0.7 * R); return { th: (P * ds) / (V * 1000 * h), dm: 0.7 * R * ds, f, lim, dmax, k0: V / ds, k: V / dmax };
}
