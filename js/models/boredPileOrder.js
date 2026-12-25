// Concrete to order for bored piles.
//   n  number;  D  diameter, mm;  L  finished length, c  height cast above it, m;  w  extra volume of uneven holes, %
// Pure function. a, section, m^2;  V, concrete for all piles, m^3.
export function boredPileOrder({ n, D, L, c, w }) {
  if (!([n, D, L, c, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const a = (Math.PI * (D / 1000) ** 2) / 4; return { a, V: n * a * (L + c) * (1 + w / 100) };
}
