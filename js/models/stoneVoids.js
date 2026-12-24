// Voids between the stones of a coarse aggregate rodded in a measure.
//   m1  empty measure, m2  measure with dry stones, kg;  V  measure, L;  G  bulk specific gravity (dry)
// Pure function. d, bulk density, kg/m^3;  s, volume of the stones, L;  e, voids, % of the measure.
export function stoneVoids({ m1, m2, V, G }) {
  if (!([m1, m2, V, G].every((x) => Number.isFinite(x) && x > 0) && m2 > m1 && (m2 - m1) / G < V)) throw new RangeError('inputs out of range');
  const s = (m2 - m1) / G; return { d: (1000 * (m2 - m1)) / V, s, e: 100 * (1 - s / V) };
}
