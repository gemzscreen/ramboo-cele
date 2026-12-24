// Payment for hauling soil beyond the free haul.
//   V  soil, m^3;  D  distance between the centers of cut and fill, F  free haul, m;  u  pesos per m^3 for each 100 m;  e  excavation, pesos per m^3 (free haul in it)
// Pure function. S, overhaul, m^3 times 100 m;  O, overhaul cost, T, total, pesos;  Tk, the same in thousands.
export function longHaul({ V, D, F, u, e }) {
  if (!([V, D, F, u, e].every((x) => Number.isFinite(x) && x > 0) && D > F)) throw new RangeError('inputs out of range');
  const S = (V * (D - F)) / 100; return { S, O: S * u, T: S * u + V * e, Tk: (S * u + V * e) / 1000 };
}
