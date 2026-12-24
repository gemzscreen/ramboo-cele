// Value of a machine by three ways of depreciation, and its market price. All money in the unit of C.
//   C  first cost, S  resale value at the end;  n  life, years;  t  age, years;  f  fall of the market price each year, %
// Pure function. sl, straight line, sy, sum of the years' digits, dd, double declining balance (never below S), mk, market price at that age;  at(t), all four at any age.
export function bookThree({ C, S, n, t, f }) {
  if (!([C, S, n, t, f].every((x) => Number.isFinite(x) && x >= 0) && C > S && Number.isInteger(n) && n >= 2 && f < 100)) throw new RangeError('inputs out of range');
  const at = (y) => { const a = Math.min(y, n); return { sl: C - ((C - S) * a) / n, sy: C - ((C - S) * a * (2 * n + 1 - a)) / (n * (n + 1)), dd: y >= n ? S : Math.max(S, C * (1 - 2 / n) ** a), mk: C * (1 - f / 100) ** y }; };
  return { ...at(t), at };
}
