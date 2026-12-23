// Rate of return of a purchase that saves the same amount every year and is worth nothing at the end.
//   P  cost, thousand pesos;  A  saving a year, thousand pesos;  n  years
// Pure function. f, P/A;  i, percent a year.
export function returnRate({ P, A, n }) {
  if (!([P, A, n].every((x) => Number.isFinite(x) && x > 0) && A * n > P)) throw new RangeError('inputs out of range');
  let lo = 0; let hi = 10; for (let j = 0; j < 100; j++) { const i = (lo + hi) / 2; if (A * (1 - (1 + i) ** -n) / i > P) lo = i; else hi = i; } return { f: P / A, i: 50 * (lo + hi) };
}
