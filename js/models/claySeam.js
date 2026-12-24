// Embankment side that slides on a thin level clay seam, pushed by the active pressure of the sand behind the edge of the crest.
//   H  height, m;  n  slope, level lengths for 1 up;  g  kN/m^3;  q  friction angle of the fill, degrees;  c  undrained strength of the seam, kPa;  F  wanted safety
// Pure function. Pa, push, R, resistance, kN for 1 m;  FS, safety;  nn, slope for the wanted safety.
export function claySeam({ H, n, g, q, c, F }) {
  if (!([H, n, g, q, c, F].every((x) => Number.isFinite(x) && x > 0) && q < 60)) throw new RangeError('inputs out of range');
  const Ka = Math.tan(((45 - q / 2) * Math.PI) / 180) ** 2; const Pa = (Ka * g * H * H) / 2; const R = c * n * H; return { Ka, Pa, R, FS: R / Pa, nn: (F * Pa) / (c * H) };
}
