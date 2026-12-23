// Sand in a tank with water flowing up through it.
//   z  thickness of the sand, m;  h  head that drives the flow, m;  Gs  specific gravity;  e  void ratio
// Pure function. sub, submerged unit weight, kN/m^3;  eff, effective stress at middepth, kPa;  boil, head at which the sand boils, m.
export function upwardSeepage({ z, h, Gs, e }) {
  if (!([z, h, Gs, e].every((x) => Number.isFinite(x) && x > 0) && Gs > 1)) throw new RangeError('inputs out of range');
  const sub = (9.81 * (Gs - 1)) / (1 + e); const i = h / z; const boil = (sub / 9.81) * z; if (!(h < boil)) throw new RangeError('the sand boils');
  return { sub, i, boil, eff: (z / 2) * (sub - 9.81 * i), still: (z / 2) * sub };
}
