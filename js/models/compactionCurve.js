// A typical laboratory compaction curve, for study: a parabola whose peak is at 85% saturation.
//   w  water content, wopt  water content at the peak, %;  Gs  specific gravity;  RC  relative compaction asked for, %
// Pure function. Unit weights in kN/m^3, S and reached in %; low and high are the water contents, %, between
// which the target can be reached with this compaction effort. The shape is assumed, not a property of a real soil.
export function compactionCurve({ w, wopt, Gs, RC, gw = 9.81 }) {
  if (![w, wopt, Gs, RC, gw].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (RC > 100) throw new RangeError('the target is at most the peak');
  const zero = (x, S = 1) => (Gs * gw) / (1 + (x * Gs) / (100 * S)); const max = zero(wopt, 0.85); const k = 0.05 / (2.4 + 0.1 * wopt) ** 2;
  const at = (x) => max * (1 - k * (x - wopt) ** 2); const dry = at(w);
  if (!(dry > 0 && dry <= zero(w))) throw new RangeError('the water content is outside the curve');
  const half = Math.sqrt((1 - RC / 100) / k); const e = (Gs * gw) / dry - 1;
  return { max, dry, moist: dry * (1 + w / 100), S: (w * Gs) / e, reached: (100 * dry) / max, target: (RC / 100) * max, low: wopt - half, high: wopt + half, at, zero };
}
