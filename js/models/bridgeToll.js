// Toll that pays for a bridge.
//   C  cost, U  yearly upkeep, million pesos;  n  years;  i  interest, percent;  V  vehicles a day (365 days)
// Pure function. A, yearly cost of the money, million pesos;  T, toll, pesos.
export function bridgeToll({ C, U, n, i, V }) {
  if (!([C, U, n, i, V].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = i / 100; const A = (C * q) / (1 - (1 + q) ** -n); return { A, T: (1e6 * (A + U)) / (365 * V) };
}
