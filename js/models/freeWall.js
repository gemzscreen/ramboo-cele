// Free-standing wall in the wind, tipping about its lower edge. No bond at the base.
//   g  unit weight, kN/m^3;  t  thickness, m;  p  wind pressure, kPa;  F  factor of safety
// Pure function. H, greatest height, m.
export function freeWall({ g, t, p, F }) {
  if (!([g, t, p, F].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { H: (g * t * t) / (p * F) };
}
