// Specific gravity of coarse aggregate.
//   A  oven-dry mass   B  saturated surface-dry mass   C  mass read under water (g)
// Pure function. Gd bulk oven-dry, Gs bulk surface-dry, Ga apparent.
export function gravelGravity({ A, B, C }) {
  if (![A, B, C].every((x) => Number.isFinite(x) && x > 0) || B < A || C >= A) throw new RangeError('invalid input');
  return { Gd: A / (B - C), Gs: B / (B - C), Ga: A / (A - C) };
}
