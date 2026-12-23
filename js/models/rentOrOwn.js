// Days of use in a year at which owning a machine costs as much as renting it.
//   P  price, S  resale value, thousand pesos;  n  years;  i  percent a year;  own  running cost of the owned machine, rent  rate of the rented one with everything in it, thousand pesos a day
// Pure function. crf;  year, yearly cost of owning without running it, thousand pesos;  d, days.
export function rentOrOwn({ P, S, n, i, own, rent }) {
  if (!([P, n, i, rent].every((x) => Number.isFinite(x) && x > 0) && S >= 0 && own >= 0 && rent > own)) throw new RangeError('inputs out of range');
  const j = i / 100; const crf = (j * (1 + j) ** n) / ((1 + j) ** n - 1); const year = (P - S) * crf + S * j; return { crf, year, d: year / (rent - own) };
}
