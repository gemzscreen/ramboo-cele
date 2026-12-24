// Footing of a sign in the wind; the resultant falls outside the middle third.
//   W  weight of the sign, the footing and the soil on it, H  wind, kN;  z  height of the wind above the base, B  footing along the wind, L  across it, m
// Pure function. M, overturning moment, kN m;  F, safety against overturning;  e, eccentricity, c, length in contact, m;  q, largest pressure, kPa.
export function signFooting({ W, H, z, B, L }) {
  if (!([W, H, z, B, L].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const M = H * z; const e = M / W; if (!(e > B / 6 && e < B / 2)) throw new RangeError('not a partly lifted footing'); const c = 3 * (B / 2 - e); return { M, F: (W * B) / (2 * M), e, c, q: (2 * W) / (c * L) };
}
