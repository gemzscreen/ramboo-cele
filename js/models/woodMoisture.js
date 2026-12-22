// Moisture content of wood.
//   m1  mass as received (g)   m0  oven-dry mass (g)
// Pure function. Percent of the oven-dry mass.
export function woodMoisture({ m1, m0 }) {
  if (![m1, m0].every((x) => Number.isFinite(x) && x > 0) || m1 < m0) throw new RangeError('invalid input');
  const water = m1 - m0;
  return { water, mc: (100 * water) / m0, wetBasis: (100 * water) / m1 };
}
