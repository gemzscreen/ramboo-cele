// Order size with the least yearly cost of ordering and storing (economic order quantity).
//   D  bags a year;  A  pesos for one order;  H  pesos to store one bag for a year
// Pure function. Q, bags in an order;  N, orders a year;  C, cost of ordering and storing, pesos a year.
export function orderSize({ D, A, H }) {
  if (!([D, A, H].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Q = Math.sqrt((2 * D * A) / H); return { Q, N: D / Q, C: (D * A) / Q + (Q * H) / 2 };
}
