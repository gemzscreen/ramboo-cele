// Concrete hollow blocks for a wall.
//   L, H  wall length and height (m)   Ao  area of openings (m2)   k  waste allowance (%)
// Pure function. Blocks 400 mm x 200 mm with the joint included: 12.5 per square metre.
export function blockCount({ L, H, Ao, k }) {
  if (![L, H].every((x) => Number.isFinite(x) && x > 0) || !(Ao >= 0 && Ao < L * H) || !(k >= 0)) throw new RangeError('invalid input');
  const net = L * H - Ao; const bare = net / (0.4 * 0.2);
  return { net, bare, count: bare * (1 + k / 100), gross: (L * H) / 0.08 };
}
