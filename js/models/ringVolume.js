// Ring whose section is a right triangle: the upright side is on the inside, at radius R.
//   R  inner radius, a  base outward, h  height, m
// Pure function. A, m^2;  rc, radius to the centroid, m;  V, m^3.
export function ringVolume({ R, a, h }) {
  if (!([R, a, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = (a * h) / 2; const rc = R + a / 3; return { A, rc, V: 2 * Math.PI * rc * A };
}
