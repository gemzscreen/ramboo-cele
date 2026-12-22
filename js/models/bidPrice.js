// Bid price from the direct cost.
//   DC  direct cost (million pesos)   o, p  overhead and profit, each % of direct cost   t  VAT, % of the sum
// Pure function.
export function bidPrice({ DC, o, p, t }) {
  if (![DC, o, p, t].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const over = (DC * o) / 100; const profit = (DC * p) / 100; const sub = DC + over + profit; const tax = (sub * t) / 100;
  return { over, profit, sub, tax, total: sub + tax };
}
