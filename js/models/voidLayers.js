// Sand over clay, unit weights found from the voids. Specific gravity of the grains 2.70 in both.
//   H, K  sand above and below the water table, C  clay, m;  e  void ratio, S  degree of saturation above the water table (percent) of the sand;  w  water content of the clay, percent
// Pure function. a, b, y, unit weights of moist sand, saturated sand, clay, kN/m^3;  t, total stress, u, pore pressure, E, effective stress at the middle of the clay, kPa.
export function voidLayers({ H, K, C, e, S, w }) {
  if (!([H, K, C, e, S, w].every((x) => Number.isFinite(x) && x > 0) && S <= 100)) throw new RangeError('inputs out of range');
  const G = 2.7; const o = (w / 100) * G; const a = (9.81 * (G + (S / 100) * e)) / (1 + e); const b = (9.81 * (G + e)) / (1 + e); const y = (9.81 * (G + o)) / (1 + o); const t = H * a + K * b + (y * C) / 2; const u = 9.81 * (K + C / 2); return { a, b, o, y, t, u, E: t - u };
}
