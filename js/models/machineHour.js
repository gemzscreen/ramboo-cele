// Cost of one hour of an owned machine: straight-line depreciation, interest on the mean value, fuel.
//   P, S  price and resale value, thousand pesos;  n  years;  h  hours a year;  i  % a year;  q  fuel, L/h;  c  pesos per litre
// Pure function. dep, mean (mean book value at the start of the years), thousand pesos;  d, int, fuel, C, pesos an hour.
export function machineHour({ P, S, n, h, i, q, c }) {
  if (!([P, S, n, h, i, q, c].every((x) => Number.isFinite(x) && x > 0) && S < P && Number.isInteger(n))) throw new RangeError('inputs out of range');
  const dep = (P - S) / n; const mean = P - (dep * (n - 1)) / 2; const d = (1000 * dep) / h; const int = (10 * mean * i) / h; const fuel = q * c; return { dep, mean, d, int, fuel, C: d + int + fuel };
}
