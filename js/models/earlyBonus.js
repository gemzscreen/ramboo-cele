// Bonus for each day of early finish, with a cost that grows from day to day.
//   B  bonus for a day, c  cost of the first day gained, g  growth of the cost for each further day, thousand pesos
// Pure function. n, best number of days;  G, largest gain, thousand pesos.
export function earlyBonus({ B, c, g }) {
  if (!([B, c, g].every((x) => Number.isFinite(x) && x > 0) && c < B)) throw new RangeError('inputs out of range');
  const n = Math.floor((B - c) / g + 1e-9) + 1; return { n, G: n * (B - c) - (g * n * (n - 1)) / 2 };
}
