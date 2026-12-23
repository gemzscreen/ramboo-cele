// Vertical partition wall between two tanks of fresh water, fixed at its base.
//   b  length of wall considered, m;  h1, h2  depths of water, m
// Pure function. F1, F2, net in kN;  z, line of action of the net force above the base, m;  M, moment at the base, kN·m.
export function partitionWall({ b, h1, h2 }) {
  if (!([b, h1, h2].every((x) => Number.isFinite(x) && x > 0) && h1 > h2)) throw new RangeError('inputs out of range');
  const F1 = (9.81 * h1 * h1 * b) / 2; const F2 = (9.81 * h2 * h2 * b) / 2; const M = (F1 * h1 - F2 * h2) / 3; return { F1, F2, net: F1 - F2, M, z: M / (F1 - F2) };
}
