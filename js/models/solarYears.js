// Years until savings that grow every year pay back a purchase, with interest.
//   P  price, S  saving at the end of the first year, thousand pesos;  g  growth of the saving, i  interest, percent a year
// Pure function. n, years.
export function solarYears({ P, S, g, i }) {
  if (!([P, S, g, i].every((x) => Number.isFinite(x) && x > 0) && g < i)) throw new RangeError('inputs out of range');
  const a = 1 - (P * (i - g)) / (100 * S); if (!(a > 0)) throw new RangeError('never paid back'); return { a, n: Math.log(a) / Math.log((1 + g / 100) / (1 + i / 100)) };
}
