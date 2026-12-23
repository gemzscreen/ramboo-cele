// Price of a bond with semiannual interest.
//   F  face value, pesos;  rate  bond rate, yld  yield wanted, % a year compounded semiannually;  years  to maturity
// Pure function. Amounts in pesos.
export function bondPrice({ F, rate, yld, years }) {
  if (![F, rate, yld, years].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const i = yld / 200; const n = 2 * years; const pay = (F * rate) / 200; const d = (1 + i) ** -n; return { i, n, pay, income: (pay * (1 - d)) / i, back: F * d, price: (pay * (1 - d)) / i + F * d };
}
