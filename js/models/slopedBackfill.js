// Rankine active thrust of dry sand whose surface rises from the top of a smooth vertical wall.
//   H  m;  g  kN/m^3;  f  friction angle, b  slope of the surface, degrees, b < f
// Pure function. K;  P, thrust parallel to the surface, Ph, Pv, its parts, kN/m;  M, moment about the foot of the wall, kN.m/m;  K0, coefficient for a level surface.
export function slopedBackfill({ H, g, f, b }) {
  if (!([H, g, f].every((x) => Number.isFinite(x) && x > 0) && b >= 0 && b < f && f < 50)) throw new RangeError('inputs out of range');
  const c = Math.cos((b * Math.PI) / 180); const q = Math.sqrt(c * c - Math.cos((f * Math.PI) / 180) ** 2); const K = (c * (c - q)) / (c + q); const P = (g * K * H * H) / 2; const Ph = P * c; return { K, P, Ph, Pv: P * Math.sin((b * Math.PI) / 180), M: (Ph * H) / 3, K0: Math.tan(((45 - f / 2) * Math.PI) / 180) ** 2 };
}
