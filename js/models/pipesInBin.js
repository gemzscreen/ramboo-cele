// Two smooth pipes of equal diameter in a bin with upright walls. The upper pipe rests on the lower one and on a wall.
//   d  diameter, b  width of the bin, m;  W1  upper pipe, W2  lower pipe, kN
// Pure function. q, angle of the line of centers with the level, degrees;  N, force between the pipes, P, force on a wall, R, force on the floor, kN.
export function pipesInBin({ d, b, W1, W2 }) {
  if (!([d, b, W1, W2].every((x) => Number.isFinite(x) && x > 0) && b > d && b < 2 * d)) throw new RangeError('inputs out of range');
  const c = (b - d) / d; const q = Math.acos(c); return { q: (q * 180) / Math.PI, N: W1 / Math.sin(q), P: W1 / Math.tan(q), R: W1 + W2 };
}
