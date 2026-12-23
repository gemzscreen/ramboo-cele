// Braced cut in sand with two levels of struts, uniform apparent pressure of Peck, 0.65 Ka g H.
//   H  depth, m;  a  depth of the upper strut;  c  height of the lower strut above the bottom, m;  s  spacing along the cut, m;  g  kN/m^3;  phi  degrees
// The wall is a beam on the two struts, with no support from the soil below the cut. Pure function. p in kPa, strut loads in kN.
export function bracedCut({ H, a, c, s, g, phi }) {
  if (!([H, a, c, s, g, phi].every((x) => Number.isFinite(x) && x > 0) && phi < 50 && a < H / 2 && c < H / 2)) throw new RangeError('inputs out of range');
  const Ka = Math.tan(((45 - phi / 2) * Math.PI) / 180) ** 2; const p = 0.65 * Ka * g * H; const b = H - a - c; const load = p * H * s;
  return { Ka, p, b, load, upper: (load * (H / 2 - c)) / b, lower: (load * (H / 2 - a)) / b };
}
