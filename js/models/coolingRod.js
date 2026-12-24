// Rod heated at one end; it loses heat along its length and none at its free end.
//   q0  excess temperature of the hot end, degrees C;  m  1/m;  L  length, x  distance from the hot end, m
// Pure function. q, excess at x, qe, at the free end, degrees C;  share, heat given off, % of that of an endless rod;  eff, % of what the rod would give off if all of it were as hot as its hot end.
export function coolingRod({ q0, m, L, x }) {
  if (!([q0, m, L].every((k) => Number.isFinite(k) && k > 0) && Number.isFinite(x) && x >= 0 && x <= L + 1e-12)) throw new RangeError('inputs out of range');
  const s = Math.tanh(m * L); return { q: (q0 * Math.cosh(m * (L - x))) / Math.cosh(m * L), qe: q0 / Math.cosh(m * L), share: 100 * s, eff: (100 * s) / (m * L) };
}
