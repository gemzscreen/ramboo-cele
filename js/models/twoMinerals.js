// Dry sand of two minerals.
//   x  share of the first mineral in the mass, percent;  a, b  specific gravities;  d  dry unit weight, kN/m^3
// Pure function. G, mean specific gravity;  e, void ratio;  y, saturated unit weight, kN/m^3.
export function twoMinerals({ x, a, b, d }) {
  if (!([x, a, b, d].every((x) => Number.isFinite(x) && x > 0) && x < 100)) throw new RangeError('inputs out of range');
  const G = 100 / (x / a + (100 - x) / b); const e = (9.81 * G) / d - 1; if (e <= 0) throw new RangeError('too heavy'); return { G, e, y: d + (9.81 * e) / (1 + e) };
}
