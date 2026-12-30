// Soil sample weighed with full voids and dry.
//   M1  saturated, M2  dry, g;  G  specific gravity of the grains;  S  degree of saturation after some drying, percent
// Pure function. Vv, volume of the voids, cm^3;  e;  gs, saturated unit weight, gm, unit weight at S, kN/m^3. The volume stays.
export function coreDries({ M1, M2, G, S }) {
  if (!([M1, M2, G, S].every((x) => Number.isFinite(x) && x > 0) && M1 > M2 && S <= 100)) throw new RangeError('inputs out of range');
  const Vv = M1 - M2; const Vs = M2 / G; const V = Vv + Vs; return { Vv, Vs, V, e: Vv / Vs, gs: (9.81 * M1) / V, gm: (9.81 * (M2 + (S / 100) * Vv)) / V };
}
