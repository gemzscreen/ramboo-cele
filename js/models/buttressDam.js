// Dam of a sloping slab on buttresses. The water stands on the slab.
//   H  water depth, m;  t  slope of the slab, degrees;  s  distance of the buttresses, m;  f  friction at the base;  k  safety against sliding
// Pure function. F, push on the slab for one buttress, X, its horizontal, Y, its vertical part, W, weight needed for one bay, kN.
export function buttressDam({ H, t, s, f, k }) {
  if (!([H, t, s, f, k].every((x) => Number.isFinite(x) && x > 0) && t < 90)) throw new RangeError('inputs out of range');
  const a = (t * Math.PI) / 180; const X = (9.81 * H * H * s) / 2; const Y = X / Math.tan(a); return { X, Y, F: X / Math.sin(a), W: (k * X) / f - Y };
}
