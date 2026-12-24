// Confidence limits of a share from a large sample.
//   n  sample, k  hits;  z  normal value
// Pure function. p, share, m, margin, lo, hi, limits, %.
export function shareInterval({ n, k, z }) {
  if (!([n, k, z].every((x) => Number.isFinite(x) && x > 0) && k < n)) throw new RangeError('inputs out of range');
  const p = k / n; const m = z * Math.sqrt((p * (1 - p)) / n); return { p: 100 * p, m: 100 * m, lo: 100 * (p - m), hi: 100 * (p + m) };
}
