// Sign in the wind on a concrete block: pressure on the soil for any wind, until it tips.
//   Ws  weight of the sign, H  wind, kN;  z  height of the wind above the base, B  block along the wind, L  across it, t  its thickness, m
// Pure function. W, whole weight, kN;  M, overturning moment, kN m;  e, eccentricity, c, length that presses on the soil, m;  F, safety against overturning;  q, largest pressure, qm, pressure at the other edge, kPa;  tips.
export function signBase({ Ws, H, z, B, L, t }) {
  if (!([Ws, H, z, B, L, t].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const W = Ws + 24 * B * L * t; const M = H * z; const e = M / W; const tips = e >= B / 2; const c = tips ? 0 : Math.min(B, 3 * (B / 2 - e)); const full = e <= B / 6;
  return { W, M, e, F: (W * B) / (2 * M), tips, c, q: tips ? Infinity : full ? (W / (B * L)) * (1 + (6 * e) / B) : (2 * W) / (c * L), qm: full ? (W / (B * L)) * (1 - (6 * e) / B) : 0 };
}
