// Work a contractor has to do to earn back the cost of an accident.
//   D  direct cost, thousand pesos;  k  hidden cost for each peso of direct cost;  q  part of the direct cost that insurance pays, percent;  m  profit, percent of the price
// Pure function. L, cost that stays with the contractor, thousand pesos;  W, work, thousand pesos.
export function accidentCost({ D, k, q, m }) {
  if (!([D, k, m].every((x) => Number.isFinite(x) && x > 0) && q >= 0 && q <= 100)) throw new RangeError('inputs out of range');
  const L = D * (1 - q / 100) + k * D; return { L, W: (100 * L) / m };
}
