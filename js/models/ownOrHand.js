// Yearly output at which a machine costs the same as work by hand.
//   P  price, F  yearly upkeep, thousand pesos;  n  years, no salvage;  i  percent;  m  machine, h  by hand, pesos a piece
// Pure function. crf;  year, fixed yearly cost, thousand pesos;  N, pieces a year.
export function ownOrHand({ P, F, n, i, m, h }) {
  if (!([P, F, n, i, m, h].every((x) => Number.isFinite(x) && x > 0) && h > m)) throw new RangeError('inputs out of range');
  const j = i / 100; const g = (1 + j) ** n; const crf = (j * g) / (g - 1); const year = P * crf + F; return { crf, year, N: (1000 * year) / (h - m) };
}
