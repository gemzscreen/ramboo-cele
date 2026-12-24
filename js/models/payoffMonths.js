// Number of monthly payments that settle a debt.
//   P  debt, A  payment, thousand pesos;  j  nominal rate, % a year, compounded monthly
// Pure function. i, rate of a month;  x, exact number;  n, payments, the last one smaller.
export function payoffMonths({ P, A, j }) {
  if (!([P, A, j].every((x) => Number.isFinite(x) && x > 0) && A > (P * j) / 1200)) throw new RangeError('inputs out of range');
  const i = j / 1200; const x = -Math.log(1 - (P * i) / A) / Math.log(1 + i); return { i, x, n: Math.ceil(x - 1e-9) };
}
