// Cost of one square metre of formwork for each use of the panels.
//   P  price of the panels, p  repair before each further use, percent of the price;  n  uses;  h  labor, hours for each square metre;  w  wage, pesos an hour
// Pure function. a, share of the panels, b, share of the repairs, l, labor, C, cost of one use, pesos for each square metre.
export function formReuse({ P, p, n, h, w }) {
  if (!([P, p, n, h, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const a = P / n; const b = (P * (n - 1) * p) / (100 * n); const l = h * w; return { a, b, l, C: a + b + l };
}
