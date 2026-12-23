// Scaffold bay on four posts, designed for its own weight plus four times the planned live load.
//   b, l  bay (m)   q  live load (kPa)   G  weight of the bay (kN)
// Pure function.
export function scaffoldPost({ b, l, q, G }) {
  if (![b, l, q, G].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const live = q * b * l;
  return { live, N: (G + 4 * live) / 4 };
}
