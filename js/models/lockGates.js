// Pair of lock gates that lean on each other, with water on both sides.
//   B  width of the lock, m;  th  angle of a closed leaf with the straight line across the lock, degrees;  H, h  depths upstream and downstream, m
// Pure function. L, width of a leaf, y, height of the net force above the floor, m;  F, net force on a leaf, N, push between the leaves, kN.
export function lockGates({ B, th, H, h }) {
  if (!([B, th, H, h].every((x) => Number.isFinite(x) && x > 0) && h < H && th < 45)) throw new RangeError('inputs out of range');
  const f = (th * Math.PI) / 180; const L = B / (2 * Math.cos(f)); const F = 4.905 * L * (H * H - h * h); return { L, F, y: (H ** 3 - h ** 3) / (3 * (H * H - h * h)), N: F / (2 * Math.sin(f)) };
}
