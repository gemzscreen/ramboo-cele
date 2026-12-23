// Beam fixed at A, on a roller at B, with an overhang past B. Uniform load on AB only, one load at the free end.
//   L  span AB, m;  c  overhang, m;  w  uniform load, kN/m;  P  load at the free end, kN
// Pure function. MB, MA, hogging moments, kN.m;  RA, RB, reactions, kN;  Mp, largest sagging moment in AB, kN.m.
export function proppedOverhang({ L, c, w, P }) {
  if (!([L, c, w, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const MB = P * c; const MA = (w * L * L) / 8 - MB / 2; const RA = (w * L) / 2 + (MA - MB) / L; const RB = w * L - RA + P;
  return { MB, MA, RA, RB, Mp: RA > 0 ? (RA * RA) / (2 * w) - MA : 0 };
}
