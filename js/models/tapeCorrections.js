// Corrections for a fully supported steel tape.
//   D  measured length (m)      T, Ts  field and standard temperature (deg C)
//   P, Ps  field and standard pull (N)     A  tape area (mm2)
//   E  modulus (MPa)            alpha  coefficient of expansion (per deg C)
// Pure function. Corrections in mm, positive when the tape is longer than standard.
export function tapeCorrections({ D, T, Ts, P, Ps, A, E, alpha }) {
  if (![D, P, Ps, A, E, alpha].every((x) => Number.isFinite(x) && x > 0) || ![T, Ts].every(Number.isFinite)) throw new RangeError('invalid tape input');
  const ct = alpha * (T - Ts) * D * 1000;
  const cp = ((P - Ps) * D * 1000) / (A * E);
  return { ct, cp, total: ct + cp };
}
