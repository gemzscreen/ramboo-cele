// Round flexible tank on deep saturated clay: settlement right after filling. Poisson's ratio 0.5. Influence 1.00 at the center, 0.64 at the edge.
//   D  diameter, m;  h  depth of liquid, m;  sg  its specific gravity;  E  undrained modulus, MPa
// Pure function. q, kPa;  Sc, Se, settlement at center and edge, mm;  diff, mm;  Sr, on a stiff raft, influence 0.79, mm.
export function tankOnClay({ D, h, sg, E }) {
  if (!([D, h, sg, E].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = 9.81 * sg * h; const S = (q * D * 0.75) / E; return { q, Sc: S, Se: 0.64 * S, diff: 0.36 * S, Sr: 0.79 * S };
}
