// Load on a rectangular footing spread at 2 vertical to 1 horizontal.
//   B, L  sides, m;  Q  load, kN;  z  depth below the base, m;  p  stress increase for which the depth is wanted, kPa
// Pure function. q, pressure under the footing;  dq, average stress increase at z, kPa;  zp, depth where the increase is p, m.
export function twoToOneSpread({ B, L, Q, z, p }) {
  if (!([B, L, Q, z, p].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = Q / (B * L); if (!(p < q)) throw new RangeError('the pressure is nowhere that large'); return { q, dq: Q / ((B + z) * (L + z)), zp: (-(B + L) + Math.sqrt((B - L) ** 2 + (4 * Q) / p)) / 2 };
}
