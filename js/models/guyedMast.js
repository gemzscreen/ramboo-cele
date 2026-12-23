// Vertical mast, pinned at its foot, with a horizontal pull at the top and two equal guy cables.
// The pull acts along +x; the cables run from the top to the ground at (-a, b) and (-a, -b).
//   F  pull, kN;  h  mast height, m;  a, b  m
// Pure function. Forces in kN, angle between the cables in degrees.
export function guyedMast({ F, h, a, b }) {
  if (![F, h, a, b].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const len = Math.hypot(a, b, h);
  return { len, T: (F * len) / (2 * a), C: (F * h) / a, angle: (Math.acos((a * a - b * b + h * h) / (len * len)) * 180) / Math.PI };
}
