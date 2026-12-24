// Friction piles in soft clay, water table at the ground: load taken at two thirds of the pile length and spread 2 vertical to 1 horizontal.
//   Q  kN;  b, l  plan of the group, m;  L  length of the piles, T  depth of the clay, m;  g  saturated unit weight, kN/m^3;  Cc  compression index;  e  void ratio
// Pure function. q, pressure at the assumed footing, ds, increase at the middle of the clay below it, s0, effective stress there, kPa;  Hc, clay below, m;  S, settlement, mm.
export function pileGroupClay({ Q, b, l, L, T, g, Cc, e }) {
  if (!([Q, b, l, L, T, g, Cc, e].every((x) => Number.isFinite(x) && x > 0) && T > L && g > 9.81)) throw new RangeError('inputs out of range');
  const D = (2 * L) / 3; const Hc = T - D; const z = Hc / 2; const ds = Q / ((b + z) * (l + z)); const s0 = (g - 9.81) * (D + z); return { D, Hc, z, q: Q / (b * l), ds, s0, S: ((1000 * Cc * Hc) / (1 + e)) * Math.log10((s0 + ds) / s0) };
}
