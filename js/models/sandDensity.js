// Void ratio, relative density and saturation of a sand in the field.
//   Gs  specific gravity;  gd  dry unit weight, kN/m^3;  w  water content, %
//   emax, emin  void ratios of the loosest and densest states
// Pure function. Dr and S in percent.
export function sandDensity({ Gs, gd, w, emax, emin }) {
  if (![Gs, gd, w, emax, emin].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(emax > emin)) throw new RangeError('emax must be larger than emin');
  const e = (Gs * 9.81) / gd - 1;
  if (!(e > 0)) throw new RangeError('the dry unit weight is too high');
  return { e, n: e / (1 + e), Dr: (100 * (emax - e)) / (emax - emin), S: (w * Gs) / e };
}
