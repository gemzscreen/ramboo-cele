// Deposit that earns one rate for some years, then a second deposit is added and the rate changes.
//   P, Q  deposits, thousand pesos;  i, j  effective yearly rates, percent;  n, m  years at each rate
// Pure function. A, just before the second deposit;  F, at the end, thousand pesos;  gain, interest earned.
export function mixedRates({ P, Q, i, j, n, m }) {
  if (!([P, i, j, n, m].every((x) => Number.isFinite(x) && x > 0) && Q >= 0)) throw new RangeError('inputs out of range');
  const A = P * (1 + i / 100) ** n; const F = (A + Q) * (1 + j / 100) ** m; return { A, F, gain: F - P - Q };
}
