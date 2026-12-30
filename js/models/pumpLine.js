// Pressure at a concrete pump for a line with a level and an upright part. Fresh concrete 24 kN/m^3.
//   L  level length, H  height, m;  f  friction, kPa for each metre of line
// Pure function. a, weight part, b, friction part, kPa;  P, pressure, MPa.
export function pumpLine({ L, H, f }) {
  if (!([L, H, f].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const a = 24 * H; const b = f * (L + H); return { a, b, P: (a + b) / 1000 };
}
