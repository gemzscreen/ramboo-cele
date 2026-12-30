// Triangular dam with an upright water face, water at the top: least base without tension at the heel.
//   H  height, m;  g  concrete, kN/m^3;  k  uplift at the heel, percent of the full water pressure, falling to zero at the toe
// Pure function. B0, least base without uplift, B, with uplift, m;  q, pressure at the toe for B, kPa.
export function leanDam({ H, g, k }) {
  if (!([H, g].every((x) => Number.isFinite(x) && x > 0) && k >= 0 && k <= 100)) throw new RangeError('inputs out of range');
  const s = g / 9.81; const e = s - k / 100; return { s, e, B0: H / Math.sqrt(s), B: H / Math.sqrt(e), q: 9.81 * H * e };
}
