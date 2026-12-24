// Yearly cost of ordering and storing for any size of an order.
//   Q  bags in an order;  D  bags a year;  A  pesos for one order;  H  pesos to store one bag for a year
// Pure function. order, store, C, pesos a year;  best, cheapest size, bags, least, its cost;  N, orders a year.
import { orderSize } from './orderSize.js';

export function orderCost({ Q, D, A, H }) {
  if (!(Number.isFinite(Q) && Q > 0)) throw new RangeError('inputs out of range');
  const b = orderSize({ D, A, H }); const order = (D * A) / Q; const store = (Q * H) / 2; return { order, store, C: order + store, best: b.Q, least: b.C, N: D / Q, more: 100 * ((order + store) / b.C - 1) };
}
