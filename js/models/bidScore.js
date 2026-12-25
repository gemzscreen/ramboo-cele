// Selection by quality and cost: price at which a better bidder ties with the cheapest one.
//   w  weight of quality, %;  a, b  quality points of firms A and B;  p  lowest price, that of A, million pesos
// Pure function. f, price score of B at the tie;  P, price of B at the tie, million pesos.
export function bidScore({ w, a, b, p }) {
  if (!([w, a, b, p].every((x) => Number.isFinite(x) && x > 0) && w < 100 && b >= a && a <= 100 && b <= 100)) throw new RangeError('inputs out of range');
  const f = 100 - (w * (b - a)) / (100 - w); if (!(f > 0)) throw new RangeError('B wins at any price'); return { f, P: (100 * p) / f };
}
