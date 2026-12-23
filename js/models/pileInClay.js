// Square driven pile in uniform saturated clay, undrained: alpha method.
//   b  side, m;  L  length, m;  c  undrained shear strength, kPa;  alpha  adhesion factor
//   FS  factor of safety on the total;  P  load to carry, kN
// Pure function. Loads in kN; Lreq is the length that carries P, m. Nc = 9 at the tip.
export function pileInClay({ b, L, c, alpha, FS, P }) {
  if (![b, L, c, alpha, FS, P].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const perMetre = alpha * c * 4 * b; const skin = perMetre * L; const tip = 9 * c * b * b;
  return { perMetre, skin, tip, ult: skin + tip, allow: (skin + tip) / FS, Lreq: (FS * P - tip) / perMetre };
}
