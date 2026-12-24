// Present worth of a purchase after income tax, straight-line depreciation to zero.
//   P  price, R  yearly income, C  yearly expenses, thousand pesos;  n  years;  t  tax, %;  i  rate after tax, %
// Pure function. D, depreciation, tax, net, yearly, thousand pesos;  f, annuity factor;  W, present worth, thousand pesos.
export function afterTaxWorth({ P, R, C, n, t, i }) {
  if (!([P, R, C, n, t, i].every((x) => Number.isFinite(x) && x > 0) && t < 100)) throw new RangeError('inputs out of range');
  const D = P / n; const tax = (t / 100) * (R - C - D); const net = R - C - tax; const f = (1 - (1 + i / 100) ** -n) / (i / 100); return { D, tax, net, f, W: net * f - P };
}
