// Rod that is hot at one end, loses heat along its length and none at its free end: q'' = m^2 q, q = excess temperature.
//   q0  excess at the hot end, degrees C;  m  1/m;  L  length, x  distance from the hot end, m
// Pure function. q, excess at x, qe, at the free end, degrees C.
export function hotRod({ q0, m, L, x }) {
  if (!([q0, m, L, x].every((x) => Number.isFinite(x) && x > 0) && x <= L)) throw new RangeError('inputs out of range');
  return { q: (q0 * Math.cosh(m * (L - x))) / Math.cosh(m * L), qe: q0 / Math.cosh(m * L) };
}
