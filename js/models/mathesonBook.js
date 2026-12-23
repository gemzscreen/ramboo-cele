// Declining-balance depreciation at a constant percentage (Matheson).
//   C  first cost, S  salvage value, pesos;  n  life, m  age asked for, years
// Pure function. k constant rate; book value in pesos.
export function mathesonBook({ C, S, n, m }) {
  if (![C, S, n, m].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(S < C && m <= n)) throw new RangeError('salvage below cost, and age within the life'); const keep = (S / C) ** (1 / n); return { k: 1 - keep, book: C * keep ** m, charge: C * keep ** (m - 1) * (1 - keep) };
}
