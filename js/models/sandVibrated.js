// Sand layer made denser by vibration.
//   gd  dry unit weight in place, kN/m^3;  Gs;  emax, emin  void ratios at loosest and densest;  H  thickness, m;  Dr2  relative density wanted, percent
// Pure function. e, Dr, percent, in place;  e2, void ratio wanted;  s, drop of the surface, mm.
export function sandVibrated({ gd, Gs, emax, emin, H, Dr2 }) {
  if (!([gd, Gs, emax, emin, H, Dr2].every((x) => Number.isFinite(x) && x > 0) && emax > emin)) throw new RangeError('inputs out of range');
  const e = (9.81 * Gs) / gd - 1; const Dr = (100 * (emax - e)) / (emax - emin); const e2 = emax - (Dr2 / 100) * (emax - emin); return { e, Dr, e2, s: (1000 * H * (e - e2)) / (1 + e) };
}
