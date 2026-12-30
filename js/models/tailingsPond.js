// Pond that receives ground rock pumped as a mix with water.
//   M  dry rock, t/day;  C  share of rock in the mass of the mix, percent;  G  specific gravity of the rock;  e  void ratio after settling;  A  area of the pond, hectares
// Pure function. V, mix pumped, U, settled rock with its voids, F, water that is set free, m^3/day;  h, rise of the settled rock in 365 days, m.
export function tailingsPond({ M, C, G, e, A }) {
  if (!([M, C, G, e, A].every((x) => Number.isFinite(x) && x > 0) && C < 100)) throw new RangeError('inputs out of range');
  const W = (M * (100 - C)) / C; const s = M / G; const U = s * (1 + e); return { W, s, V: s + W, U, F: s + W - U, h: (365 * U) / (10000 * A) };
}
