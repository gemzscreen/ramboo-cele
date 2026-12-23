// Lumber in board feet and its cost.
//   n  pieces   t, w  thickness and width (in)   L  length (ft)   p  price per board foot
// Pure function.
export function boardFeet({ n, t, w, L, p }) {
  if (![n, t, w, L, p].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const each = (t * w * L) / 12; const bf = n * each;
  return { each, bf, cost: bf * p };
}
