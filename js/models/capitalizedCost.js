// Capitalized cost of a structure kept forever.
//   C  first cost   A  yearly upkeep   Rn  cost of each replacement   n  years between replacements   i  rate (%)
// Pure function; money in thousand pesos.
export function capitalizedCost({ C, A, Rn, n, i }) {
  if (![C, A, Rn, n, i].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const k = i / 100; const upkeep = A / k; const sink = (1 + k) ** n - 1; const renew = Rn / sink;
  return { upkeep, sink, renew, total: C + upkeep + renew };
}
