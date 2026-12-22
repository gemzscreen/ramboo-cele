// Two suppliers A and B. Inputs in percent.
//   pA  share of supply from A    a, b  defect rate of A and of B
// Pure function. Returns the chance that a defective piece came from B (and from A).
export function bayesTwo({ pA, a, b }) {
  if (![pA, a, b].every((x) => Number.isFinite(x) && x > 0 && x < 100)) throw new RangeError('percentages must lie between 0 and 100');
  const fromA = (pA / 100) * (a / 100); const fromB = (1 - pA / 100) * (b / 100);
  return { fromA, fromB, defective: fromA + fromB, pB: fromB / (fromA + fromB), pAgiven: fromA / (fromA + fromB) };
}
