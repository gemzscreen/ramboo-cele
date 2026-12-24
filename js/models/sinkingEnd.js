// Beam fixed at A and B with a uniform load, whose end B sinks without turning.
//   L  m;  EI  MN m^2;  s  sinking of B, mm;  w  kN/m
// Pure function. Ms, end moment from the sinking alone, MA, MB, end moments (hogging positive), kN m;  RA, RB, reactions, kN.
export function sinkingEnd({ L, EI, s, w }) {
  if (!([L, EI, s, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Ms = (6 * EI * s) / (L * L); const m = (w * L * L) / 12; const d = (2 * Ms) / L; return { Ms, m, MA: m + Ms, MB: m - Ms, d, RA: (w * L) / 2 + d, RB: (w * L) / 2 - d };
}
