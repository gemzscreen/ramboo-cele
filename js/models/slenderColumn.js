// Square tied column in a nonsway frame, bent in single curvature: moment magnified for slenderness.
//   h  side, mm;  lu  unsupported length, m (k = 1.0);  M1, M2  smaller and larger end moments, kN.m;  Pu  factored load, kN
//   fc  concrete strength, MPa;  creep  ratio of sustained to total factored load
// NSCP 2015 Section 406.6.4: r = 0.30h, EI = 0.4 Ec Ig/(1 + creep), Cm = 0.6 + 0.4 M1/M2 for single curvature.
// Pure function. EI in N.mm^2, Pc in kN, moments in kN.m.
export function slenderColumn({ h, lu, M1, M2, Pu, fc = 28, creep = 0.6 }) {
  if (![h, lu, M1, M2, Pu, fc].every((x) => Number.isFinite(x) && x > 0) || !(creep >= 0) || M1 > M2) throw new RangeError('inputs must be positive, with M1 the smaller moment');
  const ratio = (1000 * lu) / (0.3 * h); const limit = 34 - (12 * M1) / M2;
  const Ec = 4700 * Math.sqrt(fc); const Ig = h ** 4 / 12; const EI = (0.4 * Ec * Ig) / (1 + creep); const Pc = (Math.PI ** 2 * EI) / (1000 * lu) ** 2 / 1000;
  if (!(Pu < 0.75 * Pc)) throw new RangeError('the column buckles');
  const Cm = 0.6 + (0.4 * M1) / M2; const delta = Math.max(1, Cm / (1 - Pu / (0.75 * Pc)));
  return { ratio, limit, Ec, Ig, EI, Pc, Cm, delta, Mc: delta * M2, Mmin: (Pu * (15 + 0.03 * h)) / 1000 };
}
