// Bulking of damp sand found by flooding it in a jar.
//   H  depth of the damp sand, h  depth after flooding, mm;  V  dry sand for a batch, L
// Pure function. k, damp volume divided by dry volume;  W, damp sand to measure, L.
export function bulkedSand({ H, h, V }) {
  if (!([H, h, V].every((x) => Number.isFinite(x) && x > 0) && H >= h)) throw new RangeError('inputs out of range');
  const k = H / h; return { k, W: V * k };
}
