// Bags of cement for a concrete slab.
//   L, W  sides, m;  t  thickness, mm;  f  bags for each cubic meter;  waste  allowance, %
// Pure function. Volume in cubic meters; bags is exact, count is rounded up.
export function slabCement({ L, W, t, f, waste }) {
  if (![L, W, t, f, waste].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const volume = (L * W * t) / 1000; const bags = volume * f * (1 + waste / 100); return { volume, bags, count: Math.ceil(bags - 1e-9) };
}
