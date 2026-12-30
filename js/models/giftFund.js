// Fund that pays the same amount every year without end, first payment after some years.
//   A  yearly payment, thousand pesos;  k  years to the first payment;  i  interest, percent a year
// Pure function. F, fund one year before the first payment, P, gift today, thousand pesos.
export function giftFund({ A, k, i }) {
  if (!([A, k, i].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const F = (100 * A) / i; return { F, P: F / (1 + i / 100) ** (k - 1) };
}
