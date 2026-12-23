// Pretensioned rectangular beam: stress in the concrete at the tendon at transfer, elastic shortening
// loss and the stress left after the other losses.
//   b, h  section, mm;  e  eccentricity, mm;  Aps  tendon area, mm^2;  fpi  stress before transfer, MPa
//   Mg  moment of the beam's own weight at the section, kN.m;  n  modular ratio;  later  other losses, MPa
// Pure function. Stresses in MPa, compression positive; loss in percent of fpi. Gross section, force before transfer.
export function elasticShortening({ b, h, e, Aps, fpi, Mg, n, later }) {
  if (![b, h, e, Aps, fpi, Mg, n, later].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(e < h / 2)) throw new RangeError('the tendon must be inside the section');
  const A = b * h; const I = (b * h ** 3) / 12; const Pi = (Aps * fpi) / 1000;
  const axial = (Pi * 1000) / A; const ecc = (Pi * 1000 * e * e) / I; const weight = (Mg * 1e6 * e) / I;
  const fcs = axial + ecc - weight; const ES = n * fcs;
  if (!(fcs > 0 && ES + later < fpi)) throw new RangeError('the losses must leave some prestress');
  return { A, I, Pi, axial, ecc, weight, fcs, ES, fse: fpi - ES - later, loss: (100 * (ES + later)) / fpi };
}
